// import { onDocumentCreated } from "firebase-functions/v2/firestore";
// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { getMessaging } from "firebase-admin/messaging";
// import { FieldValue } from "firebase-admin/firestore";
// import { COL, REGION, db } from "../config";
// import { VENDOR } from "../integration/vendorContract";

// const COPY: Record<string, { title: string; body: string }> = {
//   NEW_OFFER: { title: "New order nearby", body: "Open Ju Captain to accept before it expires." },
//   START_PREPARING: { title: "Captain assigned", body: "Start packing the order now." },
// };

// export const pushOnNotification = onDocumentCreated({ document: `${COL.notifications}/{id}`, region: REGION }, async (event) => {
//   const n = event.data?.data();
//   const copy = n && COPY[n.type];
//   if (!n || !copy) return;
//   const ref = n.toCaptainId ? db.collection(COL.captains).doc(n.toCaptainId) : n.toVendorId ? db.collection(VENDOR.profileCollection).doc(n.toVendorId) : null;
//   const token = ref ? (await ref.get()).data()?.fcmToken : null;
//   if (!ref || !token) return;
//   try {
//     await getMessaging().send({
//       token, notification: copy, data: { type: String(n.type), orderId: String(n.orderId ?? "") },
//       android: { priority: "high", ttl: 30_000 }, webpush: { headers: { Urgency: "high", TTL: "30" } },
//     });
//   } catch (e) {
//     if (String((e as { code?: string }).code).includes("registration-token-not-registered")) await ref.update({ fcmToken: FieldValue.delete() });
//   }
// });

// export const registerPushToken = onCall({ region: REGION }, async (req) => {
//   const uid = req.auth?.uid;
//   const token = String(req.data?.token ?? "");
//   if (!uid || !token) throw new HttpsError("invalid-argument", "Token required");
//   await db.collection(COL.captains).doc(uid).update({ fcmToken: token });
//   return { ok: true };
// });













import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { onCall, HttpsError } from "firebase-functions/v2/https";
import { getMessaging } from "firebase-admin/messaging";
import { FieldValue } from "firebase-admin/firestore";
import { COL, REGION, db } from "../config";
import { VENDOR } from "../integrations/vendorContract";

const COPY: Record<string, { title: string; body: string }> = {
  NEW_OFFER: { title: "New order nearby", body: "Open Ju Captain to accept before it expires." },
  START_PREPARING: { title: "Captain assigned", body: "Start packing the order now." },
  SUPPORT_REPLY: { title: "Support replied", body: "Open Help & Support to read the reply." },
  ORDER_CANCELLED: { title: "Order cancelled", body: "The store cancelled this order. You are free for the next one." },
};

export const pushOnNotification = onDocumentCreated({ document: `${COL.notifications}/{id}`, region: REGION }, async (event) => {
  const n = event.data?.data();
  const copy = n && (COPY[n.type] ?? (n.title && n.body ? { title: String(n.title), body: String(n.body) } : undefined));
  if (!n || !copy) return;
  const ref = n.toCaptainId
    ? db.collection(COL.captains).doc(n.toCaptainId)
    : n.toVendorId
      ? db.collection(VENDOR.profileCollection).doc(n.toVendorId)
      : null;
  const token = ref ? (await ref.get()).data()?.fcmToken : null;
  if (!ref || !token) return;
  try {
    await getMessaging().send({
      token,
      notification: copy,
      data: { type: String(n.type), orderId: String(n.orderId ?? "") },
      android: { priority: "high", ttl: 30_000 },
      webpush: { headers: { Urgency: "high", TTL: "30" } },
    });
  } catch (e) {
    if (String((e as { code?: string }).code).includes("registration-token-not-registered")) {
      await ref.update({ fcmToken: FieldValue.delete() });
    }
  }
});

export const registerPushToken = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  const token = String(req.data?.token ?? "");
  if (!uid || !token) throw new HttpsError("invalid-argument", "Token required");
  await db.collection(COL.captains).doc(uid).update({ fcmToken: token });
  return { ok: true };
});