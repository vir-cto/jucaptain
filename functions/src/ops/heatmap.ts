import { onSchedule } from "firebase-functions/v2/scheduler";
import { COL, REGION, db } from "../config";
import { getExtraCfg } from "../extraConfig";

interface Cell { lat: number; lng: number; orders: number; captains: number }

export const buildHeatmap = onSchedule({ schedule: "every 5 minutes", region: REGION }, async () => {
  const cfg = (await getExtraCfg()).heatmap;
  if (!cfg.enabled) return;
  const now = Date.now();
  const since = now - cfg.windowMinutes * 60_000;
  const [os, cs] = await Promise.all([
    db.collection(COL.orders).where("createdAtMs", ">=", since).get(),
    db.collection(COL.captains).where("onlineStatus", "==", "ONLINE").get(),
  ]);
  const dLat = cfg.cellKm / 111;
  const cities = new Map<string, Map<string, Cell>>();
  const bucket = (cityId: string, lat: number, lng: number): Cell => {
    const i = Math.floor(lat / dLat);
    const latC = (i + 0.5) * dLat;
    const dLng = cfg.cellKm / (111 * Math.max(0.2, Math.cos((latC * Math.PI) / 180)));
    const j = Math.floor(lng / dLng);
    const m = cities.get(cityId) ?? new Map<string, Cell>();
    cities.set(cityId, m);
    const k = `${i}:${j}`;
    let c = m.get(k);
    if (!c) { c = { lat: latC, lng: (j + 0.5) * dLng, orders: 0, captains: 0 }; m.set(k, c); }
    return c;
  };
  for (const d of os.docs) {
    const o = d.data();
    const p = o.stops?.[0];
    if (!o.cityId || !p || !Number.isFinite(p.lat) || o.status === "CANCELLED") continue;
    bucket(o.cityId, p.lat, p.lng).orders += 1;
  }
  for (const d of cs.docs) {
    const c = d.data();
    const l = c.location;
    const captainCity = String(c.liveCityId ?? "");
    if (!captainCity || !l || now - Number(l.updatedAtMs ?? 0) > 300_000) continue;
    bucket(captainCity, l.lat, l.lng).captains += 1;
  }
  const writes: Promise<unknown>[] = [];
  for (const [cityId, m] of cities) {
    const cells = [...m.values()]
      .filter((c) => c.orders >= cfg.minOrders)
      .map((c) => ({ ...c, score: Math.round((c.orders / (c.captains + 1)) * 100) / 100 }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 15);
    writes.push(db.collection("hotspots").doc(cityId).set({ cityId, cells, windowMinutes: cfg.windowMinutes, updatedAtMs: now }));
  }
  await Promise.all(writes);
});