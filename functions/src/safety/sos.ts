  // import { onCall, HttpsError } from "firebase-functions/v2/https";
  // import { COL, OrderDoc, REGION, db } from "../config";

  // async function dial(phone: string | undefined, alertId: string) {
  //   const url = process.env.SOS_GATEWAY_URL;
  //   const key = process.env.SOS_GATEWAY_KEY;
  //   if (!url || !key || !phone) return false;
  //   const res = await fetch(url, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
  //     body: JSON.stringify({ to: phone, alertId }),
  //   }).catch(() => null);
  //   return !!res?.ok;
  // }

  // export const triggerSos = onCall({ region: REGION }, async (req) => {
  //   const uid = req.auth?.uid;
  //   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  //   const cap = (await db.collection(COL.captains).doc(uid).get()).data();
  //   if (!cap) throw new HttpsError("not-found", "Captain not found");
  //   const orderId = req.data?.orderId ? String(req.data.orderId) : null;
  //   let order: OrderDoc | null = null;
  //   if (orderId) {
  //     const s = await db.collection(COL.orders).doc(orderId).get();
  //     order = s.exists ? ({ id: s.id, ...s.data() } as OrderDoc) : null;
  //     if (!order || order.captainId !== uid) throw new HttpsError("permission-denied", "This trip is not assigned to you");
  //   }
  //   const open = await db.collection(COL.sosAlerts).where("captainId", "==", uid).where("status", "==", "OPEN").limit(1).get();
  //   if (!open.empty) return { ok: true, alertId: open.docs[0].id, duplicate: true };

  //   const lat = Number(req.data?.lat);
  //   const lng = Number(req.data?.lng);
  //   const location = Number.isFinite(lat) && Number.isFinite(lng)
  //     ? { lat, lng, source: "DEVICE" }
  //     : cap.location
  //       ? { lat: cap.location.lat, lng: cap.location.lng, source: "LAST_KNOWN", updatedAtMs: cap.location.updatedAtMs }
  //       : null;
  //   const now = Date.now();
  //   const ref = db.collection(COL.sosAlerts).doc();
  //   const batch = db.batch();
  //   batch.set(ref, {
  //     captainId: uid, captainName: cap.fullName ?? null, captainMobile: cap.mobile ?? null,
  //     orderId, service: order?.service ?? null,
  //     cityId: order?.cityId ?? cap.cityId, districtId: order?.districtId ?? cap.districtId, stateId: order?.stateId ?? cap.stateId,
  //     location, status: "OPEN", createdAtMs: now,
  //   });
  //   if (order) batch.update(db.collection(COL.orders).doc(order.id), { sos: { active: true, alertId: ref.id, atMs: now } });
  //   batch.set(db.collection(COL.notifications).doc(), {
  //     toRole: "ERP", type: "SOS", alertId: ref.id,
  //     districtId: order?.districtId ?? cap.districtId, stateId: order?.stateId ?? cap.stateId, createdAtMs: now,
  //   });
  //   batch.set(db.collection(COL.auditLogs).doc(), { type: "SOS_TRIGGERED", captainId: uid, orderId, alertId: ref.id, atMs: now });
  //   await batch.commit();

  //   const emergency = order?.customerId
  //     ? (await db.collection(COL.users).doc(order.customerId).get()).data()?.emergencyPhone
  //     : undefined;
  //   const dialled = (await Promise.all([process.env.SOS_PHONE, emergency].map((p) => dial(p, ref.id)))).some(Boolean);
  //   if (dialled) await ref.update({ dialledAtMs: Date.now() });
  //   return { ok: true, alertId: ref.id };
  // }); 


  import { onCall, HttpsError } from "firebase-functions/v2/https";
import { COL, OrderDoc, REGION, db } from "../config";

function e164(raw: unknown): string {
  const digits = String(raw ?? "").replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  return digits ? `+${digits}` : "";
}

async function connect(fromRaw: unknown, toRaw: unknown, alertId: string) {
  const url = process.env.SOS_GATEWAY_URL;
  const key = process.env.SOS_GATEWAY_KEY;
  const callerId = process.env.EXOTEL_CALLER_ID;
  const from = e164(fromRaw);
  const to = e164(toRaw);
  if (!url || !key || !callerId || !from || !to) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(key).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      From: from,
      To: to,
      CallerId: callerId,
      CallType: "trans",
      CustomField: alertId,
    }),
  }).catch(() => null);
  return !!res?.ok;
}

export const triggerSos = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const cap = (await db.collection(COL.captains).doc(uid).get()).data();
  if (!cap) throw new HttpsError("not-found", "Captain not found");
  const orderId = req.data?.orderId ? String(req.data.orderId) : null;
  let order: OrderDoc | null = null;
  if (orderId) {
    const s = await db.collection(COL.orders).doc(orderId).get();
    order = s.exists ? ({ id: s.id, ...s.data() } as OrderDoc) : null;
    if (!order || order.captainId !== uid) {
      throw new HttpsError("permission-denied", "This trip is not assigned to you");
    }
  }
  const open = await db.collection(COL.sosAlerts)
    .where("captainId", "==", uid)
    .where("status", "==", "OPEN")
    .limit(1)
    .get();
  if (!open.empty) return { ok: true, alertId: open.docs[0].id, duplicate: true };

  const lat = Number(req.data?.lat);
  const lng = Number(req.data?.lng);
  const location = Number.isFinite(lat) && Number.isFinite(lng)
    ? { lat, lng, source: "DEVICE" }
    : cap.location
      ? { lat: cap.location.lat, lng: cap.location.lng, source: "LAST_KNOWN", updatedAtMs: cap.location.updatedAtMs }
      : null;
  const now = Date.now();
  const ref = db.collection(COL.sosAlerts).doc();
  const batch = db.batch();
  batch.set(ref, {
    captainId: uid,
    captainName: cap.fullName ?? null,
    captainMobile: cap.mobile ?? null,
    orderId,
    service: order?.service ?? null,
    cityId: order?.cityId ?? cap.cityId,
    districtId: order?.districtId ?? cap.districtId,
    stateId: order?.stateId ?? cap.stateId,
    location,
    status: "OPEN",
    createdAtMs: now,
  });
  if (order) {
    batch.update(db.collection(COL.orders).doc(order.id), {
      sos: { active: true, alertId: ref.id, atMs: now },
    });
  }
  batch.set(db.collection(COL.notifications).doc(), {
    toRole: "ERP",
    type: "SOS",
    alertId: ref.id,
    districtId: order?.districtId ?? cap.districtId,
    stateId: order?.stateId ?? cap.stateId,
    createdAtMs: now,
  });
  batch.set(db.collection(COL.auditLogs).doc(), {
    type: "SOS_TRIGGERED",
    captainId: uid,
    orderId,
    alertId: ref.id,
    atMs: now,
  });
  await batch.commit();

  const emergency = order?.customerId
    ? (await db.collection(COL.users).doc(order.customerId).get()).data()?.emergencyPhone
    : undefined;
  const desk = process.env.SOS_PHONE;
  const dialled = (
    await Promise.all([
      connect(cap.mobile, desk, ref.id),
      emergency ? connect(desk, emergency, ref.id) : Promise.resolve(false),
    ])
  ).some(Boolean);
  if (dialled) await ref.update({ dialledAtMs: Date.now() });
  return { ok: true, alertId: ref.id };
});