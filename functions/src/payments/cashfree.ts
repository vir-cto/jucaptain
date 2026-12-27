// import { onCall, onRequest, HttpsError } from "firebase-functions/v2/https";
// import { defineSecret, defineString } from "firebase-functions/params";
// import { FieldValue } from "firebase-admin/firestore";
// import { createHmac, timingSafeEqual } from "crypto";
// import { COL, OrderDoc, REGION, db } from "../config";
// import { settleOrder } from "../trips/settleOrder";

// const CF_ID = defineSecret("CASHFREE_CLIENT_ID");
// const CF_SECRET = defineSecret("CASHFREE_CLIENT_SECRET");
// const CF_MODE = defineString("CASHFREE_MODE", { default: "SANDBOX" });
// const WEBHOOK_URL = defineString("CASHFREE_WEBHOOK_URL");
// const API_VERSION = "2023-08-01";
// const baseUrl = () => (CF_MODE.value() === "PRODUCTION" ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg");

// type Purpose = "CAPTAIN_DUE" | "ORDER_STAGE";

// async function createCashfreeOrder(a: { cfOrderId: string; amountPaise: number; customerId: string; phone: string; purpose: Purpose; meta: Record<string, unknown> }) {
//   const phone = a.phone.replace(/\D/g, "").slice(-10);
//   if (phone.length !== 10) throw new HttpsError("failed-precondition", "A 10-digit mobile number is needed to pay");
//   const res = await fetch(`${baseUrl()}/orders`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json", "x-api-version": API_VERSION, "x-client-id": CF_ID.value(), "x-client-secret": CF_SECRET.value() },
//     body: JSON.stringify({
//       order_id: a.cfOrderId, order_amount: Number((a.amountPaise / 100).toFixed(2)), order_currency: "INR",
//       customer_details: { customer_id: a.customerId, customer_phone: phone },
//       order_meta: { notify_url: WEBHOOK_URL.value() },
//     }),
//   });
//   const json = (await res.json().catch(() => ({}))) as { payment_session_id?: string; message?: string };
//   if (!res.ok || !json.payment_session_id) throw new HttpsError("unavailable", json.message ?? "Could not start the payment");
//   await db.collection(COL.payments).doc(a.cfOrderId).set({ ...a.meta, purpose: a.purpose, amountPaise: a.amountPaise, status: "CREATED", createdAtMs: Date.now() });
//   return { orderId: a.cfOrderId, paymentSessionId: json.payment_session_id };
// }

// /** Captain pays dues. The amount comes from the captain document, never from the client. */
// export const createDuePaymentOrder = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const c = (await db.collection(COL.captains).doc(uid).get()).data();
//   const due = Number(c?.duePaise ?? 0);
//   if (due <= 0) throw new HttpsError("failed-precondition", "You have no dues");
//   const want = req.data?.amountPaise !== undefined ? Math.round(Number(req.data.amountPaise)) : due;
//   const amountPaise = Math.min(Math.max(want || due, 100), due);
//   return createCashfreeOrder({ cfOrderId: `DUE_${uid.slice(0, 12)}_${Date.now()}`, amountPaise, customerId: uid, phone: String(c?.mobile ?? ""), purpose: "CAPTAIN_DUE", meta: { captainId: uid } });
// });

// /** Customer pays one stage of an existing order. The amount is the stage amount on the order. */
// export const createOrderStagePayment = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
//   const uid = req.auth?.uid;
//   if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
//   const orderId = String(req.data?.orderId ?? "");
//   const stageKey = String(req.data?.stageKey ?? "");
//   const o = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
//   if (!o || o.customerId !== uid) throw new HttpsError("permission-denied", "Not your order");
//   const st = o.payment.stages[stageKey];
//   if (!st || st.status !== "PENDING" || o.payment.method !== "CASHFREE") throw new HttpsError("failed-precondition", "Nothing to pay online for this stage");
//   const phone = String((await db.collection(COL.users).doc(uid).get()).data()?.phone ?? "");
//   return createCashfreeOrder({ cfOrderId: `OS_${orderId}_${stageKey}_${Date.now()}`.slice(0, 50), amountPaise: st.amountPaise, customerId: uid, phone, purpose: "ORDER_STAGE", meta: { customerId: uid, ordersDocId: orderId, stageKey } });
// });

// /** Verify the signature, mark paid once, then credit dues or mark the stage paid and settle. Refunds are only recorded. */
// export const cashfreeWebhook = onRequest({ region: REGION, secrets: [CF_SECRET] }, async (req, res) => {
//   const sig = req.get("x-webhook-signature");
//   const ts = req.get("x-webhook-timestamp");
//   const raw = req.rawBody;
//   if (!sig || !ts || !raw) { res.status(400).send("bad request"); return; }
//   const expected = createHmac("sha256", CF_SECRET.value()).update(ts + raw.toString("utf8")).digest("base64");
//   const a = Buffer.from(sig);
//   const b = Buffer.from(expected);
//   if (a.length !== b.length || !timingSafeEqual(a, b)) { res.status(401).send("bad signature"); return; }

//   const body = JSON.parse(raw.toString("utf8"));
//   const cfOrderId = body?.data?.order?.order_id as string | undefined;
//   if (!cfOrderId) { res.status(200).send("ignored"); return; }
//   if (body.type === "PAYMENT_SUCCESS_WEBHOOK" && body.data?.payment?.payment_status === "SUCCESS") {
//     const toSettle = await markPaid(cfOrderId, Number(body.data.order.order_amount), String(body.data.payment.cf_payment_id ?? ""));
//     if (toSettle) await settleOrder(toSettle);
//   } else if (body.type === "PAYMENT_FAILED_WEBHOOK") {
//     await db.collection(COL.payments).doc(cfOrderId).set({ status: "FAILED", failedAtMs: Date.now() }, { merge: true });
//   } else if (body.type === "REFUND_STATUS_WEBHOOK") {
//     const r = body.data?.refund;
//     if (r?.refund_id) {
//       await db.collection(COL.paymentEvents).doc(String(r.refund_id)).set({
//         type: "REFUND",
//         cfOrderId,
//         refundId: String(r.refund_id),
//         status: String(r.refund_status ?? ""),
//         amountPaise: Math.round(Number(r.refund_amount ?? 0) * 100),
//         atMs: Date.now(),
//       }, { merge: true });
//     }
//   }
//   res.status(200).send("ok");
// });

// async function markPaid(cfOrderId: string, amountRupees: number, cfPaymentId: string): Promise<string | null> {
//   const ref = db.collection(COL.payments).doc(cfOrderId);
//   return db.runTransaction(async (tx) => {
//     const p = (await tx.get(ref)).data();
//     if (!p || p.status === "PAID") return null;
//     const oref = p.purpose === "ORDER_STAGE" ? db.collection(COL.orders).doc(p.ordersDocId) : null;
//     const o = oref ? ((await tx.get(oref)).data() as OrderDoc | undefined) : undefined;
//     const paidPaise = Math.round(amountRupees * 100);
//     if (paidPaise !== p.amountPaise) { tx.update(ref, { status: "AMOUNT_MISMATCH", paidPaise, cfPaymentId }); return null; }
//     const now = Date.now();
//     tx.update(ref, { status: "PAID", cfPaymentId, paidAtMs: now });
//     if (p.purpose === "CAPTAIN_DUE") {
//       tx.update(db.collection(COL.captains).doc(p.captainId), { duePaise: FieldValue.increment(-p.amountPaise) });
//       tx.set(db.collection(COL.ledger).doc(`due_payment_${cfOrderId}`), { captainId: p.captainId, type: "DUE_PAYMENT", creditPaise: 0, duePaise: -p.amountPaise, ref: cfOrderId, createdAtMs: now });
//       return null;
//     }
//     if (oref && o?.payment.stages[p.stageKey]?.status === "PENDING") {
//       tx.update(oref, { [`payment.stages.${p.stageKey}.status`]: "PAID", [`payment.stages.${p.stageKey}.method`]: "CASHFREE", [`payment.stages.${p.stageKey}.collectedAtMs`]: now });
//       return oref.id;
//     }
//     return null;
//   });
// }










import { onCall, onRequest, HttpsError } from "firebase-functions/v2/https";
import { defineSecret, defineString } from "firebase-functions/params";
import { FieldValue } from "firebase-admin/firestore";
import { createHmac, timingSafeEqual } from "crypto";
import { COL, OrderDoc, REGION, db } from "../config";
import { settleOrder } from "../trips/settleOrder";

const CF_ID = defineSecret("CASHFREE_CLIENT_ID");
const CF_SECRET = defineSecret("CASHFREE_CLIENT_SECRET");
const CF_MODE = defineString("CASHFREE_MODE", { default: "SANDBOX" });
const WEBHOOK_URL = defineString("CASHFREE_WEBHOOK_URL");
const API_VERSION = "2023-08-01";
const baseUrl = () => (CF_MODE.value() === "PRODUCTION" ? "https://api.cashfree.com/pg" : "https://sandbox.cashfree.com/pg");

type Purpose = "CAPTAIN_DUE" | "ORDER_STAGE" | "SUBSCRIPTION" | "JOINING_FEE";

async function createCashfreeOrder(a: { cfOrderId: string; amountPaise: number; customerId: string; phone: string; purpose: Purpose; meta: Record<string, unknown> }) {
  const phone = a.phone.replace(/\D/g, "").slice(-10);
  if (phone.length !== 10) throw new HttpsError("failed-precondition", "A 10-digit mobile number is needed to pay");
  const res = await fetch(`${baseUrl()}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-version": API_VERSION, "x-client-id": CF_ID.value(), "x-client-secret": CF_SECRET.value() },
    body: JSON.stringify({
      order_id: a.cfOrderId, order_amount: Number((a.amountPaise / 100).toFixed(2)), order_currency: "INR",
      customer_details: { customer_id: a.customerId, customer_phone: phone },
      order_meta: { notify_url: WEBHOOK_URL.value() },
    }),
  });
  const json = (await res.json().catch(() => ({}))) as { payment_session_id?: string; message?: string };
  if (!res.ok || !json.payment_session_id) throw new HttpsError("unavailable", json.message ?? "Could not start the payment");
  await db.collection(COL.payments).doc(a.cfOrderId).set({ ...a.meta, purpose: a.purpose, amountPaise: a.amountPaise, status: "CREATED", createdAtMs: Date.now() });
  return { orderId: a.cfOrderId, paymentSessionId: json.payment_session_id };
}

/** Captain pays dues. The amount comes from the captain document, never from the client. */
export const createDuePaymentOrder = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const c = (await db.collection(COL.captains).doc(uid).get()).data();
  const due = Number(c?.duePaise ?? 0);
  if (due <= 0) throw new HttpsError("failed-precondition", "You have no dues");
  const want = req.data?.amountPaise !== undefined ? Math.round(Number(req.data.amountPaise)) : due;
  const amountPaise = Math.min(Math.max(want || due, 100), due);
  return createCashfreeOrder({ cfOrderId: `DUE_${uid.slice(0, 12)}_${Date.now()}`, amountPaise, customerId: uid, phone: String(c?.mobile ?? ""), purpose: "CAPTAIN_DUE", meta: { captainId: uid } });
});

export const createJoiningFeeOrder = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const c = (await db.collection(COL.captains).doc(uid).get()).data();
  if (!c) throw new HttpsError("not-found", "Submit the company form first");
  const feeId = c.onboardingMode === "PACKERS_MOVERS" ? "PACKERS" : String(c.onboardingMode);
  const fee = (await db.collection("vendor_joining_fee_config").doc(feeId).get()).data();
  const amountPaise = Math.round(Number(fee?.amountPaise ?? 0));
  if (amountPaise <= 0) {
    await db.collection(COL.captains).doc(uid).set({ joiningFeeStatus: "WAIVED" }, { merge: true });
    return { waived: true };
  }
  return createCashfreeOrder({
    cfOrderId: `JOIN_${uid.slice(0, 12)}_${Date.now()}`,
    amountPaise, customerId: uid, phone: String(c.mobile || req.auth?.token.phone_number || ""),
    purpose: "JOINING_FEE", meta: { captainId: uid, moduleId: feeId },
  });
});

/** Customer pays one stage of an existing order. The amount is the stage amount on the order. */
export const createSubscriptionOrder = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const planId = String(req.data?.planId ?? "");
  const [planS, capS] = await Promise.all([
    db.collection("subscriptionPlans").doc(planId).get(),
    db.collection(COL.captains).doc(uid).get(),
  ]);
  const plan = planS.data();
  const c = capS.data();
  if (!plan || plan.active === false) throw new HttpsError("not-found", "This plan is not available");
  if (!c || c.verificationStatus !== "ACTIVE") throw new HttpsError("failed-precondition", "Your account is not active");
  const sub = c.activeSubscription;
  if (sub?.status === "ACTIVE" && Number(sub.expiresAtMs ?? 0) > Date.now()) {
    throw new HttpsError("failed-precondition", "Your current plan is still active. You can renew after it ends.");
  }
  const amountPaise = Math.round(Number(plan.pricePaise));
  const durationDays = Math.round(Number(plan.durationDays));
  if (!(amountPaise >= 100) || !(durationDays >= 1)) throw new HttpsError("failed-precondition", "This plan is not configured correctly");
  return createCashfreeOrder({
    cfOrderId: `SUB_${uid.slice(0, 12)}_${Date.now()}`,
    amountPaise,
    customerId: uid,
    phone: String(c.mobile ?? ""),
    purpose: "SUBSCRIPTION",
    meta: { captainId: uid, planId, planName: String(plan.name ?? "Plan"), durationDays, services: Array.isArray(plan.services) ? plan.services : [] },
  });
});
export const createOrderStagePayment = onCall({ region: REGION, secrets: [CF_ID, CF_SECRET] }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign in first");
  const orderId = String(req.data?.orderId ?? "");
  const stageKey = String(req.data?.stageKey ?? "");
  const o = (await db.collection(COL.orders).doc(orderId).get()).data() as OrderDoc | undefined;
  if (!o || o.customerId !== uid) throw new HttpsError("permission-denied", "Not your order");
  const st = o.payment.stages[stageKey];
  if (!st || st.status !== "PENDING" || o.payment.method !== "CASHFREE") throw new HttpsError("failed-precondition", "Nothing to pay online for this stage");
  const phone = String((await db.collection(COL.users).doc(uid).get()).data()?.phone ?? "");
  return createCashfreeOrder({ cfOrderId: `OS_${orderId}_${stageKey}_${Date.now()}`.slice(0, 50), amountPaise: st.amountPaise, customerId: uid, phone, purpose: "ORDER_STAGE", meta: { customerId: uid, ordersDocId: orderId, stageKey } });
});

/** Verify the signature, mark paid once, then credit dues or mark the stage paid and settle. Refunds are only recorded. */
export const cashfreeWebhook = onRequest({ region: REGION, secrets: [CF_SECRET] }, async (req, res) => {
  const sig = req.get("x-webhook-signature");
  const ts = req.get("x-webhook-timestamp");
  const raw = req.rawBody;
  if (!sig || !ts || !raw) { res.status(400).send("bad request"); return; }
  const expected = createHmac("sha256", CF_SECRET.value()).update(ts + raw.toString("utf8")).digest("base64");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) { res.status(401).send("bad signature"); return; }

  const body = JSON.parse(raw.toString("utf8"));
  const cfOrderId = body?.data?.order?.order_id as string | undefined;
  if (!cfOrderId) { res.status(200).send("ignored"); return; }

  if (body.type === "PAYMENT_SUCCESS_WEBHOOK" && body.data?.payment?.payment_status === "SUCCESS") {
    const toSettle = await markPaid(cfOrderId, Number(body.data.order.order_amount), String(body.data.payment.cf_payment_id ?? ""));
    if (toSettle) await settleOrder(toSettle);
  } else if (body.type === "PAYMENT_FAILED_WEBHOOK") {
    await db.collection(COL.payments).doc(cfOrderId).set({ status: "FAILED", failedAtMs: Date.now() }, { merge: true });
  } else if (body.type === "REFUND_STATUS_WEBHOOK") {
    const rf = body.data?.refund ?? {};
    const refundId = String(rf.refund_id ?? "");
    const status = String(rf.refund_status ?? "");
    if (refundId) {
      await db.collection(COL.paymentEvents).doc(`${refundId}_${status}`).set({
        type: "REFUND",
        kind: "REFUND",
        cfOrderId,
        refundId,
        status,
        amountPaise: Math.round(Number(rf.refund_amount ?? 0) * 100),
        atMs: Date.now(),
      }, { merge: true });
    }
  }
  res.status(200).send("ok");
});

async function markPaid(cfOrderId: string, amountRupees: number, cfPaymentId: string): Promise<string | null> {
  const ref = db.collection(COL.payments).doc(cfOrderId);
  return db.runTransaction(async (tx) => {
    const p = (await tx.get(ref)).data();
    if (!p || p.status === "PAID") return null;
    const oref = p.purpose === "ORDER_STAGE" ? db.collection(COL.orders).doc(p.ordersDocId) : null;
    const o = oref ? ((await tx.get(oref)).data() as OrderDoc | undefined) : undefined;
    const paidPaise = Math.round(amountRupees * 100);
    if (paidPaise !== p.amountPaise) { tx.update(ref, { status: "AMOUNT_MISMATCH", paidPaise, cfPaymentId }); return null; }
    const now = Date.now();
    tx.update(ref, { status: "PAID", cfPaymentId, paidAtMs: now });
    if (p.purpose === "SUBSCRIPTION") {
      const exp = now + Number(p.durationDays) * 86_400_000;
      tx.update(db.collection(COL.captains).doc(p.captainId), {
        activeSubscription: {
          planId: p.planId, planName: p.planName, pricePaise: p.amountPaise, durationDays: p.durationDays,
          services: p.services ?? [], startedAtMs: now, expiresAtMs: exp, expiresAt: new Date(exp).toISOString(),
          status: "ACTIVE", commissionWaived: true, payRef: cfOrderId,
        },
      });
      tx.set(db.collection(COL.ledger).doc(`subscription_${cfOrderId}`), {
        captainId: p.captainId, type: "SUBSCRIPTION_PURCHASE", creditPaise: 0, duePaise: 0, amountPaise: p.amountPaise, planId: p.planId, ref: cfOrderId, createdAtMs: now,
      });
      return null;
    }
    if (p.purpose === "CAPTAIN_DUE") {
      tx.update(db.collection(COL.captains).doc(p.captainId), { duePaise: FieldValue.increment(-p.amountPaise) });
      tx.set(db.collection(COL.ledger).doc(`due_payment_${cfOrderId}`), { captainId: p.captainId, type: "DUE_PAYMENT", creditPaise: 0, duePaise: -p.amountPaise, ref: cfOrderId, createdAtMs: now });
      return null;
    }
    if (p.purpose === "JOINING_FEE") {
      tx.set(db.collection(COL.captains).doc(String(p.captainId)), { joiningFeeStatus: "PAID", joiningFeePaidAtMs: now }, { merge: true });
      return null;
    }
    if (oref && o?.payment.stages[p.stageKey]?.status === "PENDING") {
      tx.update(oref, { [`payment.stages.${p.stageKey}.status`]: "PAID", [`payment.stages.${p.stageKey}.method`]: "CASHFREE", [`payment.stages.${p.stageKey}.collectedAtMs`]: now });
      return oref.id;
    }
    return null;
  });
}