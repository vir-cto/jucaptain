import { FieldValue } from "firebase-admin/firestore";
import { COL, db } from "../config";
import { getExtraCfg, Tier } from "../extraConfig";
import { bumpPerf, notifyCaptain } from "../captains/performance";

const IST = 19_800_000;
const dayKey = () => new Date(Date.now() + IST).toISOString().slice(0, 10);
const weekKey = () => {
  const d = new Date(Date.now() + IST);
  d.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
  return d.toISOString().slice(0, 10);
};

/** Call once after a COMPLETED trip settles. Idempotent per order. */
export async function onTripSettled(orderId: string, captainId: string) {
  await bumpPerf(captainId, "completed");
  const cfg = (await getExtraCfg()).incentives;
  if (!cfg.enabled) return;
  const ref = db.collection(COL.captains).doc(captainId);
  const mark = db.collection("incentive_marks").doc(orderId);
  const won: { label: string; tier: Tier }[] = [];
  await db.runTransaction(async (tx) => {
    const [m, c] = await Promise.all([tx.get(mark), tx.get(ref)]);
    if (m.exists || !c.exists) return;
    const inc = (c.data()?.incentive ?? {}) as Record<string, any>;
    const d = dayKey();
    const w = weekKey();
    const dTrips = (inc.dayKey === d ? Number(inc.dayTrips ?? 0) : 0) + 1;
    const dAw: number[] = inc.dayKey === d ? [...(inc.dayAwarded ?? [])] : [];
    const wTrips = (inc.weekKey === w ? Number(inc.weekTrips ?? 0) : 0) + 1;
    const wAw: number[] = inc.weekKey === w ? [...(inc.weekAwarded ?? [])] : [];
    let total = 0;
    const now = Date.now();
    for (const t of cfg.daily) {
      if (t.count <= dTrips && !dAw.includes(t.count)) {
        dAw.push(t.count); total += t.bonusPaise; won.push({ label: "daily", tier: t });
        tx.set(db.collection(COL.ledger).doc(`incentive_${captainId}_${d}_d${t.count}`), { captainId, type: "INCENTIVE_BONUS", period: "DAILY", target: t.count, creditPaise: t.bonusPaise, duePaise: 0, createdAtMs: now });
      }
    }
    for (const t of cfg.weekly) {
      if (t.count <= wTrips && !wAw.includes(t.count)) {
        wAw.push(t.count); total += t.bonusPaise; won.push({ label: "weekly", tier: t });
        tx.set(db.collection(COL.ledger).doc(`incentive_${captainId}_${w}_w${t.count}`), { captainId, type: "INCENTIVE_BONUS", period: "WEEKLY", target: t.count, creditPaise: t.bonusPaise, duePaise: 0, createdAtMs: now });
      }
    }
    tx.set(mark, { captainId, atMs: now });
    tx.update(ref, {
      incentive: { dayKey: d, dayTrips: dTrips, dayAwarded: dAw, weekKey: w, weekTrips: wTrips, weekAwarded: wAw },
      ...(total > 0 ? { walletBalancePaise: FieldValue.increment(total) } : {}),
    });
  });
  for (const x of won) {
    await notifyCaptain(captainId, "INCENTIVE", "Bonus earned 🎉", `₹${x.tier.bonusPaise / 100} ${x.label} bonus for ${x.tier.count} trips was added to your wallet.`);
  }
}