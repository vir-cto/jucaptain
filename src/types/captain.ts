// src/types/captain.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Canonical Captain Type Contracts
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * IMPORTANT:
 * These types follow the JUONE Master Specification Document.
 * Shared contracts must not be independently redefined across apps.
 */

/* -------------------------------------------------------------------------- */
/* CONTRACT VERSION                                                           */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CANONICAL VERIFICATION STATUS                                              */
/* -------------------------------------------------------------------------- */

export const VERIFICATION_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "PENDING",
  "ACTIVE",
  "REJECTED",
] as const;

export type VerificationStatus =
  (typeof VERIFICATION_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* CANONICAL ACCOUNT STATUS                                                   */
/* -------------------------------------------------------------------------- */

export const ACCOUNT_STATUSES = [
  "ACTIVE",
  "INACTIVE",
  "BLOCKED",
  "SUSPENDED",
] as const;

export type AccountStatus =
  (typeof ACCOUNT_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* CANONICAL CAPTAIN ONLINE STATUS                                            */
/* -------------------------------------------------------------------------- */

export const CAPTAIN_ONLINE_STATUSES = [
  "ONLINE",
  "OFFLINE",
] as const;

export type CaptainOnlineStatus =
  (typeof CAPTAIN_ONLINE_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* CANONICAL CAPTAIN AVAILABILITY STATUS                                      */
/* -------------------------------------------------------------------------- */

export const CAPTAIN_AVAILABILITY_STATUSES = [
  "AVAILABLE",
  "BUSY",
  "BLOCKED",
] as const;

export type CaptainAvailabilityStatus =
  (typeof CAPTAIN_AVAILABILITY_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* ACCOUNT BLOCK STATUS                                                       */
/* -------------------------------------------------------------------------- */

/**
 * The MSD explicitly defines BLOCKED_DUE in the Captain Wallet Guardrail.
 *
 * Other account-block values are not explicitly enumerated in the
 * canonical ICaptain field contract, so they are intentionally not
 * invented here.
 */
export const CAPTAIN_ACCOUNT_BLOCK_STATUSES = [
  "BLOCKED_DUE",
] as const;

export type CaptainAccountBlockStatus =
  (typeof CAPTAIN_ACCOUNT_BLOCK_STATUSES)[number];

/**
 * Allows the absence of a block status when the Captain is not blocked.
 */
export type AccountBlockStatus =
  | CaptainAccountBlockStatus
  | null
  | undefined;

/* -------------------------------------------------------------------------- */
/* TIMESTAMP                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Firebase Timestamp-compatible structural type.
 *
 * The shared MSD uses Timestamp for persisted timestamps.
 *
 * This structural type keeps this file usable without forcing Firebase
 * Firestore imports into every consumer of the Captain type.
 */
export interface FirestoreTimestamp {
  seconds: number;

  nanoseconds: number;

  toDate?: () => Date;

  toMillis?: () => number;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN CORE CONTRACT                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Canonical ICaptain contract from the JUONE MSD.
 *
 * MSD fields:
 * - captainId
 * - uid
 * - verificationStatus
 * - onlineStatus
 * - availabilityStatus
 * - stateId
 * - districtId
 * - pincodeId?
 * - captainWalletBalancePaise
 * - captainOutstandingDuePaise
 * - accountBlockStatus
 */
export interface ICaptain {
  captainId: string;

  uid: string;

  verificationStatus: VerificationStatus;

  onlineStatus: CaptainOnlineStatus;

  availabilityStatus: CaptainAvailabilityStatus;

  stateId: string;

  districtId: string;

  pincodeId?: string;

  captainWalletBalancePaise: number;

  captainOutstandingDuePaise: number;

  accountBlockStatus: AccountBlockStatus;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN PROFILE                                                            */
/* -------------------------------------------------------------------------- */

/**
 * UI/profile information can exist alongside ICaptain,
 * but these fields are not part of the canonical ICaptain
 * financial/operational contract unless separately defined
 * by the app-specific specification.
 *
 * Therefore this interface is intentionally minimal.
 */
export interface CaptainProfile {
  captainId: string;

  uid: string;

  name?: string;

  phone?: string;

  email?: string;

  profilePhotoUrl?: string;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN LOCATION                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Canonical realtime Captain location contract.
 *
 * Source:
 * captain_locations/{captainId}
 */
export interface CaptainLocation {
  captainId: string;

  latitude: number;

  longitude: number;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  onlineStatus: CaptainOnlineStatus;

  availabilityStatus: CaptainAvailabilityStatus;

  updatedAt: FirestoreTimestamp;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN SERVICE                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Captain approved-service record.
 *
 * Canonical Firestore collection:
 * captain_services
 *
 * MSD core fields:
 * captainId, serviceId, approvalStatus
 */
export interface CaptainService {
  captainId: string;

  serviceId: string;

  approvalStatus: VerificationStatus;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN VEHICLE                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Captain vehicle record.
 *
 * Canonical Firestore collection:
 * captain_vehicles
 *
 * MSD core fields:
 * vehicleId, captainId, vehicleType, capacity, verificationStatus
 */
export interface CaptainVehicle {
  vehicleId: string;

  captainId: string;

  vehicleType: string;

  capacity: number;

  verificationStatus: VerificationStatus;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN DOCUMENT                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Captain KYC/document record.
 *
 * Canonical Firestore collection:
 * captain_documents
 *
 * MSD core fields:
 * captainId, documentType, verificationStatus, storagePath
 */
export interface CaptainDocument {
  captainId: string;

  documentType: string;

  verificationStatus: VerificationStatus;

  storagePath: string;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN KYC CASE                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Captain verification case.
 *
 * Canonical Firestore collection:
 * captain_kyc_cases
 *
 * MSD core fields:
 * caseId, captainId, status, rejectionReason
 */
export interface CaptainKycCase {
  caseId: string;

  captainId: string;

  status: VerificationStatus;

  rejectionReason?: string;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN DUTY STATE                                                         */
/* -------------------------------------------------------------------------- */

export interface CaptainDutyState {
  onlineStatus: CaptainOnlineStatus;

  availabilityStatus: CaptainAvailabilityStatus;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN WALLET                                                             */
/* -------------------------------------------------------------------------- */

export interface CaptainWallet {
  captainWalletBalancePaise: number;

  captainOutstandingDuePaise: number;

  accountBlockStatus: AccountBlockStatus;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN LOCATION STATE                                                     */
/* -------------------------------------------------------------------------- */

export interface CaptainLocationState {
  location: CaptainLocation | null;

  tracking: boolean;

  backgroundTracking: boolean;

  permission:
    | "unknown"
    | "prompt"
    | "granted"
    | "denied"
    | "unsupported";
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN OPERATIONAL STATE                                                  */
/* -------------------------------------------------------------------------- */

export interface CaptainOperationalState
  extends CaptainDutyState {
  verificationStatus: VerificationStatus;

  wallet: CaptainWallet;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN TYPE GUARDS                                                        */
/* -------------------------------------------------------------------------- */

export function isVerificationStatus(
  value: unknown,
): value is VerificationStatus {
  return (
    typeof value === "string" &&
    (
      VERIFICATION_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isAccountStatus(
  value: unknown,
): value is AccountStatus {
  return (
    typeof value === "string" &&
    (
      ACCOUNT_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isCaptainOnlineStatus(
  value: unknown,
): value is CaptainOnlineStatus {
  return (
    typeof value === "string" &&
    (
      CAPTAIN_ONLINE_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isCaptainAvailabilityStatus(
  value: unknown,
): value is CaptainAvailabilityStatus {
  return (
    typeof value === "string" &&
    (
      CAPTAIN_AVAILABILITY_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isCaptainAccountBlockStatus(
  value: unknown,
): value is CaptainAccountBlockStatus {
  return (
    typeof value === "string" &&
    (
      CAPTAIN_ACCOUNT_BLOCK_STATUSES as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN CONTRACT VALIDATION                                                */
/* -------------------------------------------------------------------------- */

export function isCaptain(
  value: unknown,
): value is ICaptain {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const captain =
    value as Record<string, unknown>;

  if (
    typeof captain.captainId !==
      "string" ||
    !captain.captainId
  ) {
    return false;
  }

  if (
    typeof captain.uid !==
      "string" ||
    !captain.uid
  ) {
    return false;
  }

  if (
    !isVerificationStatus(
      captain.verificationStatus,
    )
  ) {
    return false;
  }

  if (
    !isCaptainOnlineStatus(
      captain.onlineStatus,
    )
  ) {
    return false;
  }

  if (
    !isCaptainAvailabilityStatus(
      captain.availabilityStatus,
    )
  ) {
    return false;
  }

  if (
    typeof captain.stateId !==
      "string" ||
    !captain.stateId
  ) {
    return false;
  }

  if (
    typeof captain.districtId !==
      "string" ||
    !captain.districtId
  ) {
    return false;
  }

  if (
    captain.pincodeId !==
      undefined &&
    typeof captain.pincodeId !==
      "string"
  ) {
    return false;
  }

  if (
    typeof captain.captainWalletBalancePaise !==
      "number" ||
    !Number.isInteger(
      captain.captainWalletBalancePaise,
    )
  ) {
    return false;
  }

  if (
    typeof captain.captainOutstandingDuePaise !==
      "number" ||
    !Number.isInteger(
      captain.captainOutstandingDuePaise,
    )
  ) {
    return false;
  }

  if (
    captain.accountBlockStatus !==
      undefined &&
    captain.accountBlockStatus !==
      null &&
    !isCaptainAccountBlockStatus(
      captain.accountBlockStatus,
    )
  ) {
    return false;
  }

  return true;
}

/* -------------------------------------------------------------------------- */
/* FINANCIAL VALUE VALIDATION                                                 */
/* -------------------------------------------------------------------------- */

export function isValidPaiseAmount(
  value: unknown,
): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0
  );
}

/* -------------------------------------------------------------------------- */
/* WALLET GUARDRAIL                                                           */
/* -------------------------------------------------------------------------- */

/**
 * MSD:
 *
 * if captainOutstandingDuePaise > 200000:
 *   accountBlockStatus = "BLOCKED_DUE"
 *   availabilityStatus = "BLOCKED"
 *   dispatchEligibility = false
 *
 * This function only evaluates the condition.
 * It does NOT mutate the Captain.
 *
 * The authoritative blocking decision belongs to
 * the backend/ERP-controlled operational flow.
 */
export function hasCaptainOutstandingDue(
  captain: Pick<
    ICaptain,
    "captainOutstandingDuePaise"
  >,
): boolean {
  return (
    captain.captainOutstandingDuePaise >
    0
  );
}

export function exceedsCaptainDueGuardrail(
  captain: Pick<
    ICaptain,
    "captainOutstandingDuePaise"
  >,
): boolean {
  return (
    captain.captainOutstandingDuePaise >
    200000
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN OPERATIONAL HELPERS                                                */
/* -------------------------------------------------------------------------- */

export function isCaptainVerified(
  captain: Pick<
    ICaptain,
    "verificationStatus"
  >,
): boolean {
  return (
    captain.verificationStatus ===
    "ACTIVE"
  );
}

export function isCaptainOnline(
  captain: Pick<
    ICaptain,
    "onlineStatus"
  >,
): boolean {
  return (
    captain.onlineStatus ===
    "ONLINE"
  );
}

export function isCaptainAvailable(
  captain: Pick<
    ICaptain,
    "availabilityStatus"
  >,
): boolean {
  return (
    captain.availabilityStatus ===
    "AVAILABLE"
  );
}

export function isCaptainBusy(
  captain: Pick<
    ICaptain,
    "availabilityStatus"
  >,
): boolean {
  return (
    captain.availabilityStatus ===
    "BUSY"
  );
}

export function isCaptainBlocked(
  captain: Pick<
    ICaptain,
    "availabilityStatus"
  >,
): boolean {
  return (
    captain.availabilityStatus ===
    "BLOCKED"
  );
}

/* -------------------------------------------------------------------------- */
/* LOCAL DUTY READINESS                                                       */
/* -------------------------------------------------------------------------- */

/**
 * This checks only the local Captain status.
 *
 * It is NOT the final dispatch eligibility check.
 *
 * JURIDE backend dispatch eligibility also requires:
 * - ONLINE
 * - ACTIVE
 * - AVAILABLE
 * - matching vehicle class
 * - no conflicting active job
 */
export function satisfiesLocalDutyRequirements(
  captain: Pick<
    ICaptain,
    | "onlineStatus"
    | "availabilityStatus"
  >,
): boolean {
  return (
    captain.onlineStatus ===
      "ONLINE" &&
    captain.availabilityStatus ===
      "AVAILABLE"
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN IDENTIFIER HELPERS                                                 */
/* -------------------------------------------------------------------------- */

export function hasCaptainId(
  value: Pick<ICaptain, "captainId">,
): boolean {
  return (
    typeof value.captainId ===
      "string" &&
    value.captainId.trim()
      .length > 0
  );
}

export function hasCaptainUid(
  value: Pick<ICaptain, "uid">,
): boolean {
  return (
    typeof value.uid ===
      "string" &&
    value.uid.trim()
      .length > 0
  );
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const captainTypes = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  VERIFICATION_STATUSES,

  ACCOUNT_STATUSES,

  CAPTAIN_ONLINE_STATUSES,

  CAPTAIN_AVAILABILITY_STATUSES,

  CAPTAIN_ACCOUNT_BLOCK_STATUSES,

  isVerificationStatus,

  isAccountStatus,

  isCaptainOnlineStatus,

  isCaptainAvailabilityStatus,

  isCaptainAccountBlockStatus,

  isCaptain,

  isValidPaiseAmount,

  hasCaptainOutstandingDue,

  exceedsCaptainDueGuardrail,

  isCaptainVerified,

  isCaptainOnline,

  isCaptainAvailable,

  isCaptainBusy,

  isCaptainBlocked,

  satisfiesLocalDutyRequirements,

  hasCaptainId,

  hasCaptainUid,
};

export default captainTypes;