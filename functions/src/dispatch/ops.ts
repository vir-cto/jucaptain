import { onCall, HttpsError } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { COL, REGION, db } from "../config";

/** Scheduled orders wait in SCHEDULED. Dispatch starts `scheduleLeadMinutes` before pickup (no guaranteed captain). */
export const releaseScheduledOrders = onSchedule({ schedule: "every 1 minutes", region: REGION }, async () => {
  const snap = await db.collection(COL.orders).where("status", "==", "SCHEDULED").where("schedule.dispatchAtMs", "<=", Date.now()).limit(200).get();
  await Promise.all(snap.docs.map((d) => d.ref.update({ status: "SEARCHING_CAPTAIN", dispatchRound: 0, releasedAtMs: Date.now(), updatedAtMs: Date.now() })));
});

export const setDispatchPreference = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const ref = db.collection(COL.captains).doc(uid);
  const c = (await ref.get()).data();
  if (!c || c.vehicleClass !== "CAR" || !c.approvedServices?.includes("JURIDE")) throw new HttpsError("failed-precondition", "Outstation is for approved car captains");
  await ref.update({ outstationOptIn: req.data?.outstationOptIn === true });
  return { ok: true };
});