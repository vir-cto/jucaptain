// src/services/firebase/firestore.ts
"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type DocumentData,
  type DocumentSnapshot,
  type QueryConstraint,
  type QueryDocumentSnapshot,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";

import { db } from "@/lib/firebase";
import {
  toBackendService,
  toBackendVehicle,
  buildAllowedServices,
} from "@/lib/service-vehicle-map";

/* -------------------------------------------------------------------------- */
/* VERSION                                                                    */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* COLLECTIONS                                                                */
/* -------------------------------------------------------------------------- */

export const FIRESTORE_COLLECTIONS = {
  users: "users",
  userProfiles: "user_profiles",

  vendors: "vendors",
  vendorDocuments: "vendor_documents",
  vendorModules: "vendor_modules",
  vendorCatalogs: "vendor_catalogs",
  vendorInventory: "vendor_inventory",

  captains: "captains",
  captainServices: "captain_services",
  captainVehicles: "captain_vehicles",
  captainDocuments: "captain_documents",
  captainKycCases: "captain_kyc_cases",
  captainLocations: "captain_locations",

  hierarchyNodes: "hierarchy_nodes",
  states: "states",
  districts: "districts",
  pincodes: "pincodes",

  moduleConfigs: "module_configs",
  commissionRules: "commission_rules",
  pricingRules: "pricing_rules",

  orders: "orders",
  orderItems: "order_items",
  orderAssignments: "order_assignments",
  bookings: "bookings",

  rides: "rides",
  rideRequests: "ride_requests",

  deliveries: "deliveries",
  deliveryStops: "delivery_stops",

  settlements: "settlements",
  ledgerEntries: "ledger_entries",

  payments: "payments",
  cashfreeEvents: "cashfree_events",
  refunds: "refunds",

  notifications: "notifications",
  supportTickets: "support_tickets",

  ads: "ads",
  mapAssets: "map_assets",
  auditLogs: "audit_logs",

  featureFlags: "feature_flags",
  appConfigs: "app_configs",

  reviews: "reviews",
  settlementPayouts: "settlement_payouts",
  technicalShareRecords: "technical_share_records",
} as const;

export type FirestoreCollectionName =
  (typeof FIRESTORE_COLLECTIONS)[keyof typeof FIRESTORE_COLLECTIONS];

/* -------------------------------------------------------------------------- */
/* STATUS TYPES                                                               */
/* -------------------------------------------------------------------------- */

export type AccountStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "BLOCKED"
  | "SUSPENDED";

export type VerificationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PENDING"
  | "ACTIVE"
  | "REJECTED";

export type CaptainOnlineStatus = "ONLINE" | "OFFLINE";

export type CaptainAvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "BLOCKED";

export type RideStatus =
  | "REQUESTED"
  | "SEARCHING_CAPTAIN"
  | "ASSIGNED"
  | "ACCEPTED"
  | "ARRIVING"
  | "ARRIVED"
  | "STARTED"
  | "COMPLETED"
  | "CANCELLED";

export type PaymentStatus =
  | "CREATED"
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED"
  | "PARTIALLY_REFUNDED"
  | "CANCELLED"
  | "CASH_CONFIRMED";

export type SettlementStatus =
  | "PENDING"
  | "CALCULATED"
  | "APPROVED"
  | "PROCESSING"
  | "PAID"
  | "FAILED"
  | "HELD";

export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "WAITING"
  | "RESOLVED"
  | "CLOSED";

/* -------------------------------------------------------------------------- */
/* INTERFACES                                                                 */
/* -------------------------------------------------------------------------- */

export interface CaptainDocument {
  captainId: string;
  documentType: string;
  documentNumber?: string;
  verificationStatus: VerificationStatus;
  storagePath: string;
  downloadUrl?: string;
  fileUrl?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CaptainService {
  captainId: string;
  serviceId: string;
  serviceType?: string;
  serviceArea?: string;
  experience?: string;
  approvalStatus: VerificationStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CaptainVehicle {
  vehicleId: string;
  captainId: string;
  vehicleType: string;
  registrationNumber?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  vehicleColor?: string;
  capacity?: number;
  vehicleStatus?: string;
  verificationStatus: VerificationStatus;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CaptainRecord {
  captainId: string;
  uid: string;
  name?: string;
  fullName?: string;
  username?: string;
  phone?: string;
  mobile?: string;
  email?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  serviceType?: string;
  serviceArea?: string;
  experience?: string;
  serviceCity?: string;
  serviceDistrict?: string;

  allowedServices?: string[];
  primaryService?: string;
  selectedServices?: string[];
  allowedVehicles?: string[];

  vehicleType?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  vehicleYear?: string;
  vehicleColor?: string;

  drivingLicenseNumber?: string;
  licenseNumber?: string;
  aadhaarNumber?: string;
  panNumber?: string;

  verificationStatus: VerificationStatus;
  onlineStatus: CaptainOnlineStatus;
  availabilityStatus: CaptainAvailabilityStatus;

  stateId: string;
  districtId: string;
  pincodeId?: string;

  captainWalletBalancePaise: number;
  captainOutstandingDuePaise: number;

  accountBlockStatus?: string;
  currentOrderId?: string;
  createdFrom?: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface CaptainLocation {
  captainId: string;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  heading?: number;
  speedKmh?: number;
  onlineStatus: CaptainOnlineStatus;
  availabilityStatus: CaptainAvailabilityStatus;
  updatedAt?: Timestamp;
}

export interface RideRecord {
  rideId: string;
  userId: string;
  captainId?: string;
  serviceId: string;
  status: RideStatus;
  pickup: unknown;
  drop: unknown;
  financialSnapshot?: unknown;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface RideRequestRecord {
  requestId: string;
  rideId: string;
  captainId: string;
  status: string;
  distanceKm?: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface OrderAssignmentRecord {
  assignmentId: string;
  orderId: string;
  captainId: string;
  status: string;
  assignedAt?: Timestamp;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface DeliveryRecord {
  deliveryId: string;
  orderId?: string;
  bookingId?: string;
  captainId?: string;
  status: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface NotificationRecord {
  notificationId: string;
  captainId?: string;
  userId?: string;
  type: string;
  title: string;
  body: string;
  correlationId?: string;
  read?: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface FirestoreRecord {
  [key: string]: unknown;
}

export interface FirestoreWriteOptions {
  merge?: boolean;
}

/* -------------------------------------------------------------------------- */
/* REGISTRATION INPUT                                                         */
/* -------------------------------------------------------------------------- */

export interface CreateCaptainRegistrationInput {
  uid: string;
  name: string;
  username?: string;
  phone: string;
  email: string;

  dateOfBirth?: string;
  gender?: string;

  address?: string;
  city?: string;
  state?: string;
  pincode?: string;

  serviceType: string;
  serviceArea?: string;
  experience?: string;
  serviceCity?: string;
  serviceDistrict?: string;
  selectedServices?: Array<
    "JURIDE" | "JU_RENTALS" | "JU_PACKERS_MOVERS" | "JU_LOGISTICS" | "JURENTALS" | "JUPACKERS" | "JULOGISTICS"
  >;
  rideCapabilities?: string[];
  rentalFuelPolicy?: string;
  packersCapabilities?: string[];
  logisticsShipmentRange?: string;

  providerType?: string;
  rentalMode?: string;
  movementScope?: string;
  businessName?: string;
  businessRegistrationNumber?: string;
  pickupDistrict?: string;
  destinationDistrict?: string;
  vehicleCapacity?: string;
  operatingExperience?: string;

  vehicleType: string;
  vehicleNumber: string;
  vehicleModel?: string;
  vehicleYear?: string;
  vehicleColor?: string;
  frontPhotoUrl?: string;
  rearPhotoUrl?: string;
  sidePhotoUrl?: string;
  insuranceDocUrl?: string;
  insurancePolicyNumber?: string;
  insuranceProvider?: string;
  insuranceExpiryDate?: string;
  referralCode?: string;

  aadhaarNumber?: string;
  drivingLicenseNumber?: string;
  panNumber?: string;

  documents?: {
    selfie?: boolean;
    govtId?: boolean;
    drivingLicence?: boolean;
    rcBook?: boolean;
    passbook?: boolean;
    pan?: boolean;
    aadhaarUrl?: string;
    drivingLicenseUrl?: string;
    panUrl?: string;
    rcBookUrl?: string;
    captainPhotoUrl?: string;
    insuranceDocUrl?: string;
  };
}

/* -------------------------------------------------------------------------- */
/* GENERIC FIRESTORE HELPERS                                                  */
/* -------------------------------------------------------------------------- */

export function getCollection(collectionName: FirestoreCollectionName) {
  return collection(db, collectionName);
}

export function getDocumentReference(
  collectionName: FirestoreCollectionName,
  documentId: string,
) {
  if (!documentId.trim()) {
    throw new Error("Firestore document ID is required.");
  }
  return doc(db, collectionName, documentId);
}

export async function getFirestoreDocument<T extends DocumentData>(
  collectionName: FirestoreCollectionName,
  documentId: string,
): Promise<T | null> {
  const snapshot = await getDoc(
    getDocumentReference(collectionName, documentId),
  );
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as unknown as T;
}

export async function getFirestoreDocumentSnapshot(
  collectionName: FirestoreCollectionName,
  documentId: string,
): Promise<DocumentSnapshot<DocumentData>> {
  return getDoc(getDocumentReference(collectionName, documentId));
}

export async function setFirestoreDocument<T extends DocumentData>(
  collectionName: FirestoreCollectionName,
  documentId: string,
  data: T,
  options: FirestoreWriteOptions = {},
): Promise<void> {
  await setDoc(
    getDocumentReference(collectionName, documentId),
    { ...data, updatedAt: serverTimestamp() },
    options,
  );
}

export async function createFirestoreDocument<T extends DocumentData>(
  collectionName: FirestoreCollectionName,
  documentId: string,
  data: T,
): Promise<void> {
  await setDoc(getDocumentReference(collectionName, documentId), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updateFirestoreDocument<T extends DocumentData>(
  collectionName: FirestoreCollectionName,
  documentId: string,
  data: Partial<T>,
): Promise<void> {
  await updateDoc(getDocumentReference(collectionName, documentId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
}

export async function deleteFirestoreDocument(
  collectionName: FirestoreCollectionName,
  documentId: string,
): Promise<void> {
  await deleteDoc(getDocumentReference(collectionName, documentId));
}

export async function queryFirestoreCollection<T extends DocumentData>(
  collectionName: FirestoreCollectionName,
  constraints: QueryConstraint[] = [],
): Promise<T[]> {
  const firestoreQuery = query(getCollection(collectionName), ...constraints);
  const snapshot = await getDocs(firestoreQuery);
  return snapshot.docs.map(
    (item: QueryDocumentSnapshot<DocumentData>) =>
      ({ id: item.id, ...item.data() }) as unknown as T,
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN LOOKUPS                                                            */
/* -------------------------------------------------------------------------- */

export async function getCaptain(
  captainId: string,
): Promise<CaptainRecord | null> {
  return getFirestoreDocument<CaptainRecord>(
    FIRESTORE_COLLECTIONS.captains,
    captainId,
  );
}

export async function getCaptainByUid(
  uid: string,
): Promise<CaptainRecord | null> {
  const results = await queryFirestoreCollection<CaptainRecord>(
    FIRESTORE_COLLECTIONS.captains,
    [where("uid", "==", uid), limit(1)],
  );
  return results[0] ?? null;
}

export async function getCaptainServices(
  captainId: string,
): Promise<CaptainService[]> {
  return queryFirestoreCollection<CaptainService>(
    FIRESTORE_COLLECTIONS.captainServices,
    [where("captainId", "==", captainId)],
  );
}

export async function getCaptainVehicles(
  captainId: string,
): Promise<CaptainVehicle[]> {
  return queryFirestoreCollection<CaptainVehicle>(
    FIRESTORE_COLLECTIONS.captainVehicles,
    [where("captainId", "==", captainId)],
  );
}

export async function getCaptainLocation(
  captainId: string,
): Promise<CaptainLocation | null> {
  return getFirestoreDocument<CaptainLocation>(
    FIRESTORE_COLLECTIONS.captainLocations,
    captainId,
  );
}

/* -------------------------------------------------------------------------- */
/* REALTIME SUBSCRIPTIONS                                                     */
/* -------------------------------------------------------------------------- */

export function subscribeToCaptainLocation(
  captainId: string,
  callback: (location: CaptainLocation | null) => void,
): Unsubscribe {
  return onSnapshot(
    getDocumentReference(FIRESTORE_COLLECTIONS.captainLocations, captainId),
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }
      callback({
        id: snapshot.id,
        ...snapshot.data(),
      } as unknown as CaptainLocation);
    },
    (error) => console.error("Captain location listener error:", error),
  );
}

export function subscribeToCaptain(
  captainId: string,
  callback: (captain: CaptainRecord | null) => void,
): Unsubscribe {
  return onSnapshot(
    getDocumentReference(FIRESTORE_COLLECTIONS.captains, captainId),
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }
      callback({
        id: snapshot.id,
        ...snapshot.data(),
      } as unknown as CaptainRecord);
    },
    (error) => console.error("Captain listener error:", error),
  );
}

export function subscribeToRide(
  rideId: string,
  callback: (ride: RideRecord | null) => void,
): Unsubscribe {
  return onSnapshot(
    getDocumentReference(FIRESTORE_COLLECTIONS.rides, rideId),
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(null);
        return;
      }
      callback({
        id: snapshot.id,
        ...snapshot.data(),
      } as unknown as RideRecord);
    },
    (error) => console.error("Ride listener error:", error),
  );
}

export async function getCaptainRideRequests(
  captainId: string,
): Promise<RideRequestRecord[]> {
  return queryFirestoreCollection<RideRequestRecord>(
    FIRESTORE_COLLECTIONS.rideRequests,
    [where("captainId", "==", captainId)],
  );
}

export function subscribeToCaptainRideRequests(
  captainId: string,
  callback: (requests: RideRequestRecord[]) => void,
): Unsubscribe {
  return onSnapshot(
    query(
      getCollection(FIRESTORE_COLLECTIONS.rideRequests),
      where("captainId", "==", captainId),
    ),
    (snapshot) => {
      callback(
        snapshot.docs.map(
          (item) =>
            ({ id: item.id, ...item.data() }) as unknown as RideRequestRecord,
        ),
      );
    },
    (error) => console.error("Captain ride request listener error:", error),
  );
}

export async function getCaptainOrderAssignments(
  captainId: string,
): Promise<OrderAssignmentRecord[]> {
  return queryFirestoreCollection<OrderAssignmentRecord>(
    FIRESTORE_COLLECTIONS.orderAssignments,
    [where("captainId", "==", captainId)],
  );
}

export function subscribeToCaptainOrderAssignments(
  captainId: string,
  callback: (assignments: OrderAssignmentRecord[]) => void,
): Unsubscribe {
  return onSnapshot(
    query(
      getCollection(FIRESTORE_COLLECTIONS.orderAssignments),
      where("captainId", "==", captainId),
    ),
    (snapshot) => {
      callback(
        snapshot.docs.map(
          (item) =>
            ({
              id: item.id,
              ...item.data(),
            }) as unknown as OrderAssignmentRecord,
        ),
      );
    },
    (error) =>
      console.error("Captain order assignment listener error:", error),
  );
}

/* -------------------------------------------------------------------------- */
/* NOTIFICATIONS                                                              */
/* -------------------------------------------------------------------------- */

export async function getCaptainNotifications(
  captainId: string,
): Promise<NotificationRecord[]> {
  return queryFirestoreCollection<NotificationRecord>(
    FIRESTORE_COLLECTIONS.notifications,
    [
      where("captainId", "==", captainId),
      orderBy("createdAt", "desc"),
      limit(100),
    ],
  );
}

export function subscribeToCaptainNotifications(
  captainId: string,
  callback: (notifications: NotificationRecord[]) => void,
): Unsubscribe {
  return onSnapshot(
    query(
      getCollection(FIRESTORE_COLLECTIONS.notifications),
      where("captainId", "==", captainId),
      orderBy("createdAt", "desc"),
      limit(100),
    ),
    (snapshot) => {
      callback(
        snapshot.docs.map(
          (item) =>
            ({
              id: item.id,
              ...item.data(),
            }) as unknown as NotificationRecord,
        ),
      );
    },
    (error) => console.error("Captain notification listener error:", error),
  );
}

export async function markNotificationRead(
  notificationId: string,
): Promise<void> {
  await updateFirestoreDocument(FIRESTORE_COLLECTIONS.notifications, notificationId, {
    read: true,
  });
}

/* -------------------------------------------------------------------------- */
/* SETTLEMENTS                                                                */
/* -------------------------------------------------------------------------- */

export async function getCaptainSettlements(
  captainId: string,
): Promise<FirestoreRecord[]> {
  return queryFirestoreCollection<FirestoreRecord>(
    FIRESTORE_COLLECTIONS.settlements,
    [where("captainId", "==", captainId), orderBy("createdAt", "desc")],
  );
}

export function subscribeToCaptainSettlements(
  captainId: string,
  callback: (settlements: FirestoreRecord[]) => void,
): Unsubscribe {
  return onSnapshot(
    query(
      getCollection(FIRESTORE_COLLECTIONS.settlements),
      where("captainId", "==", captainId),
      orderBy("createdAt", "desc"),
    ),
    (snapshot) => {
      callback(
        snapshot.docs.map(
          (item) =>
            ({ id: item.id, ...item.data() }) as unknown as FirestoreRecord,
        ),
      );
    },
    (error) => console.error("Captain settlement listener error:", error),
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN STATUS AND LOCATION                                                */
/* -------------------------------------------------------------------------- */

export async function updateCaptainAvailability(
  captainId: string,
  availabilityStatus: CaptainAvailabilityStatus,
): Promise<void> {
  await updateFirestoreDocument(FIRESTORE_COLLECTIONS.captains, captainId, {
    availabilityStatus,
  });
}

export async function updateCaptainOnlineStatus(
  captainId: string,
  onlineStatus: CaptainOnlineStatus,
): Promise<void> {
  if (onlineStatus === "ONLINE") {
    const snap = await getDoc(doc(db, FIRESTORE_COLLECTIONS.captains, captainId));
    const data = snap.data() ?? {};
    if (String(data.verificationStatus ?? "") !== "ACTIVE") {
      throw new Error("Your account is not approved yet.");
    }
    const services = Array.isArray(data.approvedServices) ? data.approvedServices : [];
    if (services.length === 0) {
      throw new Error("No service is approved on this account.");
    }
    if (data.accountBlockStatus === "BLOCKED_DUE" || data.accountBlockStatus === "BLOCKED_ADMIN") {
      throw new Error("Clear your due before going online.");
    }
    if (!data.liveCityId || data.liveCityActive === false) {
      throw new Error("This city is not open yet.");
    }
  }
  await updateFirestoreDocument(FIRESTORE_COLLECTIONS.captains, captainId, {
    onlineStatus,
  });
  try {
    await setFirestoreDocument(
      FIRESTORE_COLLECTIONS.captainLocations,
      captainId,
      { captainId, onlineStatus },
      { merge: true },
    );
  } catch {
  }
}

let trackedOrderId: string | null = null;
export function setTrackedOrderId(orderId: string | null): void {
  trackedOrderId = orderId;
}
export async function writeCaptainLocation(
  captainId: string,
  location: Omit<CaptainLocation, "captainId" | "updatedAt">,
): Promise<void> {
  const point = {
    lat: location.latitude,
    lng: location.longitude,
    accuracyM: Number.isFinite(location.accuracyMeters) ? location.accuracyMeters : null,
    ...(location.heading !== undefined ? { heading: location.heading } : {}),
    ...(location.speedKmh !== undefined ? { speedKmh: location.speedKmh } : {}),
    updatedAtMs: Date.now(),
  };
  await updateDoc(doc(db, FIRESTORE_COLLECTIONS.captains, captainId), { location: point });
  const orderId = trackedOrderId;
  if (orderId) {
    try {
      await Promise.all([
        setDoc(doc(db, "order_tracking", orderId), { orderId, captainId, ...point }, { merge: true }),
        addDoc(collection(db, "order_tracking", orderId, "points"), point),
      ]);
    } catch {
    }
  }
  try {
    await setFirestoreDocument(
      FIRESTORE_COLLECTIONS.captainLocations,
      captainId,
      {
        captainId,
        latitude: location.latitude,
        longitude: location.longitude,
        accuracyMeters: location.accuracyMeters,
        heading: location.heading,
        speedKmh: location.speedKmh,
        onlineStatus: location.onlineStatus,
        availabilityStatus: location.availabilityStatus,
      },
      { merge: true },
    );
  } catch {
  }
}

export async function updateCaptainLocation(
  captainId: string,
  location: Omit<CaptainLocation, "captainId" | "updatedAt">,
): Promise<void> {
  await writeCaptainLocation(captainId, location);
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN REGISTRATION                                                       */
/* -------------------------------------------------------------------------- */

export async function createCaptainRegistration(
  data: CreateCaptainRegistrationInput,
): Promise<string> {
  const captainId = data.uid;
  const vehicleNumber = data.vehicleNumber.trim().toUpperCase();
  const drivingLicenseNumber =
    data.drivingLicenseNumber?.trim().toUpperCase() ?? "";
  const aadhaarNumber = data.aadhaarNumber?.trim() ?? "";
  const panNumber = data.panNumber?.trim().toUpperCase() ?? "";

  type ServiceKey =
    | "JURIDE"
    | "JUCART"
    | "JUPARCEL"
    | "JU_RENTALS"
    | "JU_PACKERS_MOVERS"
    | "JU_LOGISTICS"
    | "JURENTALS"
    | "JUPACKERS"
    | "JULOGISTICS";

  const selectedKeys: ServiceKey[] =
    (data.selectedServices && data.selectedServices.length > 0
      ? data.selectedServices
      : [data.serviceType]) as ServiceKey[];

  const allowedServices = buildAllowedServices(selectedKeys);
  const backendVehicle = toBackendVehicle(data.vehicleType) ?? "BIKE";

  // Check if existing captain record exists for multi-service application
  const existingCaptain = await getFirestoreDocument<{
    selectedServices?: string[];
    allowedServices?: string[];
    primaryService?: string | null;
    serviceRegistrations?: Record<string, any>;
    verificationStatus?: string;
    isActive?: boolean;
    onlineStatus?: string;
    availabilityStatus?: string;
    walletBlocked?: boolean;
    accountBlockStatus?: string;
    captainWalletBalancePaise?: number;
    captainOutstandingDuePaise?: number;
    appliedReferralCode?: string | null;
    createdAt?: any;
    address?: string;
  }>(FIRESTORE_COLLECTIONS.captains, captainId);

  const isExisting = !!existingCaptain;

  // Build service registrations summary map
  const existingServiceRegs = existingCaptain?.serviceRegistrations ?? {};
  const updatedServiceRegs: Record<string, any> = { ...existingServiceRegs };

  for (const serviceKey of selectedKeys) {
    const backendService = toBackendService(serviceKey);
    if (backendService) {
      updatedServiceRegs[backendService] = {
        serviceType: backendService,
        status: existingCaptain?.allowedServices?.includes(backendService)
          ? "APPROVED"
          : "PENDING",
        submittedAt: new Date().toISOString(),
        vehicleType: backendVehicle,
        vehicleNumber,
        vehicleModel: data.vehicleModel?.trim() ?? "",
      };
    }
  }

  const mergedSelectedServices = Array.from(
    new Set([...(existingCaptain?.selectedServices ?? []), ...selectedKeys])
  );

  if (isExisting) {
    // 1. Existing Captain: Preserve core verification, wallet & approved services; update selected services
    await updateFirestoreDocument(FIRESTORE_COLLECTIONS.captains, captainId, {
      selectedServices: mergedSelectedServices,
      serviceRegistrations: updatedServiceRegs,
      ...(data.address?.trim() ? { address: data.address.trim() } : {}),
      updatedAt: serverTimestamp(),
    });
  } else {
    // 1. New Captain master record
    await setFirestoreDocument(FIRESTORE_COLLECTIONS.captains, captainId, {
      captainId,
      uid: data.uid,
      name: data.name.trim(),
      fullName: data.name.trim(),
      username: data.username?.trim() ?? "",
      phone: data.phone.trim(),
      mobile: data.phone.trim(),
      email: data.email.trim().toLowerCase(),
      gender: data.gender ?? "",
      address: data.address?.trim() ?? "",

      selectedServices: selectedKeys,
      allowedServices,
      primaryService: allowedServices[0] ?? null,
      serviceRegistrations: updatedServiceRegs,
      allowedVehicles: [backendVehicle],
      vehicleType: backendVehicle,
      vehicleNumber,
      vehicleModel: data.vehicleModel?.trim() ?? "",
      vehicleYear: data.vehicleYear?.trim() ?? "",
      vehicleColor: data.vehicleColor?.trim() ?? "",
      vehicleFrontPhotoUrl: data.frontPhotoUrl ?? null,
      vehicleRearPhotoUrl: data.rearPhotoUrl ?? null,
      vehicleSidePhotoUrl: data.sidePhotoUrl ?? null,
      insuranceDocUrl: data.insuranceDocUrl ?? null,
      insurancePolicyNumber: data.insurancePolicyNumber ?? null,
      insuranceProvider: data.insuranceProvider ?? null,
      insuranceExpiryDate: data.insuranceExpiryDate ?? null,
      appliedReferralCode: data.referralCode ? data.referralCode.trim().toUpperCase() : null,

      drivingLicenseNumber,
      panNumber,

      documents: {
        aadhaarUrl: data.documents?.aadhaarUrl ?? null,
        drivingLicenseUrl: data.documents?.drivingLicenseUrl ?? null,
        panUrl: data.documents?.panUrl ?? null,
        rcBookUrl: data.documents?.rcBookUrl ?? null,
        captainPhotoUrl: data.documents?.captainPhotoUrl ?? null,
        insuranceDocUrl: data.insuranceDocUrl ?? data.documents?.insuranceDocUrl ?? null,
      },

      verificationStatus: "PENDING",
      onlineStatus: "OFFLINE",
      availabilityStatus: "BLOCKED",
      walletBlocked: false,
      accountBlockStatus: "PENDING_VERIFICATION",
      isActive: false,

      captainWalletBalancePaise: 0,
      captainOutstandingDuePaise: 0,

      createdFrom: "JUCAPTAIN_WEB",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }

  // 2. Per-service records
  for (const serviceKey of selectedKeys) {
    const backendService = toBackendService(serviceKey);
    if (!backendService) continue;

    const serviceDocumentId = `${captainId}_${backendService}`;

    await setFirestoreDocument(
      FIRESTORE_COLLECTIONS.captainServices,
      serviceDocumentId,
      {
        captainId,
        serviceId: backendService,
        serviceType: backendService,
        serviceArea: data.serviceArea?.trim() ?? "",
        experience: data.experience ?? "",
        rideCapabilities:
          backendService === "JURIDE" ? data.rideCapabilities ?? [] : [],
        rentalMode:
          backendService === "JURENTALS" ? data.rentalMode ?? "" : "",
        fuelPolicy:
          backendService === "JURENTALS" ? data.rentalFuelPolicy ?? "" : "",
        packersCapabilities:
          backendService === "JUPACKERS" ? data.packersCapabilities ?? [] : [],
        providerType:
          backendService === "JULOGISTICS" ? data.providerType ?? "" : "",
        movementScope:
          backendService === "JULOGISTICS" ? data.movementScope ?? "" : "",
        logisticsShipmentRange:
          backendService === "JULOGISTICS"
            ? data.logisticsShipmentRange ?? ""
            : "",
        businessName:
          backendService === "JULOGISTICS"
            ? data.businessName?.trim() ?? ""
            : "",
        businessRegistrationNumber:
          backendService === "JULOGISTICS"
            ? data.businessRegistrationNumber?.trim() ?? ""
            : "",
        pickupDistrict:
          backendService === "JULOGISTICS" || backendService === "JUPACKERS"
            ? data.pickupDistrict?.trim() ?? ""
            : "",
        destinationDistrict:
          backendService === "JULOGISTICS" || backendService === "JUPACKERS"
            ? data.destinationDistrict?.trim() ?? ""
            : "",
        approvalStatus: existingCaptain?.allowedServices?.includes(backendService)
          ? "APPROVED"
          : "PENDING",
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );

    // Also write dedicated service registration record in captains/{captainId}/serviceRegistrations/{backendService}
    await setFirestoreDocument(
      `captains/${captainId}/serviceRegistrations` as any,
      backendService,
      {
        serviceRegistrationId: `${captainId}_${backendService}`,
        captainId,
        uid: data.uid,
        serviceType: backendService,
        selectedVehicleType: backendVehicle,
        vehicleDetails: {
          vehicleNumber,
          vehicleModel: data.vehicleModel?.trim() ?? "",
          vehicleYear: data.vehicleYear?.trim() ?? "",
          vehicleColor: data.vehicleColor?.trim() ?? "",
          frontPhotoUrl: data.frontPhotoUrl ?? null,
          rearPhotoUrl: data.rearPhotoUrl ?? null,
          sidePhotoUrl: data.sidePhotoUrl ?? null,
          insuranceDocUrl: data.insuranceDocUrl ?? null,
        },
        applicationStatus: existingCaptain?.allowedServices?.includes(backendService)
          ? "APPROVED"
          : "PENDING",
        verificationStatus: existingCaptain?.allowedServices?.includes(backendService)
          ? "APPROVED"
          : "PENDING",
        submittedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  }

  // 3. Vehicle
  const vehicleId = `${captainId}_VEHICLE_01`;
  await setFirestoreDocument(FIRESTORE_COLLECTIONS.captainVehicles, vehicleId, {
    vehicleId,
    captainId,
    vehicleType: backendVehicle,
    registrationNumber: vehicleNumber,
    vehicleNumber,
    vehicleModel: data.vehicleModel?.trim() ?? "",
    vehicleYear: data.vehicleYear?.trim() ?? "",
    vehicleColor: data.vehicleColor?.trim() ?? "",
    vehicleFrontPhotoUrl: data.frontPhotoUrl ?? null,
    vehicleRearPhotoUrl: data.rearPhotoUrl ?? null,
    vehicleSidePhotoUrl: data.sidePhotoUrl ?? null,
    insuranceDocUrl: data.insuranceDocUrl ?? null,
    insurancePolicyNumber: data.insurancePolicyNumber ?? null,
    insuranceProvider: data.insuranceProvider ?? null,
    insuranceExpiryDate: data.insuranceExpiryDate ?? null,
    appliedReferralCode: data.referralCode ? data.referralCode.trim().toUpperCase() : null,
    verificationStatus: "PENDING",
    vehicleStatus: "PENDING_VERIFICATION",
    createdAt: serverTimestamp(),
  });

  // 4. KYC case
  const kycCaseId = `${captainId}_KYC`;
  await setFirestoreDocument(FIRESTORE_COLLECTIONS.captainKycCases, kycCaseId, {
    captainId,
    kycCaseId,
    status: "PENDING",
    verificationStatus: "PENDING",
    submittedAt: serverTimestamp(),
    documentsSubmitted: true,
    source: "JUCAPTAIN_WEB",
  });

  return captainId;
}
/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const firestoreService = {
  collections: FIRESTORE_COLLECTIONS,

  getCollection,
  getDocumentReference,
  getFirestoreDocument,
  getFirestoreDocumentSnapshot,
  setFirestoreDocument,
  createFirestoreDocument,
  updateFirestoreDocument,
  deleteFirestoreDocument,
  queryFirestoreCollection,

  getCaptain,
  getCaptainByUid,
  getCaptainServices,
  getCaptainVehicles,
  getCaptainLocation,

  subscribeToCaptainLocation,
  subscribeToCaptain,
  subscribeToRide,

  getCaptainRideRequests,
  subscribeToCaptainRideRequests,

  getCaptainOrderAssignments,
  subscribeToCaptainOrderAssignments,

  getCaptainNotifications,
  subscribeToCaptainNotifications,

  getCaptainSettlements,
  subscribeToCaptainSettlements,

  updateCaptainAvailability,
  updateCaptainOnlineStatus,
  writeCaptainLocation,
  updateCaptainLocation,

  markNotificationRead,
  createCaptainRegistration,
};

export default firestoreService;