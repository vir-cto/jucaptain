import { onSchedule } from "firebase-functions/v2/scheduler";
import { COL, REGION, db } from "../config";
import { getExtraCfg } from "../extraConfig";
import { notifyCaptain, raiseAlert } from "./performance";

const LABEL: Record<string, string> = { DL: "Driving licence", RC: "RC", INSURANCE: "Insurance", PUC: "PUC", FITNESS: "Fitness certificate", PERMIT: "Permit" };
const DAY = 86_400_000;

export const checkDocumentExpiry = onSchedule({ schedule: "0 3 * * *", timeZone: "Asia/Kolkata", region: REGION }, async () => {
  const cfg = (await getExtraCfg()).docs;
  if (!cfg.enabled) return;
  const now = Date.now();
  let last: FirebaseFirestore.QueryDocumentSnapshot | undefined;
  for (;;) {
    let q = db.collection(COL.captains).where("verificationStatus", "==", "ACTIVE").orderBy("__name__").limit(300);
    if (last) q = q.startAfter(last);
    const snap = await q.get();
    if (snap.empty) break;
    for (const d of snap.docs) {
      const docs = (d.data().documents ?? {}) as Record<string, { expiresAtMs?: number }>;
      const expired: string[] = [];
      const soon: { t: string; days: number }[] = [];
      for (const [t, v] of Object.entries(docs)) {
        const e = Number(v?.expiresAtMs ?? 0);
        if (!e) continue;
        if (e <= now) expired.push(LABEL[t] ?? t);
        else if (e - now <= cfg.warnDays * DAY) soon.push({ t: LABEL[t] ?? t, days: Math.ceil((e - now) / DAY) });
      }
      if (expired.length && cfg.blockOnExpiry && !d.data().docsExpired) {
        await d.ref.update({ docsExpired: true, onlineStatus: "OFFLINE", docsExpiredList: expired });
        await notifyCaptain(d.id, "DOC_EXPIRED", "Document expired", `${expired.join(", ")} expired. Upload the renewed document to go online.`);
        await raiseAlert("CAPTAIN_DOC_EXPIRED", d.data(), d.id, { docs: expired });
      } else if (!expired.length && d.data().docsExpired) {
        await d.ref.update({ docsExpired: false, docsExpiredList: [] });
      }
      if (soon.length) {
        const s = soon.sort((x, y) => x.days - y.days)[0];
        await notifyCaptain(d.id, "DOC_EXPIRING", "Document expiring soon", `${s.t} expires in ${s.days} day${s.days > 1 ? "s" : ""}. Renew it to keep receiving jobs.`);
      }
    }
    last = snap.docs[snap.docs.length - 1];
  }
});