import { onDocumentUpdated } from "firebase-functions/v2/firestore";
import { COL, REGION, haversineKm } from "../config";
import { getExtraCfg } from "../extraConfig";
import { notifyCaptain, raiseAlert } from "./performance";

export const gpsGuard = onDocumentUpdated({ document: `${COL.captains}/{captainId}`, region: REGION }, async (event) => {
  const b = event.data?.before.data();
  const a = event.data?.after.data();
  if (!a || !b?.location || !a.location || a.gpsFlagged) return;
  const t1 = Number(a.location.updatedAtMs ?? 0);
  const t0 = Number(b.location.updatedAtMs ?? 0);
  if (!t1 || t1 <= t0) return;
  if (!mockedLooks(a)) await writeLiveCity(event.data!.after.ref, a.location);
  const cfg = (await getExtraCfg()).gps;
  if (!cfg.enabled) return;
  const hours = (t1 - t0) / 3_600_000;
  const km = haversineKm(b.location, a.location);
  const speed = km / hours;
  const teleport = km > cfg.maxJumpKm && (t1 - t0) < 120_000;
  const tooFast = km > 0.3 && speed > cfg.maxSpeedKmh;
  const mocked = a.location.mocked === true;
  if (!teleport && !tooFast && !mocked) return;
  const fresh = t1 - Number(a.gpsLastStrikeMs ?? 0) < 86_400_000;
  const strikes = (fresh ? Number(a.gpsStrikes ?? 0) : 0) + 1;
  const flag = strikes >= cfg.strikesToFlag;
  await event.data!.after.ref.update({
    gpsStrikes: strikes,
    gpsLastStrikeMs: t1,
    ...(flag && cfg.blockOnFlag ? { gpsFlagged: true, gpsFlaggedAtMs: Date.now(), onlineStatus: "OFFLINE" } : {}),
  });
  if (flag) {
    await raiseAlert("GPS_SPOOF_SUSPECTED", a, event.params.captainId, { strikes, speedKmh: Math.round(speed), jumpKm: Math.round(km * 10) / 10, mocked });
    if (cfg.blockOnFlag) await notifyCaptain(event.params.captainId, "GPS_FLAGGED", "Account under review", "Your location looked unreliable. Contact support to restore access.");
  }
});

function mockedLooks(a: FirebaseFirestore.DocumentData): boolean {
  return a.location?.mocked === true;
}

async function writeLiveCity(
  ref: FirebaseFirestore.DocumentReference,
  location: { lat?: number; lng?: number },
) {
  if (typeof location.lat !== "number" || typeof location.lng !== "number") return;
  const cities = await ref.firestore.collection(COL.erpCities).where("active", "==", true).get();
  let best: { id: string; km: number; data: FirebaseFirestore.DocumentData } | null = null;
  for (const city of cities.docs) {
    const data = city.data();
    if (typeof data.centerLat !== "number" || typeof data.centerLng !== "number") continue;
    const km = haversineKm(location as { lat: number; lng: number }, { lat: data.centerLat, lng: data.centerLng });
    if (!best || km < best.km) best = { id: city.id, km, data };
  }
  if (!best) return;
  await ref.update({
    liveCityId: best.id,
    liveDistrictId: best.data.districtId ?? null,
    liveStateId: best.data.stateId ?? null,
    liveCityActive: best.data.active !== false,
  });
}
