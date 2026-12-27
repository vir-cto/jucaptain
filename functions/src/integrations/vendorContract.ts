// /** Every assumption about the vendor app lives in this file. Commission and bank details belong to the ERP copy. */
// export const VENDOR = {
//   profileCollection: "vendors",
//   status: {
//     ACCEPTED: "ACCEPTED",
//     PREPARING: "PREPARING",
//     READY: "READY",
//     PICKED_UP: "PICKED_UP",
//     DELIVERED: "DELIVERED",
//     RETURNED: "RETURNED",
//   },
//   readyStatuses: ["READY", "PACKED"],
// };

// /** Set VENDOR_MONEY_UNIT=rupees if the vendor app stores rupees. */
// export const toPaise = (v: unknown): number =>
//   Math.max(0, Math.round((Number(v) || 0) * (process.env.VENDOR_MONEY_UNIT === "rupees" ? 100 : 1)));

// export const isVendorReady = (vo: Record<string, unknown> | undefined) =>
//   !!vo && VENDOR.readyStatuses.includes(String(vo.status));

// /** Item value only. Delivery and the platform fee are added by createOrder. */
// export const vendorPortionPaise = (vo: Record<string, unknown>) => toPaise(vo.itemsTotalPaise);








import { COL, db } from "../config";

type Doc = Record<string, any> | undefined;

/** Every assumption about the vendor app lives in this file. Fix names here after reading the vendor repo. */
export const VENDOR = {
  profileCollection: "vendors",                           // holds fcmToken (push.ts)
  profileCollections: ["vendor_applications", "vendors"], // store point is looked up here, in this order
  captainModules: ["FOOD", "MART", "PHARMACY"],           // shopping, stays and home services are never captain jobs
  status: { PLACED: "PLACED", ACCEPTED: "ACCEPTED", PREPARING: "PREPARING", READY: "READY", PICKED_UP: "PICKED_UP", DELIVERED: "DELIVERED", RETURNED: "RETURNED" },
  acceptedStatuses: ["ACCEPTED", "PREPARING", "READY"],
  readyStatuses: ["READY", "PACKED"],
  cancelledStatuses: ["CANCELLED", "REJECTED", "AUTO_REJECTED", "EXPIRED"],
};

const up = (v: unknown) => String(v ?? "").toUpperCase();
const pick = (...v: unknown[]) => v.find((x) => x !== undefined && x !== null && x !== "");

/** Vendor money fields are already paise. Set VENDOR_MONEY_UNIT=rupees only if that turns out to be wrong. */
export const toPaise = (v: unknown): number => Math.max(0, Math.round(Number(v) || 0));

export const statusOf = (vo: Doc) => up(vo?.orderStatus ?? vo?.status);
export const moduleOf = (vo: Doc) => up(vo?.moduleId ?? vo?.module ?? vo?.category);
export const isCaptainModule = (vo: Doc) => VENDOR.captainModules.includes(moduleOf(vo));
export const customerOf = (vo: Doc) => String(pick(vo?.customerId, vo?.userId, vo?.uid) ?? "");
export const storeIdOf = (vo: Doc) => String(pick(vo?.applicationId, vo?.vendorId) ?? "");
/** What the customer owes the store for items. A later item removal lowers adjustedTotalPaise. */
export const itemsPaise = (vo: Doc) => toPaise(pick(vo?.adjustedTotalPaise, vo?.subtotalPaise, vo?.itemsTotalPaise));
export const vendorPortionPaise = itemsPaise;
export const isAccepted = (vo: Doc) => VENDOR.acceptedStatuses.includes(statusOf(vo));
export const isReady = (vo: Doc) => VENDOR.readyStatuses.includes(statusOf(vo));
export const isVendorReady = isReady;
export const isCancelled = (vo: Doc) => VENDOR.cancelledStatuses.includes(statusOf(vo));
export const isHandedOver = (vo: Doc) => up(vo?.handoverStatus) === "HANDED_OVER";

/** Pharmacy cannot reach a captain before the prescription is approved. */
export function prescriptionOk(vo: Doc): boolean {
  if (moduleOf(vo) !== "PHARMACY") return true;
  const p = vo?.prescription;
  if (!p || p.required === false) return true;
  return up(p.status) === "APPROVED";
}

export function toMs(v: any): number | null {
  if (v === undefined || v === null || v === "") return null;
  if (typeof v === "number") return v;
  if (typeof v.toMillis === "function") return v.toMillis();
  if (typeof v._seconds === "number") return v._seconds * 1000;
  const t = Date.parse(String(v));
  return Number.isFinite(t) ? t : null;
}
export const readyAtMs = (vo: Doc) => toMs(vo?.estimatedReadyAt ?? vo?.estimatedReadyAtMs);

export function dropOf(vo: Doc) {
  const a = vo?.deliveryAddress ?? {};
  return {
    name: String(pick(a.name, a.label, vo?.customerName) ?? "Customer"),
    address: String(pick(a.fullAddress, a.address, a.line1) ?? ""),
    lat: Number(pick(a.latitude, a.lat)),
    lng: Number(pick(a.longitude, a.lng)),
  };
}

export function paymentOf(vo: Doc): { method: "CASH" | "CASHFREE"; cashfreeOrderId?: string } {
  const raw = up(pick(vo?.paymentMethod, vo?.payment?.method));
  const id = pick(vo?.cashfreeOrderId, vo?.payment?.cashfreeOrderId, vo?.paymentOrderId);
  return ["CASHFREE", "ONLINE", "PREPAID", "UPI", "CARD", "WALLET"].includes(raw)
    ? { method: "CASHFREE", cashfreeOrderId: id ? String(id) : undefined }
    : { method: "CASH" };
}

export interface Store { id: string; name: string; address: string; lat: number; lng: number; cityId?: string }

/** The vendor order does not carry the store point. Use it if the user app copies it, else read the vendor profile. */
export async function loadStore(vo: Doc): Promise<Store | null> {
  const id = storeIdOf(vo);
  const c = (g: any) => ({ lat: Number(pick(g?.latitude, g?.lat, g?._latitude)), lng: Number(pick(g?.longitude, g?.lng, g?._longitude)) });
  let { lat, lng } = c({ lat: vo?.vendorLat, lng: vo?.vendorLng });
  let name = String(pick(vo?.vendorName, vo?.storeName) ?? "");
  let address = String(pick(vo?.vendorAddress, vo?.storeAddress) ?? "");
  let cityId = vo?.cityId ? String(vo.cityId) : undefined;
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || !name) {
    for (const col of VENDOR.profileCollections) {
      const p = id ? (await db.collection(col).doc(id).get()).data() : undefined;
      if (!p) continue;
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) ({ lat, lng } = c(p.location ?? p.geo ?? p.coordinates ?? p.storeLocation ?? p.address?.location ?? p));
      name = name || String(pick(p.businessName, p.storeName, p.tradeName, p.name) ?? "");
      address = address || String(pick(p.address?.fullAddress, p.fullAddress, typeof p.address === "string" ? p.address : undefined, p.address?.line1) ?? "");
      cityId = cityId ?? (p.cityId ? String(p.cityId) : undefined);
      if (Number.isFinite(lat) && Number.isFinite(lng)) break;
    }
  }
  return Number.isFinite(lat) && Number.isFinite(lng) ? { id, name: name || "Store", address, lat, lng, cityId } : null;
}

/** The rider writes the store handover code where the vendor's confirm-handover already looks for it. */
export async function publishHandoverCode(vendorOrderId: string, code: string): Promise<void> {
  await db.collection(COL.vendorOrders).doc(vendorOrderId).collection("secrets").doc("handoverOtp")
    .set({ otp: code, source: "RIDER", createdAtMs: Date.now() }, { merge: true });
}