// functions/src/ops/watchdog.ts
import { onSchedule } from "firebase-functions/v2/scheduler";
import { COL, REGION, db, getErpConfig } from "../config";

export const stuckOrderWatchdog = onSchedule({ schedule: "every 5 minutes", region: REGION }, async () => {
  const s = (await getErpConfig()).stuckAfterMinutes ?? {};
  const limits: Record<string, number> = {
    SEARCHING_CAPTAIN: s.searching ?? 10,
    ASSIGNED: s.assigned ?? 20,
    AT_STOP: s.atStop ?? 30,
    IN_TRANSIT: s.inTransit ?? 120,
  };
  const now = Date.now();
  for (const [status, minutes] of Object.entries(limits)) {
    const snap = await db.collection(COL.orders)
      .where("status", "==", status)
      .where("updatedAtMs", "<", now - minutes * 60_000)
      .limit(100)
      .get();
    for (const d of snap.docs) {
      const o = d.data();
      if (o.stuckAlertStatus === status || o.dispatchHeld) continue;
      await db.collection(COL.erpAlerts).doc(`stuck_${d.id}_${status}`).set({
        type: "ORDER_STUCK",
        severity: status === "IN_TRANSIT" || status === "AT_STOP" ? "HIGH" : "MEDIUM",
        orderId: d.id,
        status,
        minutes,
        service: o.service ?? null,
        captainId: o.captainId ?? null,
        cityId: o.cityId ?? null,
        districtId: o.districtId ?? null,
        stateId: o.stateId ?? null,
        resolved: false,
        createdAtMs: now,
      });
      await d.ref.update({ stuckAlertStatus: status, stuckAlertAtMs: now });
    }
  }
});