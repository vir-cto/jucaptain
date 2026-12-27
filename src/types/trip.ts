// src/types/trip.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Trip / Ride Types
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * IMPORTANT:
 * The rides collection is the canonical ride transaction.
 *
 * Canonical ride identity:
 * rideId
 *
 * Canonical shared fields:
 * userId
 * captainId
 * serviceId
 * status
 * pickup
 * drop
 * financialSnapshot
 *
 * Server-side RideService / DispatchService remains authoritative
 * for state transitions, assignment and financial calculations.
 */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* RIDE STATUS                                                                */
/* -------------------------------------------------------------------------- */

export const RIDE_STATUSES = [
  "REQUESTED",
  "SEARCHING_CAPTAIN",
  "ASSIGNED",
  "ACCEPTED",
  "ARRIVING",
  "ARRIVED",
  "STARTED",
  "COMPLETED",
  "CANCELLED",
] as const;

export type RideStatus =
  (typeof RIDE_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* RIDE SERVICE                                                                */
/* -------------------------------------------------------------------------- */

/**
 * The MSD defines the JuCaptain service IDs:
 *
 * JURIDE
 * JURENTALS
 * JULOGISTICS
 * JUPARCEL
 * JUPACKERS_MOVERS
 *
 * For the rides transaction itself, the MSD's example uses
 * serviceId = RIDE for JURIDE Ride.
 */
export const RIDE_SERVICE_IDS = [
  "RIDE",
  "RENTALS",
] as const;

export type RideServiceId =
  (typeof RIDE_SERVICE_IDS)[number];

/* -------------------------------------------------------------------------- */
/* COORDINATES                                                                */
/* -------------------------------------------------------------------------- */

export interface TripCoordinates {
  latitude: number;

  longitude: number;
}

/* -------------------------------------------------------------------------- */
/* LOCATION                                                                   */
/* -------------------------------------------------------------------------- */

export interface TripLocation {
  latitude: number;

  longitude: number;

  address?: string;

  placeId?: string;

  label?: string;
}

/* -------------------------------------------------------------------------- */
/* FINANCIAL SNAPSHOT                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Financial values are represented in paise.
 *
 * The authoritative snapshot is calculated server-side.
 *
 * This local type mirrors the financial snapshot fields required by the
 * MSD for client display.
 *
 * In the final shared repository this should come from:
 * packages/shared-types
 */
export interface TripFinancialSnapshot {
  grossOrderValuePaise: number;

  vendorCommissionPaise: number;

  captainDeliveryEarningPaise: number;

  captainDeductionPaise: number;

  platformFeePaise: number;

  juoneExtraAmountPaise: number;

  gatewayFeePaise: number;

  vendorPayoutPaise: number;

  captainPayoutPaise: number;

  platformMarginPaise: number;

  taxPaise: number;

  discountPaise: number;

  calculationVersion: string;

  calculatedAt: unknown;
}

/* -------------------------------------------------------------------------- */
/* RIDE REQUEST                                                               */
/* -------------------------------------------------------------------------- */

export interface RideRequest {
  requestId: string;

  rideId: string;

  captainId: string;

  status: RideRequestStatus;

  distanceKm?: number;

  createdAt: unknown;

  updatedAt: unknown;
}

export const RIDE_REQUEST_STATUSES = [
  "REQUESTED",
  "OFFERED",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
  "CANCELLED",
] as const;

export type RideRequestStatus =
  (typeof RIDE_REQUEST_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* TRIP / RIDE                                                                */
/* -------------------------------------------------------------------------- */

/**
 * Canonical rides/{rideId} read model.
 */
export interface Trip {
  rideId: string;

  userId: string;

  captainId?: string;

  serviceId: RideServiceId;

  status: RideStatus;

  pickup: TripLocation;

  drop: TripLocation;

  financialSnapshot?: TripFinancialSnapshot;

  createdAt: unknown;

  updatedAt: unknown;
}

/* -------------------------------------------------------------------------- */
/* ACTIVE TRIP                                                                */
/* -------------------------------------------------------------------------- */

export interface ActiveTrip extends Trip {
  captainId: string;
}

/* -------------------------------------------------------------------------- */
/* TRIP VIEW STATE                                                            */
/* -------------------------------------------------------------------------- */

export type TripViewState =
  | "REQUESTED"
  | "SEARCHING"
  | "ASSIGNED"
  | "ACCEPTED"
  | "ARRIVING"
  | "ARRIVED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

/* -------------------------------------------------------------------------- */
/* TRIP LOCATION STATE                                                        */
/* -------------------------------------------------------------------------- */

export interface TripLocationState {
  currentLocation?: TripCoordinates;

  pickupLocation?: TripCoordinates;

  destinationLocation?: TripCoordinates;

  distanceToPickupMeters?: number;

  distanceToDestinationMeters?: number;

  heading?: number;

  speedKmh?: number;

  updatedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* NAVIGATION                                                                 */
/* -------------------------------------------------------------------------- */

export interface TripNavigation {
  origin: TripCoordinates;

  destination: TripCoordinates;

  waypoints?: TripCoordinates[];

  distanceMeters?: number;

  durationSeconds?: number;

  polyline?: string;

  isActive: boolean;
}

/* -------------------------------------------------------------------------- */
/* TRIP OTP / PIN                                                             */
/* -------------------------------------------------------------------------- */

/**
 * The MSD requires server-side PIN validation for pickup/customer
 * verification.
 *
 * Do not store or log plaintext OTP/PIN values in client logs.
 */
export interface TripVerificationState {
  pickupVerificationRequired: boolean;

  destinationVerificationRequired: boolean;

  pickupVerified: boolean;

  destinationVerified: boolean;
}

/* -------------------------------------------------------------------------- */
/* TRIP PAYMENT                                                               */
/* -------------------------------------------------------------------------- */

export type TripPaymentMethod =
  | "CASH"
  | "CASHFREE"
  | "MANUAL_TRANSFER";

export interface TripPaymentState {
  paymentMethod?: TripPaymentMethod;

  paymentStatus?:
    | "CREATED"
    | "PENDING"
    | "PAID"
    | "FAILED"
    | "REFUNDED"
    | "PARTIALLY_REFUNDED"
    | "CANCELLED";
}

/* -------------------------------------------------------------------------- */
/* TRIP STORE STATE                                                           */
/* -------------------------------------------------------------------------- */

export interface TripStoreState {
  activeTrip: ActiveTrip | null;

  status: RideStatus | null;

  viewState: TripViewState | null;

  location: TripLocationState;

  navigation: TripNavigation | null;

  verification: TripVerificationState;

  payment: TripPaymentState;

  loading: boolean;

  error: string | null;

  initialized: boolean;
}

/* -------------------------------------------------------------------------- */
/* STATUS HELPERS                                                             */
/* -------------------------------------------------------------------------- */

export function isRideStatus(
  value: unknown,
): value is RideStatus {
  return (
    typeof value === "string" &&
    (
      RIDE_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isRideRequestStatus(
  value: unknown,
): value is RideRequestStatus {
  return (
    typeof value === "string" &&
    (
      RIDE_REQUEST_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isRideServiceId(
  value: unknown,
): value is RideServiceId {
  return (
    typeof value === "string" &&
    (
      RIDE_SERVICE_IDS as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* STATUS → VIEW STATE                                                        */
/* -------------------------------------------------------------------------- */

export function getTripViewState(
  status: RideStatus,
): TripViewState {
  switch (status) {
    case "REQUESTED":
      return "REQUESTED";

    case "SEARCHING_CAPTAIN":
      return "SEARCHING";

    case "ASSIGNED":
      return "ASSIGNED";

    case "ACCEPTED":
      return "ACCEPTED";

    case "ARRIVING":
      return "ARRIVING";

    case "ARRIVED":
      return "ARRIVED";

    case "STARTED":
      return "IN_PROGRESS";

    case "COMPLETED":
      return "COMPLETED";

    case "CANCELLED":
      return "CANCELLED";

    default:
      return "REQUESTED";
  }
}

/* -------------------------------------------------------------------------- */
/* TERMINAL STATE                                                             */
/* -------------------------------------------------------------------------- */

export function isTerminalRideStatus(
  status: RideStatus,
): boolean {
  return (
    status === "COMPLETED" ||
    status === "CANCELLED"
  );
}

/* -------------------------------------------------------------------------- */
/* ACTIVE STATE                                                               */
/* -------------------------------------------------------------------------- */

export function isActiveRideStatus(
  status: RideStatus,
): boolean {
  return (
    status !== "COMPLETED" &&
    status !== "CANCELLED"
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN ACTION HELPERS                                                     */
/* -------------------------------------------------------------------------- */

export function canCaptainAcceptRide(
  status: RideStatus,
): boolean {
  return status === "ASSIGNED";
}

export function canCaptainStartArrival(
  status: RideStatus,
): boolean {
  return status === "ACCEPTED";
}

export function canCaptainMarkArrived(
  status: RideStatus,
): boolean {
  return status === "ARRIVING";
}

export function canCaptainStartTrip(
  status: RideStatus,
): boolean {
  return status === "ARRIVED";
}

export function canCaptainCompleteTrip(
  status: RideStatus,
): boolean {
  return status === "STARTED";
}

/* -------------------------------------------------------------------------- */
/* RIDE STATE TRANSITIONS                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Expected ride state flow from the MSD:
 *
 * REQUESTED
 *   ↓
 * SEARCHING_CAPTAIN
 *   ↓
 * ASSIGNED
 *   ↓
 * ACCEPTED
 *   ↓
 * ARRIVING
 *   ↓
 * ARRIVED
 *   ↓
 * STARTED
 *   ↓
 * COMPLETED
 *
 * Cancellation may occur according to the backend-authorized
 * cancellation rules.
 *
 * This helper is for client validation/UI only.
 * The authoritative transition must be validated server-side.
 */
export const RIDE_STATE_TRANSITIONS: Record<
  RideStatus,
  readonly RideStatus[]
> = {
  REQUESTED: [
    "SEARCHING_CAPTAIN",
    "CANCELLED",
  ],

  SEARCHING_CAPTAIN: [
    "ASSIGNED",
    "CANCELLED",
  ],

  ASSIGNED: [
    "ACCEPTED",
    "CANCELLED",
  ],

  ACCEPTED: [
    "ARRIVING",
    "CANCELLED",
  ],

  ARRIVING: [
    "ARRIVED",
    "CANCELLED",
  ],

  ARRIVED: [
    "STARTED",
    "CANCELLED",
  ],

  STARTED: [
    "COMPLETED",
    "CANCELLED",
  ],

  COMPLETED: [],

  CANCELLED: [],
};

export function canTransitionRide(
  currentStatus: RideStatus,
  nextStatus: RideStatus,
): boolean {
  return (
    RIDE_STATE_TRANSITIONS[
      currentStatus
    ]?.includes(nextStatus) ??
    false
  );
}

/* -------------------------------------------------------------------------- */
/* LOCATION VALIDATION                                                        */
/* -------------------------------------------------------------------------- */

export function isValidLatitude(
  latitude: number,
): boolean {
  return (
    Number.isFinite(latitude) &&
    latitude >= -90 &&
    latitude <= 90
  );
}

export function isValidLongitude(
  longitude: number,
): boolean {
  return (
    Number.isFinite(longitude) &&
    longitude >= -180 &&
    longitude <= 180
  );
}

export function isValidTripCoordinates(
  coordinates: TripCoordinates,
): boolean {
  return (
    isValidLatitude(
      coordinates.latitude,
    ) &&
    isValidLongitude(
      coordinates.longitude,
    )
  );
}

/* -------------------------------------------------------------------------- */
/* TRIP VALIDATION                                                            */
/* -------------------------------------------------------------------------- */

export function isValidTrip(
  value: unknown,
): value is Trip {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const trip =
    value as Record<string, unknown>;

  if (
    typeof trip.rideId !==
      "string" ||
    trip.rideId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    typeof trip.userId !==
      "string" ||
    trip.userId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    trip.captainId !== undefined &&
    (
      typeof trip.captainId !==
        "string" ||
      trip.captainId.trim()
        .length === 0
    )
  ) {
    return false;
  }

  if (
    !isRideServiceId(
      trip.serviceId,
    )
  ) {
    return false;
  }

  if (
    !isRideStatus(
      trip.status,
    )
  ) {
    return false;
  }

  if (
    !trip.pickup ||
    typeof trip.pickup !==
      "object"
  ) {
    return false;
  }

  if (
    !trip.drop ||
    typeof trip.drop !==
      "object"
  ) {
    return false;
  }

  return true;
}

/* -------------------------------------------------------------------------- */
/* ACTIVE TRIP VALIDATION                                                     */
/* -------------------------------------------------------------------------- */

export function isActiveTrip(
  trip: Trip,
): trip is ActiveTrip {
  return (
    typeof trip.captainId ===
      "string" &&
    trip.captainId.trim()
      .length > 0 &&
    isActiveRideStatus(
      trip.status,
    )
  );
}

/* -------------------------------------------------------------------------- */
/* TRIP ID HELPERS                                                            */
/* -------------------------------------------------------------------------- */

export function hasRideId(
  value: Pick<Trip, "rideId">,
): boolean {
  return (
    typeof value.rideId ===
      "string" &&
    value.rideId.trim()
      .length > 0
  );
}

export function hasCaptainAssignment(
  trip: Trip,
): trip is ActiveTrip {
  return (
    typeof trip.captainId ===
      "string" &&
    trip.captainId.trim()
      .length > 0
  );
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const tripTypes = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  RIDE_STATUSES,

  RIDE_SERVICE_IDS,

  RIDE_REQUEST_STATUSES,

  getTripViewState,

  isRideStatus,

  isRideRequestStatus,

  isRideServiceId,

  isTerminalRideStatus,

  isActiveRideStatus,

  canCaptainAcceptRide,

  canCaptainStartArrival,

  canCaptainMarkArrived,

  canCaptainStartTrip,

  canCaptainCompleteTrip,

  RIDE_STATE_TRANSITIONS,

  canTransitionRide,

  isValidLatitude,

  isValidLongitude,

  isValidTripCoordinates,

  isValidTrip,

  isActiveTrip,

  hasRideId,

  hasCaptainAssignment,
};

export default tripTypes;