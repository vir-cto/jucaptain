import { FieldValue } from "firebase-admin/firestore";
import { COL, OrderDoc, db } from "../config";
import { getDueLimitPaise } from "../captains/walletBlock";
import { VENDOR } from "../integrations/vendorContract";
import { isSubscriptionActive } from "../captains/subscription";
import { onTripSettled } from "../incentives/engine";
import { processReferralRewardForOrder } from "../referrals/referralEngine";

export function isReadyToSettle(o: OrderDoc | undefined): boolean {
  if (!o || o.settlement?.done) return false;
  if (o.status === "RETURNED_TO_STORE") return true;
  if (o.status === "AWAITING_PAYMENT" || o.status === "RENTAL_RETURNED") {
    return Object.values(o.payment.stages).every((s) => s.status !== "PENDING");
  }
  return false;
}

/** Online stage: the company holds the money, so the wallet is credited.
 *  Cash or personal PhonePe: the captain holds it, so commission, platform fee, GST
 *  and the vendor item value go onto dues. Waiting and rental-extension charges carry commission. */
export function computeSettlement(o: OrderDoc, commissionWaived = false) {
  const f = o.fareSnapshot;
  const pct = commissionWaived ? 0 : f.commissionPercent;
  const waiting = o.extras?.waitingPaise ?? 0;
  const ext = o.extras?.extensionPaise ?? 0;
  const cut = (n: number) => Math.round((n * pct) / 100);
  const commissionMain = cut(f.farePaise);
  const commissionWaiting = cut(waiting);
  const commissionExt = cut(ext);
  const items = o.itemsTotalPaise ?? 0;
  const mainTotal = items + f.totalPaise;
  let creditPaise = 0;
  let duePaise = 0;

  if (o.status === "RETURNED_TO_STORE") {
    creditPaise = f.farePaise - commissionMain + waiting - commissionWaiting;
  } else {
    duePaise = commissionWaiting + commissionExt;
    for (const st of Object.values(o.payment.stages)) {
      const ratio = mainTotal > 0 ? st.amountPaise / mainTotal : 0;
      if (st.status === "PAID") creditPaise += Math.round(ratio * (f.farePaise - commissionMain));
      else duePaise += Math.round(ratio * (items + commissionMain + f.platformFeePaise + f.gstPaise));
    }
  }
  const commissionPaise = commissionMain + commissionWaiting + commissionExt;
  const reimbursementPaise = (o.extras?.tollPaise ?? 0) + (o.extras?.parkingPaise ?? 0);
  if (o.payment.method === "CASHFREE" || o.status === "RETURNED_TO_STORE") creditPaise += reimbursementPaise;
  return {
    creditPaise,
    duePaise,
    commissionPaise,
    reimbursementPaise,
    earnedPaise: f.farePaise + waiting + ext + reimbursementPaise - commissionPaise,
    platformFeePaise: f.platformFeePaise,
    gstPaise: f.gstPaise,
  };
}

export async function settleOrder(orderId: string) {
  const oref = db.collection(COL.orders).doc(orderId);
  const pre = await oref.get();
  if (!pre.exists || !isReadyToSettle({ id: pre.id, ...pre.data() } as OrderDoc)) return null;
  const limit = await getDueLimitPaise();

  const result = await db.runTransaction(async (tx) => {
    const s = await tx.get(oref);
    const o = { id: s.id, ...s.data() } as OrderDoc;
    if (!isReadyToSettle(o)) return null;
    const cref = db.collection(COL.captains).doc(String(o.captainId));
    const c = await tx.get(cref);
    const cdata = c.data() ?? {};
    const selfDrive = o.rental?.mode === "SELF_DRIVE";
    const vref = selfDrive && o.assignment?.vehicleId ? db.collection(COL.captainVehicles).doc(o.assignment.vehicleId) : null;
    const waived = isSubscriptionActive(cdata, o.service);
    const r = { ...computeSettlement(o, waived), commissionWaived: waived };
    const now = Date.now();
    const newDue = Number(cdata.duePaise ?? 0) + r.duePaise;

    tx.update(oref, {
      status: o.status === "RETURNED_TO_STORE" ? "RETURNED_TO_STORE" : "COMPLETED",
      completedAtMs: now,
      settlement: { done: true, ...r, atMs: now },
      updatedAtMs: now,
    });
    const cu: Record<string, unknown> = {
      walletBalancePaise: FieldValue.increment(r.creditPaise),
      duePaise: FieldValue.increment(r.duePaise),
      lifetimeTrips: FieldValue.increment(1),
      ...(o.status === "RETURNED_TO_STORE" ? {} : { completedTrips: FieldValue.increment(1) }),
    };
    if (!selfDrive && !o.batchId) {
      cu.activeOrderId = null;
      cu.availabilityStatus = cdata.manualBlock || newDue > limit ? "BLOCKED" : "AVAILABLE";
    }
    tx.update(cref, cu);
    if (vref) tx.update(vref, { availability: "AVAILABLE", orderId: FieldValue.delete() });
    tx.set(db.collection(COL.ledger).doc(`${orderId}_settlement`), {
      captainId: o.captainId,
      orderId,
      type: "TRIP_SETTLEMENT",
      service: o.service,
      cityId: o.cityId,
      districtId: o.districtId,
      stateId: o.stateId,
      method: o.payment.method,
      farePaise: o.fareSnapshot.farePaise,
      surgePaise: o.fareSnapshot.surge?.surgePaise ?? 0,
      ...r,
      createdAtMs: now,
    });
    return r;
  });

  if (result) {
    const fin = (await oref.get()).data() as OrderDoc | undefined;
    if (fin?.captainId && fin.status === "COMPLETED") {
      await onTripSettled(orderId, String(fin.captainId)).catch(() => undefined);
      await processReferralRewardForOrder(String(fin.captainId), orderId).catch(() => undefined);
    }
    if (fin) {
      const status = fin.status === "COMPLETED" ? VENDOR.status.DELIVERED : VENDOR.status.RETURNED;
      const now = Date.now();
      await Promise.all(
        fin.stops
          .filter((s) => s.type === "VENDOR" && !s.skipped)
          .map((s) =>
            db.collection(COL.vendorOrders).doc(String(s.vendorOrderRef))
              .update({
                status,
                orderStatus: status,
                deliveredAtMs: now,
                orderId,
                captainOrderId: orderId,
                ...(status === VENDOR.status.RETURNED && fin.payment.method === "CASHFREE" ? { refundStatus: "REQUIRED" } : {}),
              })
                .catch(() => undefined),
          ),
      );
    }
  }
  return result;
}