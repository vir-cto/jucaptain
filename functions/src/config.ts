import { getApps, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

if (!getApps().length) initializeApp();
export const db = getFirestore();
try { db.settings({ ignoreUndefinedProperties: true }); } catch { /* already configured */ }

export const REGION = "asia-south1";

export const COL = {
  captains: "captains",
  captainServices: "captain_services",
  captainVehicles: "captain_vehicles",
  captainDocuments: "captain_documents",
  kycCases: "captain_kyc_cases",
  erpEvents: "erp_verification_events",
  notifications: "notifications",
  auditLogs: "audit_logs",
  orders: "orders",
  ordersPrivate: "orders_private",
  offers: "offers",
  users: "users",
  vendorOrders: "vendor_orders",
  payments: "payments",
  paymentEvents: "payment_events",
  ledger: "captain_ledger",
  erpCharges: "erp_charges",
  callRequests: "call_requests",
  sosAlerts: "sos_alerts",
  batches: "batches",
  payoutAccounts: "captain_payout_accounts",
  orderTracking: "order_tracking",
  // ERP-owned (Super Admin writes, apps only read)
  erpCities: "geo_cities",
  erpPricing: "erp_pricing", // erp_pricing/{cityId}
  erpConfig: "erp_config",
  supportTickets: "support_tickets",
  erpAlerts: "erp_alerts",
} as const;
export const ERP_CONFIG_DOC = "captain";
export const COLLECTIONS = {
  ...COL,
  referralCodes: "referral_codes",
  referralRelationships: "referral_relationships",
  referralLedger: "referral_ledger",
  wallets: "wallets",
} as const;

export const SERVICES = ["JURIDE", "JUCART", "JUPARCEL", "JULOGISTICS", "JURENTALS", "JUPACKERS"] as const;
export type Service = (typeof SERVICES)[number];
export type VehicleClass =
  | "BIKE" | "BIKE_LITE" | "AUTO" | "AUTO_LITE"
  | "CAB_NON_AC" | "CAB_NON_AC_LITE" | "CAB_AC" | "CAB_AC_LITE" | "TRUCK";
export type TruckType = "3W" | "4W" | "CONTAINER";
export const TRUCK_ORDER: TruckType[] = ["3W", "4W", "CONTAINER"];
export type OnboardingMode = "VEHICLE" | "RENTALS" | "PACKERS_MOVERS";
export type CartCategory = "FOOD" | "MART" | "PHARMACY";
export type PaymentMethod = "CASH" | "CASHFREE" | "PHONEPE_PERSONAL";

/** Legacy JUFOOD orders are treated as JUCART. */
export function normalizeService(raw: unknown): Service | null {
  const s = String(raw ?? "").toUpperCase();
  if (s === "JUFOOD") return "JUCART";
  return (SERVICES as readonly string[]).includes(s) ? (s as Service) : null;
}

/** Keep identical to src/lib/service-vehicle-map.ts */
export const SERVICE_VEHICLE_MAP: Record<VehicleClass, Service[]> = {
  BIKE: ["JURIDE", "JUCART", "JUPARCEL"],
  BIKE_LITE: ["JURIDE", "JUCART", "JUPARCEL"],
  AUTO: ["JURIDE"],
  AUTO_LITE: ["JURIDE"],
  CAB_NON_AC: ["JURIDE"],
  CAB_NON_AC_LITE: ["JURIDE"],
  CAB_AC: ["JURIDE"],
  CAB_AC_LITE: ["JURIDE"],
  TRUCK: ["JULOGISTICS", "JUPARCEL"],
};
export const parcelClassForWeight = (kg: number): VehicleClass => {
  if (kg <= 10) return "BIKE";
  throw new Error("This load is logistics");
};

// Non-monetary operating constants. Every rupee value comes from the ERP.
export const DISPATCH_RADIUS_KM = 10;
export const OFFER_TTL_SECONDS = 30;
export const MAX_OFFERS_PER_ROUND = 5;
export const MAX_DISPATCH_ROUNDS = 6;
export const MAX_VENDOR_STOPS = 3;
export const PIN_MAX_ATTEMPTS = 5;
export const SPLIT_PAYMENT_SERVICES: Service[] = ["JULOGISTICS", "JUPACKERS"];
export const SPLIT_FIRST_PERCENT = 50;

export interface RentalPackage {
  label: string;
  hours: number;
  includedKm: number;
  pricePaise: number;
  extraKmPaise: number;
  extraHourPaise: number;
}

export interface RateCard {
  baseDistanceKm: number;
  baseChargePaise: number;
  perKmPaise: number;
  waitFreeMinutes: number;
  waitPerMinutePaise: number;
  cancelFeePaise: number;
  platformFeePaise: number;
  commissionPercent: number;
  scheduleFeePaise?: number;        // booking fee, company revenue (no commission)
  helperPerPersonPaise?: number;    // absent = helpers not offered in this city
  helperMax?: number;
  minItemPaise?: number;
  outstation?: {
    perKmPaise: number;
    minKmPerDay: number;
    driverAllowancePerDayPaise: number;
  };
  rental?: {
    packages: Record<string, RentalPackage>;
    depositPaise: number;
  };
}

export interface SurgeRule {
  enabled?: boolean;
  startHour?: number;
  endHour?: number;
  days?: number[];
  multiplierPct: number;
  label?: string;
  services?: Service[];
}

export interface SurgeConfig {
  night?: SurgeRule;
  peaks?: SurgeRule[];
  maxMultiplierPct?: number;
  demand?: {
    enabled: boolean;
    minOpenOrders?: number;
    tiers: Array<{ minRatio: number; multiplierPct: number }>;
    services?: Service[];
  };
}

/** erp_pricing/{cityId}: the metro or non-metro column is chosen by the city's isMetro flag. */
export interface ErpPricing {
  metro: Record<string, RateCard>;
  nonMetro: Record<string, RateCard>;
  gstPercent: number;
  version?: number;
  surge?: SurgeConfig;
}

export interface ErpCity {
  name: string;
  stateId: string;
  districtId: string;
  isMetro: boolean;
  active: boolean;
}

export interface ErpConfig {
  dueLimitPaise?: number;
  referralCap?: number;
  routeFactor?: number;
  maxDispatchRounds?: number;
  maxExtraPaise?: number;
  scheduleLeadMinutes?: number;
  scheduleMinAdvanceMinutes?: number;
  scheduleMaxAdvanceDays?: number;
  requireVendorReady?: boolean;
  cartDispatchMode?: "ON_ACCEPT" | "BEFORE_READY" | "ON_READY";
  cartDispatchLeadMinutes?: number;
  locationMaxAgeMs?: number;
  offersPerRound?: number;
  offerTtlSeconds?: number;
  dispatchRadiusKm?: number;
  maxVendorStops?: number;
  truckTypes?: Record<string, { maxKg: number }>;
  allowLargerTruck?: boolean;
  arriveRadiusM?: number;
  geofenceEnabled?: boolean;
  batching?: {
    enabled: boolean;
    maxOrders?: number;
    maxPickupGapKm?: number;
    maxDropGapKm?: number;
  };
  dispatchRadiusKmByService?: Partial<Record<Service, number>>;
  supportRouting?: Record<string, "TECH_ADMIN" | "DISTRICT_ADMIN" | "STATE_ADMIN">;
  supportPriority?: Record<string, "LOW" | "MEDIUM" | "HIGH" | "URGENT">;
  maxOpenTickets?: number;
  supportPhone?: string;
  supportWhatsapp?: string;
  stuckAfterMinutes?: {
    searching?: number;
    assigned?: number;
    atStop?: number;
    inTransit?: number;
  };
}

export async function getErpConfig(): Promise<ErpConfig> {
  const s = await db.collection(COL.erpConfig).doc(ERP_CONFIG_DOC).get();
  return (s.data() as ErpConfig | undefined) ?? {};
}

export interface FareSnapshot {
  cityId: string;
  isMetro: boolean;
  rateKey: string;
  distanceKm: number;
  baseDistanceKm: number;
  baseChargePaise: number;
  extraKm: number;
  extraKmChargePaise: number;
  farePaise: number;
  platformFeePaise: number;
  gstPercent: number;
  gstPaise: number;
  totalPaise: number;
  commissionPercent: number;
  waitFreeMinutes: number;
  waitPerMinutePaise: number;
  cancelFeePaise: number;
  pricingVersion: number;
  createdAtMs: number;
  helperChargePaise?: number;
  scheduleFeePaise?: number;
  outstationDays?: number;
  surge?: {
    multiplierPct: number;
    reason: "NIGHT" | "PEAK" | "DEMAND";
    label: string;
    surgePaise: number;
  };
}

export interface Stop {
  type: "PICKUP" | "VENDOR" | "EXTRA" | "DROP" | "RETURN";
  name: string;
  address: string;
  lat: number;
  lng: number;
  vendorId?: string;
  vendorOrderRef?: string;
  skipped?: boolean;
  handoverCode?: string;
  status: "PENDING" | "ARRIVED" | "DONE";
  arrivedAtMs?: number;
  doneAtMs?: number;
  pinVerified?: boolean;
  proof?: {
    photoUrls?: string[];
    signatureUrl?: string;
    packageCount?: number;
    damageNotes?: string;
    goodsChecked?: boolean;
    helpersDone?: boolean;
  };
}

export interface PaymentStage {
  amountPaise: number;
  method: PaymentMethod;
  status: "PENDING" | "COLLECTED" | "PAID";
  collectedAtMs?: number;
}

export interface OrderPayment {
  method: PaymentMethod;
  cashfreeOrderId?: string;
  stages: Record<string, PaymentStage>;
}

export type OrderStatus =
  | "SCHEDULED"
  | "SEARCHING_CAPTAIN"
  | "ASSIGNED"
  | "AT_STOP"
  | "IN_TRANSIT"
  | "AWAITING_PAYMENT"
  | "RETURNING_TO_STORE"
  | "RETURNED_TO_STORE"
  | "VEHICLE_RESERVED"
  | "RENTAL_ACTIVE"
  | "RENTAL_RETURNED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_CAPTAIN_FOUND";

export const TERMINAL_STATUSES: OrderStatus[] = [
  "COMPLETED",
  "CANCELLED",
  "RETURNED_TO_STORE",
  "NO_CAPTAIN_FOUND",
];

export interface OrderExtras {
  waitingMinutes: number;
  waitingPaise: number;
  tollPaise: number;
  parkingPaise: number;
  receiptUrl?: string;
  extensionPaise?: number;
}

export interface OrderDoc {
  id: string;
  service: Service;
  category?: CartCategory;
  vehicleClass: VehicleClass;
  truckType?: TruckType;
  customerId: string;
  customerName: string;
  cityId: string;
  districtId: string;
  stateId: string;
  isMetro: boolean;
  status: OrderStatus;
  captainId: string | null;
  stops: Stop[];
  currentStopIndex: number;
  fareSnapshot: FareSnapshot;
  itemsTotalPaise: number;
  payment: OrderPayment;
  extras?: OrderExtras;
  assignment?: {
    vehicleId?: string;
    vehicleReg?: string;
    driverName?: string;
    crewCount?: number;
  };
  rental?: {
    mode: "WITH_DRIVER" | "SELF_DRIVE";
    packageId: string;
    package: Omit<RentalPackage, "pricePaise">;
    dueBackMs?: number;
    extendedHours?: number;
    handover?: Record<string, unknown>;
  };
  deposit?: {
    amountPaise: number;
    status: "PENDING" | "HELD" | "REFUND_PENDING_ERP";
    refundPaise?: number;
    method?: PaymentMethod;
    collectedAtMs?: number;
  };
  packers?: {
    scope: "LOCAL" | "INTERCITY";
    goods: Array<{ name: string; qty: number }>;
    estimatedWeightKg?: number;
    [k: string]: unknown;
  };
  parcel?: {
    weightKg?: number;
    packageCount?: number;
    declaredValuePaise?: number;
    insured?: boolean;
  };
  declinedBy?: string[];
  dispatchRound: number;
  confirmationCallAtMs?: number;
  callAttempts?: number;
  pickedUpAtMs?: number;
  cancel?: {
    by: string;
    reason: string;
    feePaise: number;
    chargedTo: string;
    atMs: number;
  };
  settlement?: {
    done: boolean;
    creditPaise: number;
    duePaise: number;
    commissionPaise: number;
    earnedPaise?: number;
    platformFeePaise: number;
    gstPaise: number;
    atMs: number;
  };
  createdAtMs: number;
  tripType?: "LOCAL" | "OUTSTATION";
  schedule?: {
    pickupAtMs: number;
    dispatchAtMs: number;
  };
  outstation?: {
    roundTrip: boolean;
    returnAtMs?: number;
    days: number;
    destinationName: string;
  };
  helpers?: {
    count: number;
    loading: boolean;
    unloading: boolean;
    chargePaise: number;
  };
  batchId?: string;
  batchOpen?: boolean;
  sos?: {
    active: boolean;
    alertId: string;
    atMs: number;
  };
  isStuck?: boolean;
  stuck?: {
    reason: string;
    sinceMs: number;
  };
  updatedAtMs?: number;
}

export function haversineKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const R = 6371;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}