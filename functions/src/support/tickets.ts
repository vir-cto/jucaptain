import { onCall, HttpsError } from "firebase-functions/v2/https";
import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { FieldValue } from "firebase-admin/firestore";
import { COL, ErpCity, REGION, db, getErpConfig } from "../config";

export const SUPPORT_CATEGORIES = [
  "REFUND", "FARE_DISPUTE", "CANCEL_FEE", "PAYOUT", "DUES", "ACCIDENT", "SAFETY", "VEHICLE",
  "DOCUMENTS", "ACCOUNT", "CUSTOMER_BEHAVIOUR", "VENDOR_ISSUE", "APP_BUG", "GPS_ISSUE", "OTHER",
] as const;
type Category = (typeof SUPPORT_CATEGORIES)[number];
const NEEDS_ORDER: Category[] = ["REFUND", "FARE_DISPUTE", "CANCEL_FEE", "VENDOR_ISSUE"];
const DEFAULT_ROUTE: Record<string, "TECH_ADMIN" | "DISTRICT_ADMIN" | "STATE_ADMIN"> = {
  APP_BUG: "TECH_ADMIN", GPS_ISSUE: "TECH_ADMIN",
  ACCIDENT: "DISTRICT_ADMIN", SAFETY: "DISTRICT_ADMIN", REFUND: "DISTRICT_ADMIN", FARE_DISPUTE: "DISTRICT_ADMIN",
  CANCEL_FEE: "DISTRICT_ADMIN", PAYOUT: "DISTRICT_ADMIN", DUES: "DISTRICT_ADMIN", VEHICLE: "DISTRICT_ADMIN",
  DOCUMENTS: "DISTRICT_ADMIN", ACCOUNT: "DISTRICT_ADMIN", CUSTOMER_BEHAVIOUR: "DISTRICT_ADMIN",
  VENDOR_ISSUE: "DISTRICT_ADMIN", OTHER: "DISTRICT_ADMIN",
};
const DEFAULT_PRIORITY: Record<string, "LOW" | "MEDIUM" | "HIGH" | "URGENT"> = {
  ACCIDENT: "URGENT", SAFETY: "URGENT",
  REFUND: "HIGH", FARE_DISPUTE: "HIGH", PAYOUT: "HIGH", DUES: "HIGH", CANCEL_FEE: "HIGH",
};
const OPEN = ["OPEN", "IN_PROGRESS", "WAITING_FOR_SUPPORT", "WAITING_FOR_CAPTAIN"];
const bad = (m: string) => new HttpsError("invalid-argument", m);

export const createSupportTicket = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const d = req.data ?? {};
  const category = String(d.category ?? "").toUpperCase() as Category;
  if (!SUPPORT_CATEGORIES.includes(category)) throw bad("Choose a category");
  const subject = String(d.subject ?? "").trim();
  const description = String(d.description ?? "").trim();
  if (subject.length < 5 || subject.length > 150) throw bad("The subject must be 5 to 150 characters");
  if (description.length < 15 || description.length > 5000) throw bad("The description must be 15 to 5,000 characters");
  const orderId = String(d.orderId ?? "").trim();
  if (NEEDS_ORDER.includes(category) && !orderId) throw bad("Pick the trip this request is about");
  const capSnap = await db.collection(COL.captains).doc(uid).get();
  const cap = capSnap.data();
  if (!cap) throw new HttpsError("permission-denied", "Captain account not found");
  const [cfg, mine] = await Promise.all([
    getErpConfig(),
    db.collection(COL.supportTickets).where("ownerUid", "==", uid).get(),
  ]);
  const open = mine.docs.filter((t) => OPEN.includes(String(t.data().status)));
  if (open.length >= (cfg.maxOpenTickets ?? 5)) {
    throw new HttpsError("resource-exhausted", "You have too many open requests. Wait for a reply or close one.");
  }
  let order: Record<string, any> | undefined;
  if (orderId) {
    const o = await db.collection(COL.orders).doc(orderId).get();
    order = o.data();
    if (!order || order.captainId !== uid) throw new HttpsError("permission-denied", "That trip is not yours");
    if (category === "REFUND" && open.some((t) => t.data().orderId === orderId && t.data().category === "REFUND")) {
      throw new HttpsError("already-exists", "A refund request for this trip is already open");
    }
  }
  const cityId = String(order?.cityId ?? cap.cityId ?? "");
  const city = cityId ? ((await db.collection(COL.erpCities).doc(cityId).get()).data() as ErpCity | undefined) : undefined;
  const now = Date.now();
  const ref = db.collection(COL.supportTickets).doc();
  const ticketNumber = `JC-${now.toString(36).toUpperCase().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
  const routeTo = cfg.supportRouting?.[category] ?? DEFAULT_ROUTE[category] ?? "DISTRICT_ADMIN";
  const priority = cfg.supportPriority?.[category] ?? DEFAULT_PRIORITY[category] ?? "MEDIUM";
  const senderName = String(cap.fullName ?? cap.name ?? "Captain");
  const batch = db.batch();
  batch.set(ref, {
    ownerUid: uid,
    ownerRole: "CAPTAIN",
    captainId: uid,
    applicationId: null,
    ticketNumber,
    subject,
    category,
    description,
    priority,
    status: "OPEN",
    routeTo,
    cityId: cityId || null,
    districtId: order?.districtId ?? city?.districtId ?? cap.districtId ?? null,
    stateId: order?.stateId ?? city?.stateId ?? cap.stateId ?? null,
    orderId: orderId || null,
    orderSummary: order
      ? { service: order.service, status: order.status, itemsTotalPaise: order.itemsTotalPaise ?? 0,
          totalPaise: order.fareSnapshot?.totalPaise ?? 0, paymentMethod: order.payment?.method ?? null }
      : null,
    refund: category === "REFUND" ? { orderId, status: "REQUESTED", requestedBy: "CAPTAIN" } : null,
    lastMessage: description.slice(0, 250),
    lastMessageBy: "CAPTAIN",
    createdBy: uid,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
    lastReplyAt: FieldValue.serverTimestamp(),
    createdAtMs: now,
    updatedAtMs: now,
    assignedSupportUid: null,
    resolution: null,
  });
  batch.set(ref.collection("messages").doc(), {
    message: description, senderUid: uid, senderRole: "CAPTAIN", senderName,
    attachments: [], createdAt: FieldValue.serverTimestamp(), createdAtMs: now,
  });
  await batch.commit();
  return { ticketId: ref.id, ticketNumber, routeTo, priority };
});

export const replySupportTicket = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const ticketId = String(req.data?.ticketId ?? "");
  const message = String(req.data?.message ?? "").trim();
  if (!ticketId) throw bad("ticketId is required");
  if (message.length < 2 || message.length > 5000) throw bad("Your reply must be 2 to 5,000 characters");
  const ref = db.collection(COL.supportTickets).doc(ticketId);
  const t = (await ref.get()).data();
  if (!t || t.ownerUid !== uid || t.ownerRole !== "CAPTAIN") throw new HttpsError("not-found", "Support ticket not found");
  const status = String(t.status ?? "OPEN").toUpperCase();
  if (status === "CLOSED") throw new HttpsError("failed-precondition", "This ticket is closed. Open a new one instead.");
  const cap = (await db.collection(COL.captains).doc(uid).get()).data();
  const now = Date.now();
  const batch = db.batch();
  batch.set(ref.collection("messages").doc(), {
    message, senderUid: uid, senderRole: "CAPTAIN", senderName: String(cap?.fullName ?? cap?.name ?? "Captain"),
    attachments: [], createdAt: FieldValue.serverTimestamp(), createdAtMs: now,
  });
  batch.update(ref, {
    updatedAt: FieldValue.serverTimestamp(), lastReplyAt: FieldValue.serverTimestamp(), updatedAtMs: now,
    lastMessage: message.slice(0, 250), lastMessageBy: "CAPTAIN",
    ...(["WAITING_FOR_CAPTAIN", "RESOLVED"].includes(status) ? { status: "OPEN" } : {}),
  });
  await batch.commit();
  return { ok: true };
});

export const onSupportMessage = onDocumentCreated(
  { document: "support_tickets/{ticketId}/messages/{messageId}", region: REGION },
  async (event) => {
    const m = event.data?.data();
    if (!m || m.senderRole === "CAPTAIN") return;
    const t = (await db.collection(COL.supportTickets).doc(event.params.ticketId).get()).data();
    if (!t || t.ownerRole !== "CAPTAIN") return;
    await db.collection(COL.notifications).add({
      toCaptainId: t.ownerUid, type: "SUPPORT_REPLY", ticketId: event.params.ticketId, createdAtMs: Date.now(),
    });
  },
);