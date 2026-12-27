import { FieldValue } from "firebase-admin/firestore";
import { COL, db } from "../config";
import { getExtraCfg } from "../extraConfig";

const IST = 19_800_000;
const weekKey = () => Math.floor((Date.now() + IST) / 604_800_000);

/** Single source of truth: why a captain may not receive/accept jobs (null = fine). */
export function dispatchBlockReason(c: FirebaseFirestore.DocumentData | undefined): string | null {
  if (!c) return null;
  const until = Number(c.suspendedUntilMs ?? 0);
  if (until > Date.now()) {
    return `Your account is paused until ${new Date(until).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} because of repeated cancellations.`;
  }
  if (c.gpsFlagged) return "Your location looks unreliable. Contact support to restore your account.";
  if (c.docsExpired) return "A document has expired. Upload the renewed document to go online.";
  return null;
}

export async function notifyCaptain(uid: string, type: string, title: string, body: string, extra: Record<string, unknown> = {}) {
  await db.collection(COL.notifications).add({ toCaptainId: uid, type, title, body, read: false, createdAtMs: Date.now(), ...extra });
}

export async function raiseAlert(type: string, c: FirebaseFirestore.DocumentData | undefined, captainId: string, detail: Record<string, unknown> = {}) {
  await db.collection("erp_alerts").add({
    type, severity: "WARN", status: "OPEN", captainId,
    cityId: c?.cityId ?? null, districtId: c?.districtId ?? null, stateId: c?.stateId ?? null,
    createdAtMs: Date.now(), ...detail,
  });
}

type PerfField = "completed" | "cancelled" | "declined" | "missed";

/** Rolling weekly counters on captains/{uid}.perf */
export async function bumpPerf(uid: string, field: PerfField) {
  const ref = db.collection(COL.captains).doc(uid);
  return db.runTransaction(async (tx) => {
    const s = await tx.get(ref);
    if (!s.exists) return null;
    const p = (s.data()?.perf ?? {}) as Record<string, number>;
    const wk = weekKey();
    const base = p.weekKey === wk ? p : { weekKey: wk, completed: 0, cancelled: 0, declined: 0, missed: 0 };
    const next = { ...base, weekKey: wk, [field]: Number(base[field] ?? 0) + 1 };
    tx.update(ref, { perf: next });
    return next as Record<string, number>;
  });
}

export async function penalizeCancel(orderId: string, uid: string, reason: string, wasArrived: boolean) {
  const cfg = (await getExtraCfg()).penalties;
  if (!cfg.enabled) return;
  const ref = db.collection(COL.captains).doc(uid);
  const noShow = reason === "CUSTOMER_NO_SHOW";
  if (noShow) return;
  // If the captain had already arrived, the existing CANCEL handler already charged the cancel fee.
  const fee = wasArrived ? 0 : Math.max(0, Math.round(cfg.cancelAfterAcceptPaise));
  const perf = await bumpPerf(uid, "cancelled");
  if (fee > 0) {
    const b = db.batch();
    b.update(ref, { duePaise: FieldValue.increment(fee) });
    b.set(db.collection(COL.ledger).doc(`${orderId}_${uid}_cancel_penalty`), {
      captainId: uid, orderId, type: "PENALTY", reason: "CANCEL_AFTER_ACCEPT", creditPaise: 0, duePaise: fee, createdAtMs: Date.now(),
    });
    await b.commit();
    await notifyCaptain(uid, "PENALTY", "Cancellation fee applied", "A cancellation fee was added to your dues.", { orderId });
  }
  if (!perf || cfg.autoSuspendCancelRatePct <= 0) return;
  const total = Number(perf.completed ?? 0) + Number(perf.cancelled ?? 0);
  const rate = total ? (Number(perf.cancelled) / total) * 100 : 0;
  if (total >= cfg.minOrdersForRate && rate >= cfg.autoSuspendCancelRatePct) {
    const until = Date.now() + cfg.suspendHours * 3_600_000;
    const c = (await ref.get()).data();
    await ref.update({ suspendedUntilMs: until, onlineStatus: "OFFLINE" });
    await notifyCaptain(uid, "SUSPENDED", "Account paused", `Too many cancellations this week (${Math.round(rate)}%). You can go online again after ${cfg.suspendHours} hours.`);
    await raiseAlert("CAPTAIN_AUTO_SUSPENDED", c, uid, { ratePct: Math.round(rate), until });
  }
}

export async function recordDecline(uid: string) {
  await bumpPerf(uid, "declined");
}

export async function resetMissStreak(uid: string) {
  await db.collection(COL.captains).doc(uid).update({ missStreak: 0 });
}

export async function recordMissedOffers(captainIds: string[]) {
  const cfg = (await getExtraCfg()).penalties;
  if (!cfg.enabled || !cfg.missedOffersBeforeOffline) return;
  for (const id of [...new Set(captainIds)].filter(Boolean)) {
    const ref = db.collection(COL.captains).doc(id);
    await ref.update({ missStreak: FieldValue.increment(1) }).catch(() => undefined);
    await bumpPerf(id, "missed").catch(() => undefined);
    const c = (await ref.get()).data();
    if (c && Number(c.missStreak ?? 0) >= cfg.missedOffersBeforeOffline && c.onlineStatus === "ONLINE") {
      await ref.update({ onlineStatus: "OFFLINE", missStreak: 0 });
      await notifyCaptain(id, "AUTO_OFFLINE", "You were set offline", "You missed several job offers in a row. Go online when you are ready to accept jobs.");
    }
  }
}