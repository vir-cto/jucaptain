import { onDocumentWritten } from "firebase-functions/v2/firestore";
import { HttpsError } from "firebase-functions/v2/https";
import { FieldValue } from "firebase-admin/firestore";
import { COL, ERP_CONFIG_DOC, ErpConfig, REGION, db } from "../config";
import { dispatchBlockReason } from "./performance";

/** ₹2,000. Used only when the ERP has not set dueLimitPaise. */
export const FALLBACK_DUE_LIMIT_PAISE = 200000;

export async function getDueLimitPaise(): Promise<number> {
  const v = ((await db.collection(COL.erpConfig).doc(ERP_CONFIG_DOC).get()).data() as ErpConfig | undefined)?.dueLimitPaise;
  return typeof v === "number" && v > 0 ? v : FALLBACK_DUE_LIMIT_PAISE;
}

export const isOverLimit = (duePaise: number, limitPaise: number) => duePaise > limitPaise;

const blockedNow = (c: FirebaseFirestore.DocumentData, limit: number) =>
  !!c.manualBlock || isOverLimit(Number(c.duePaise ?? 0), limit);

export async function assertCaptainNotBlocked(captainId: string): Promise<void> {
  const [snap, limit] = await Promise.all([
    db.collection(COL.captains).doc(captainId).get(),
    getDueLimitPaise(),
  ]);
  const c = snap.data();
  if (!c) throw new HttpsError("not-found", "Captain not found");
  const statusBlocked = c.accountBlockStatus === "BLOCKED_DUE" || c.accountBlockStatus === "BLOCKED_ADMIN";
  const why = dispatchBlockReason(c);
  if (why) throw new HttpsError("failed-precondition", why);
  if (blockedNow(c, limit) || statusBlocked) {
    throw new HttpsError("failed-precondition", "Your account is blocked. Clear your dues or contact support.");
  }
}

/** Keeps the block flags in step with dues and the ERP manual switch. Location heartbeats are ignored. */
export const syncAccountBlock = onDocumentWritten(
  { document: `${COL.captains}/{captainId}`, region: REGION },
  async (event) => {
    const after = event.data?.after;
    const data = after?.data();
    const before = event.data?.before.data();
    if (!after || !data) return;
    if (
      before &&
      before.duePaise === data.duePaise &&
      before.manualBlock === data.manualBlock &&
      before.accountBlockStatus === data.accountBlockStatus
    ) return;
    const limit = await getDueLimitPaise();
    const isBlocked = data.accountBlockStatus === "BLOCKED_DUE" || data.accountBlockStatus === "BLOCKED_ADMIN";
    const should = blockedNow(data, limit);
    if (should && !isBlocked) {
      await after.ref.update({
        accountBlockStatus: data.manualBlock ? "BLOCKED_ADMIN" : "BLOCKED_DUE",
        availabilityStatus: data.activeOrderId ? "BUSY" : "BLOCKED",
        dueLimitPaise: limit,
        blockedAtMs: Date.now(),
      });
    } else if (!should && isBlocked) {
      await after.ref.update({
        accountBlockStatus: "OK",
        availabilityStatus: data.activeOrderId ? "BUSY" : "AVAILABLE",
        dueLimitPaise: limit,
      });
    }
  },
);

/** Call from the Cashfree webhook after a due payment is confirmed. */
export async function applyDuePayment(captainId: string, amountPaise: number, ref: string) {
  const batch = db.batch();
  batch.update(db.collection(COL.captains).doc(captainId), { duePaise: FieldValue.increment(-amountPaise) });
  batch.set(db.collection(COL.ledger).doc(`due_payment_${ref}`), {
    captainId, type: "DUE_PAYMENT", creditPaise: 0, duePaise: -amountPaise, ref, createdAtMs: Date.now(),
  });
  await batch.commit();
}

export async function releaseCaptain(captainId: string, opts: { clearBatch?: boolean } = {}) {
  const ref = db.collection(COL.captains).doc(captainId);
  const [snap, limit] = await Promise.all([ref.get(), getDueLimitPaise()]);
  await ref.update({
    activeOrderId: null,
    ...(opts.clearBatch ? { activeBatchId: FieldValue.delete() } : {}),
    availabilityStatus: blockedNow(snap.data() ?? {}, limit) ? "BLOCKED" : "AVAILABLE",
  });
}