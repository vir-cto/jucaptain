import { onCall, HttpsError } from "firebase-functions/v2/https";
import { FieldValue } from "firebase-admin/firestore";
import { COL, OrderDoc, REGION, db } from "../config";
import { getDueLimitPaise } from "../captains/walletBlock";
import { resetStops } from "../trips/tripLifecycle";

const FINISHED = ["COMPLETED", "CANCELLED", "RETURNED_TO_STORE"];

interface Claims { erpRole?: string; stateId?: string; districtId?: string }

const inArea = (c: Claims, o: { stateId?: string; districtId?: string }) =>
  c.erpRole === "SUPER" ||
  (c.erpRole === "STATE" && !!c.stateId && o.stateId === c.stateId) ||
  (c.erpRole === "DISTRICT" && !!c.districtId && o.districtId === c.districtId);

/** Called by the ERP app. This function does not create refunds and does not clear the stuck flag. */
export const adminOrderAction = onCall({ region: REGION }, async (req) => {
  const c = (req.auth?.token ?? {}) as Claims;
  if (!req.auth || !["SUPER", "STATE", "DISTRICT"].includes(String(c.erpRole))) {
    throw new HttpsError("permission-denied", "Admin access only");
  }
  const orderId = String(req.data?.orderId ?? "");
  const action = String(req.data?.action ?? "");
  const reason = String(req.data?.reason ?? "").slice(0, 200);
  if (!["REASSIGN", "CANCEL"].includes(action)) throw new HttpsError("invalid-argument", "Unknown action");

  const oref = db.collection(COL.orders).doc(orderId);
  const limit = await getDueLimitPaise();
  let vendorRefs: string[] = [];

  await db.runTransaction(async (tx) => {
    const s = await tx.get(oref);
    const o = s.data() as OrderDoc | undefined;
    if (!o) throw new HttpsError("not-found", "Order not found");
    if (!inArea(c, o)) throw new HttpsError("permission-denied", "Outside your area");
    if (FINISHED.includes(o.status)) throw new HttpsError("failed-precondition", "Order already finished");
    if (o.batchId || o.rental?.mode === "SELF_DRIVE") {
      throw new HttpsError("failed-precondition", "Batched and self-drive orders need manual handling");
    }
    const cref = o.captainId ? db.collection(COL.captains).doc(o.captainId) : null;
    const cd = cref ? (await tx.get(cref)).data() : undefined;
    const now = Date.now();
    const log = { by: req.auth!.uid, role: c.erpRole, action, reason, atMs: now };

    if (action === "REASSIGN") {
      if (!["ASSIGNED", "AT_STOP"].includes(o.status) || o.pickedUpAtMs) {
        throw new HttpsError("failed-precondition", "Only an order that has not been picked up can be reassigned");
      }
      tx.update(oref, {
        status: "SEARCHING_CAPTAIN",
        captainId: null,
        assignment: FieldValue.delete(),
        confirmationCallAtMs: FieldValue.delete(),
        stops: resetStops(o),
        currentStopIndex: 0,
        dispatchRound: (o.dispatchRound ?? 0) + 1,
        adminAction: log,
        updatedAtMs: now,
        ...(o.captainId ? { declinedBy: FieldValue.arrayUnion(o.captainId) } : {}),
      });
    } else {
      tx.update(oref, {
        status: "CANCELLED",
        cancel: { by: "ADMIN", reason, feePaise: 0, chargedTo: "NONE", atMs: now },
        adminAction: log,
        completedAtMs: now,
        updatedAtMs: now,
      });
      vendorRefs = o.stops.filter((x) => x.type === "VENDOR").map((x) => String(x.vendorOrderRef));
    }
    if (cref && cd) {
      const blocked = !!cd.manualBlock || Number(cd.duePaise ?? 0) > limit;
      tx.update(cref, { activeOrderId: null, availabilityStatus: blocked ? "BLOCKED" : "AVAILABLE" });
    }
  });

  if (vendorRefs.length) {
    await Promise.all(vendorRefs.map((id) => db.collection(COL.vendorOrders).doc(id).update({ cancelledByAdmin: true }).catch(() => undefined)));
  }
  return { ok: true };
});