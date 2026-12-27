// // // // src/types/orders.ts
// // // export type ServiceType =
// // //   | "jufood"
// // //   | "jupharmacy"
// // //   | "juride"
// // //   | "juparcel"
// // //   | "julogistics";

// // // export type OrderStatus =
// // //   | "CREATED"
// // //   | "PAYMENT_PENDING"
// // //   | "PAID"
// // //   | "READY_FOR_DISPATCH"
// // //   | "OFFERED"
// // //   | "ASSIGNED"
// // //   | "PICKED_UP"
// // //   | "OUT_FOR_DELIVERY"
// // //   | "DELIVERED"
// // //   | "CANCELLED"
// // //   | "FAILED";

// // // export interface MoneyPaise {
// // //   amountPaise: number;
// // //   currency: "INR";
// // // }

// // // export interface GeoPoint {
// // //   latitude: number;
// // //   longitude: number;
// // //   address?: string;
// // //   placeId?: string;
// // // }

// // // export interface OrderItem {
// // //   itemId: string;
// // //   name: string;
// // //   quantity: number;
// // //   unitPricePaise: number;
// // //   totalPaise: number;
// // //   vendorId: string;
// // // }

// // // export interface FinancialSnapshot {
// // //   itemsTotalPaise: number;
// // //   deliveryChargePaise: number;
// // //   platformCommissionPaise: number;
// // //   captainEarningsPaise: number;
// // //   taxesPaise: number;
// // //   discountPaise: number;
// // //   grandTotalPaise: number;
// // //   currency: "INR";
// // //   snapshotAt: FirebaseFirestore.Timestamp;
// // // }

// // // export interface OrderDoc {
// // //   orderId: string;
// // //   correlationId: string;
// // //   service: ServiceType;
// // //   userId: string;
// // //   vendorIds: string[];
// // //   items: OrderItem[];
// // //   pickup: GeoPoint;
// // //   drops: GeoPoint[];               // multi-stop for JuCart / Parcel
// // //   status: OrderStatus;
// // //   statusHistory: Array<{
// // //     status: OrderStatus;
// // //     at: FirebaseFirestore.Timestamp;
// // //     by: string;                    // uid or "system"
// // //   }>;
// // //   financial: FinancialSnapshot;
// // //   payment: {
// // //     provider: "cashfree";
// // //     orderId: string;               // Cashfree order id
// // //     paymentId?: string;
// // //     status: "PENDING" | "SUCCESS" | "FAILED";
// // //     paidAt?: FirebaseFirestore.Timestamp;
// // //   };
// // //   assignment?: {
// // //     captainId: string;
// // //     assignedAt: FirebaseFirestore.Timestamp;
// // //     acceptedAt?: FirebaseFirestore.Timestamp;
// // //   };
// // //   dispatch?: {
// // //     offeredTo: string[];           // captainIds tried
// // //     currentOfferId?: string;
// // //     attemptCount: number;
// // //   };
// // //   createdAt: FirebaseFirestore.Timestamp;
// // //   updatedAt: FirebaseFirestore.Timestamp;
// // // }

// // // // captains/{captainId}
// // // export interface CaptainDoc {
// // //   captainId: string;
// // //   displayName: string;
// // //   phone: string;
// // //   vehicleType: "bike" | "auto" | "car" | "truck";
// // //   onlineStatus: "ONLINE" | "OFFLINE";
// // //   availabilityStatus: "AVAILABLE" | "BUSY" | "BLOCKED";
// // //   location: GeoPoint;
// // //   walletDuePaise: number;          // outstanding
// // //   fcmTokens: string[];
// // //   kycStatus: "PENDING" | "VERIFIED" | "REJECTED";
// // //   createdAt: FirebaseFirestore.Timestamp;
// // //   updatedAt: FirebaseFirestore.Timestamp;
// // // }

// // // // dispatch_requests/{requestId}
// // // export interface DispatchRequestDoc {
// // //   requestId: string;
// // //   orderId: string;
// // //   captainId: string;
// // //   service: ServiceType;
// // //   status: "PENDING" | "ACCEPTED" | "REJECTED" | "EXPIRED";
// // //   offeredAt: FirebaseFirestore.Timestamp;
// // //   expiresAt: FirebaseFirestore.Timestamp;
// // //   earningsEstimatePaise: number;
// // //   distanceMeters: number;
// // // }

// // // // notifications/{notificationId}
// // // export interface NotificationDoc {
// // //   notificationId: string;
// // //   targetUid: string;               // captain or user
// // //   service: ServiceType;
// // //   type: "ORDER_OFFER" | "ORDER_ASSIGNED" | "STATUS_UPDATE" | "WALLET_ALERT";
// // //   title: string;
// // //   body: string;
// // //   data: Record<string, string>;
// // //   read: boolean;
// // //   createdAt: FirebaseFirestore.Timestamp;
// // // }


// // import type { Timestamp } from "firebase/firestore";

// // export type ServiceType =
// //   | "jufood"
// //   | "jupharmacy"
// //   | "juride"
// //   | "juparcel"
// //   | "julogistics";

// // export type OrderStatus =
// //   | "CREATED"
// //   | "PAYMENT_PENDING"
// //   | "PAID"
// //   | "READY_FOR_DISPATCH"
// //   | "OFFERED"
// //   | "ASSIGNED"
// //   | "PICKED_UP"
// //   | "OUT_FOR_DELIVERY"
// //   | "DELIVERED"
// //   | "CANCELLED"
// //   | "FAILED";

// // export interface MoneyPaise {
// //   amountPaise: number;
// //   currency: "INR";
// // }

// // export interface GeoPoint {
// //   latitude: number;
// //   longitude: number;
// //   address?: string;
// //   placeId?: string;
// // }

// // export interface OrderItem {
// //   itemId: string;
// //   name: string;
// //   quantity: number;
// //   unitPricePaise: number;
// //   totalPaise: number;
// //   vendorId: string;
// // }

// // export interface FinancialSnapshot {
// //   itemsTotalPaise: number;
// //   deliveryChargePaise: number;
// //   platformCommissionPaise: number;
// //   captainEarningsPaise: number;
// //   taxesPaise: number;
// //   discountPaise: number;
// //   grandTotalPaise: number;
// //   currency: "INR";
// //   snapshotAt: Timestamp;
// // }

// // export interface OrderDoc {
// //   orderId: string;
// //   correlationId: string;
// //   service: ServiceType;
// //   userId: string;
// //   vendorIds: string[];
// //   items: OrderItem[];
// //   pickup: GeoPoint;
// //   drops: GeoPoint[];
// //   status: OrderStatus;

// //   statusHistory: Array<{
// //     status: OrderStatus;
// //     at: Timestamp;
// //     by: string;
// //   }>;

// //   financial: FinancialSnapshot;

// //   payment: {
// //     provider: "cashfree";
// //     orderId: string;
// //     paymentId?: string;
// //     status: "PENDING" | "SUCCESS" | "FAILED";
// //     paidAt?: Timestamp;
// //   };

// //   assignment?: {
// //     captainId: string;
// //     assignedAt: Timestamp;
// //     acceptedAt?: Timestamp;
// //   };

// //   dispatch?: {
// //     offeredTo: string[];
// //     currentOfferId?: string;
// //     attemptCount: number;
// //   };

// //   createdAt: Timestamp;
// //   updatedAt: Timestamp;
// // }

// // // captains/{captainId}
// // export interface CaptainDoc {
// //   captainId: string;
// //   displayName: string;
// //   phone: string;
// //   vehicleType: "bike" | "auto" | "car" | "truck";
// //   onlineStatus: "ONLINE" | "OFFLINE";
// //   availabilityStatus: "AVAILABLE" | "BUSY" | "BLOCKED";
// //   location: GeoPoint;
// //   walletDuePaise: number;
// //   fcmTokens: string[];
// //   kycStatus: "PENDING" | "VERIFIED" | "REJECTED";
// //   createdAt: Timestamp;
// //   updatedAt: Timestamp;
// // }

// // // dispatch_requests/{requestId}
// // export interface DispatchRequestDoc {
// //   requestId: string;
// //   orderId: string;
// //   captainId: string;
// //   service: ServiceType;
// //   status: "PENDING" | "ACCEPTED" | "REJECTED" | "EXPIRED";
// //   offeredAt: Timestamp;
// //   expiresAt: Timestamp;
// //   earningsEstimatePaise: number;
// //   distanceMeters: number;
// // }

// // // notifications/{notificationId}
// // export interface NotificationDoc {
// //   notificationId: string;
// //   targetUid: string;
// //   service: ServiceType;
// //   type:
// //     | "ORDER_OFFER"
// //     | "ORDER_ASSIGNED"
// //     | "STATUS_UPDATE"
// //     | "WALLET_ALERT";
// //   title: string;
// //   body: string;
// //   data: Record<string, string>;
// //   read: boolean;
// //   createdAt: Timestamp;
// // }

// /**
//  * JUONE / JURIDE – Unified Order Contracts (Captain side)
//  * MSD_VERSION: 1.1.0
//  * Supports: JURIDE | JULOGISTICS | JURENTALS | JUPACKERS | JUFOOD
//  */

// export const SERVICE_TYPES = [
//   "JURIDE",
//   "JULOGISTICS",
//   "JURENTALS",
//   "JUPACKERS",
//   "JUFOOD",
// ] as const;
// export type ServiceType = (typeof SERVICE_TYPES)[number];

// export const ORDER_STATUSES = [
//   "DRAFT",
//   "REQUESTED",
//   "SEARCHING_CAPTAIN",
//   "OFFERED",
//   "ASSIGNED",
//   "ARRIVED_PICKUP",
//   "PIN_VERIFIED",
//   "IN_PROGRESS",          // ride / transit / active rental
//   "ARRIVED_DROP",
//   "DELIVERED",            // logistics / food
//   "COMPLETED",
//   "PAYMENT_PENDING",
//   "PAID",
//   "CANCELLED",
//   "FAILED",
//   "EXPIRED",
// ] as const;
// export type OrderStatus = (typeof ORDER_STATUSES)[number];

// export interface GeoLocation {
//   latitude: number;
//   longitude: number;
//   address?: string;
//   placeId?: string;
//   pincode?: string;
//   city?: string;
//   district?: string;
//   state?: string;
// }

// export interface MoneyPaise {
//   amountPaise: number;
//   currency: "INR";
// }

// /** Service-specific payloads (only the fields needed on Captain surface) */
// export interface RideDetails {
//   vehicleCategory: "BIKE" | "AUTO" | "CAR" | "LUXURY_CAR";
//   estimatedDistanceKm?: number;
//   estimatedDurationMin?: number;
//   waitingChargePaise?: number;
// }

// export interface LogisticsDetails {
//   totalWeightKg: number;
//   packageCount: number;
//   dimensions?: string;
//   handlingFlags?: string[];          // FRAGILE, GLASS, etc.
//   pickupProofRequired: boolean;
//   deliveryOtpRequired: boolean;
//   documents?: string[];              // invoice, e-way bill refs
// }

// export interface RentalDetails {
//   mode: "WITH_DRIVER" | "SELF_DRIVE";
//   packageId: string;
//   includedMinutes: number;
//   includedKm: number;
//   extraTimeRatePaise: number;
//   extraKmRatePaise: number;
//   fuelPolicy: "INCLUDED" | "NOT_INCLUDED";
//   securityDepositPaise?: number;
// }

// export interface PackersDetails {
//   propertyType: string;
//   itemCount: number;
//   services: string[];                // packing, loading…
//   capacityTon?: number;
//   advancePaid: boolean;
//   balanceDuePaise: number;
// }

// export interface OrderFinancialSnapshot {
//   baseFarePaise: number;
//   distanceFarePaise: number;
//   timeFarePaise: number;
//   waitingChargePaise: number;
//   tollPaise: number;
//   platformFeePaise: number;
//   gstPaise: number;
//   totalPaise: number;
//   captainEarningPaise: number;
//   commissionPaise: number;
//   calculationVersion: string;
//   snapshotAt: unknown;
// }

// export interface OrderDoc {
//   orderId: string;
//   serviceType: ServiceType;
//   userId: string;
//   status: OrderStatus;
//   pickup: GeoLocation;
//   drop?: GeoLocation;                // optional for some rentals
//   captainId?: string;
//   vehicleType?: string;
//   pin?: string;                      // permanent 4-digit – never logged client-side
//   financial: OrderFinancialSnapshot;
//   paymentMethod?: "CASH" | "CASHFREE" | "ONLINE";
//   paymentStatus?: "PENDING" | "SUCCESS" | "FAILED" | "CASH_CONFIRMED";
//   // service payloads
//   ride?: RideDetails;
//   logistics?: LogisticsDetails;
//   rental?: RentalDetails;
//   packers?: PackersDetails;
//   // operational
//   assignedAt?: unknown;
//   arrivedPickupAt?: unknown;
//   startedAt?: unknown;
//   completedAt?: unknown;
//   createdAt: unknown;
//   updatedAt: unknown;
//   districtId?: string;
//   // proof
//   pickupProofUrls?: string[];
//   deliveryProofUrls?: string[];
//   packageCountConfirmed?: number;
// }

// export function isServiceType(v: unknown): v is ServiceType {
//   return typeof v === "string" && (SERVICE_TYPES as readonly string[]).includes(v);
// }


/**
 * JUONE / JURIDE – Unified Order Contracts (Captain side)
 * MSD_VERSION: 1.2.0
 * Supports: JURIDE | JULOGISTICS | JURENTALS | JUPACKERS | JUFOOD
 */

export const SERVICE_TYPES = [
  "JURIDE",
  "JULOGISTICS",
  "JURENTALS",
  "JUPACKERS",
  "JUFOOD",
] as const;
export type ServiceType = (typeof SERVICE_TYPES)[number];

export const ORDER_STATUSES = [
  "DRAFT",
  "REQUESTED",
  "SEARCHING_CAPTAIN",
  "OFFERED",
  "ASSIGNED",
  "ARRIVED_PICKUP",
  "PIN_VERIFIED",
  "IN_PROGRESS",
  "ARRIVED_DROP",
  // Packers multi-step
  "PACKING",
  "LOADING",
  "TRANSPORT",
  "UNLOADING",
  "REASSEMBLY",
  // Rentals
  "RETURN_INSPECTION",
  // Terminal
  "DELIVERED",
  "COMPLETED",
  "PAYMENT_PENDING",
  "PAID",
  "CANCELLED",
  "FAILED",
  "EXPIRED",
] as const;
export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface GeoLocation {
  latitude: number;
  longitude: number;
  address?: string;
  placeId?: string;
  pincode?: string;
  city?: string;
  district?: string;
  state?: string;
}

export interface MoneyPaise {
  amountPaise: number;
  currency: "INR";
}

/** Service-specific payloads (Captain surface) */
export interface RideDetails {
  vehicleCategory: "BIKE" | "AUTO" | "CAR" | "LUXURY_CAR";
  estimatedDistanceKm?: number;
  estimatedDurationMin?: number;
  waitingChargePaise?: number;
}

export interface LogisticsDetails {
  totalWeightKg: number;
  packageCount: number;
  dimensions?: string;
  handlingFlags?: string[];
  pickupProofRequired: boolean;
  deliveryOtpRequired: boolean;
  documents?: string[];
}

export interface RentalDetails {
  mode: "WITH_DRIVER" | "SELF_DRIVE";
  packageId: string;
  includedMinutes: number;
  includedKm: number;
  extraTimeRatePaise: number;
  extraKmRatePaise: number;
  extraMinutes?: number;
  extensionRatePaisePerHour?: number;
  fuelPolicy: "INCLUDED" | "NOT_INCLUDED";
  securityDepositPaise?: number;
  extensions?: Array<{
    hours: number;
    chargePaise: number;
    at: unknown;
    by: string;
  }>;
}

export interface PackersDetails {
  propertyType: string;
  itemCount: number;
  services: string[];
  capacityTon?: number;
  advancePaid: boolean;
  balanceDuePaise: number;
  currentStep?: string;
}

export interface ReturnInspection {
  odometer: number;
  fuelLevel?: string;
  damageNotes?: string;
  completedAt?: unknown;
  completedBy?: string;
}

export interface OrderFinancialSnapshot {
  baseFarePaise: number;
  distanceFarePaise: number;
  timeFarePaise: number;
  waitingChargePaise: number;
  tollPaise: number;
  platformFeePaise: number;
  gstPaise: number;
  totalPaise: number;
  captainEarningPaise: number;
  commissionPaise: number;
  extraChargesPaise?: number;
  calculationVersion: string;
  snapshotAt: unknown;
}

export interface OrderDoc {
  orderId: string;
  serviceType: ServiceType;
  userId: string;
  status: OrderStatus;
  pickup: GeoLocation;
  drop?: GeoLocation;
  captainId?: string;
  vehicleType?: string;
  pin?: string;
  pickupPin?: string;
  deliveryOtp?: string;
  financial: OrderFinancialSnapshot;
  paymentMethod?: "CASH" | "CASHFREE" | "ONLINE";
  paymentStatus?:
    | "PENDING"
    | "SUCCESS"
    | "FAILED"
    | "CASH_CONFIRMED"
    | "PAID";
  // service payloads
  ride?: RideDetails;
  logistics?: LogisticsDetails;
  rental?: RentalDetails;
  packers?: PackersDetails;
  // operational timestamps
  assignedAt?: unknown;
  arrivedPickupAt?: unknown;
  pinVerifiedAt?: unknown;
  startedAt?: unknown;
  arrivedDropAt?: unknown;
  completedAt?: unknown;
  cashConfirmedAt?: unknown;
  cashConfirmedBy?: string;
  createdAt: unknown;
  updatedAt: unknown;
  districtId?: string;
  // proof
  pickupProofUrls?: string[];
  deliveryProofUrls?: string[];
  signatureUrl?: string;
  packageCountConfirmed?: number;
  // packers / rentals extras
  packersCurrentStep?: string;
  returnInspection?: ReturnInspection;
  returnInspectionStartedAt?: unknown;
}

export function isServiceType(v: unknown): v is ServiceType {
  return (
    typeof v === "string" &&
    (SERVICE_TYPES as readonly string[]).includes(v)
  );
}

export function isOrderStatus(v: unknown): v is OrderStatus {
  return (
    typeof v === "string" &&
    (ORDER_STATUSES as readonly string[]).includes(v)
  );
}