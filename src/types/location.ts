// src/types/location.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Captain Location Type Contracts
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * Canonical Firestore document:
 * captain_locations/{captainId}
 *
 * IMPORTANT:
 * Location data is realtime operational data.
 * Backend LocationService / DispatchService remains authoritative
 * for dispatch and operational decisions.
 */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CANONICAL STATUS ENUMS                                                     */
/* -------------------------------------------------------------------------- */

export const ONLINE_STATUSES = [
  "ONLINE",
  "OFFLINE",
] as const;

export type OnlineStatus =
  (typeof ONLINE_STATUSES)[number];

export const AVAILABILITY_STATUSES = [
  "AVAILABLE",
  "BUSY",
  "BLOCKED",
] as const;

export type AvailabilityStatus =
  (typeof AVAILABILITY_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* LOCATION CONSTANTS                                                         */
/* -------------------------------------------------------------------------- */

/**
 * The MSD references a 10-second Captain location heartbeat.
 */
export const LOCATION_HEARTBEAT_MS = 10_000;

/**
 * Safety value for client-side location freshness checks.
 *
 * This does NOT change the MSD heartbeat contract.
 */
export const LOCATION_STALE_AFTER_MS =
  LOCATION_HEARTBEAT_MS * 3;

/* -------------------------------------------------------------------------- */
/* COORDINATES                                                                */
/* -------------------------------------------------------------------------- */

export interface Coordinates {
  latitude: number;

  longitude: number;
}

/* -------------------------------------------------------------------------- */
/* CANONICAL CAPTAIN LOCATION                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Canonical Captain Location Contract from MSD 21.1.
 *
 * Firestore:
 * captain_locations/{captainId}
 */
export interface CaptainLocation {
  captainId: string;

  latitude: number;

  longitude: number;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  onlineStatus: OnlineStatus;

  availabilityStatus: AvailabilityStatus;

  updatedAt: unknown;
}

/* -------------------------------------------------------------------------- */
/* LOCATION UPDATE PAYLOAD                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Payload used by the location service when publishing a new location.
 *
 * The server should validate the Captain identity and operational state
 * before persisting authoritative location data.
 */
export interface CaptainLocationUpdate {
  captainId: string;

  latitude: number;

  longitude: number;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  onlineStatus: OnlineStatus;

  availabilityStatus: AvailabilityStatus;
}

/* -------------------------------------------------------------------------- */
/* LOCATION PERMISSION                                                        */
/* -------------------------------------------------------------------------- */

export type LocationPermissionStatus =
  | "unknown"
  | "prompt"
  | "granted"
  | "denied"
  | "unsupported";

/* -------------------------------------------------------------------------- */
/* LOCATION SOURCE                                                            */
/* -------------------------------------------------------------------------- */

export type LocationSource =
  | "GPS"
  | "NETWORK"
  | "MANUAL"
  | "UNKNOWN";

/* -------------------------------------------------------------------------- */
/* LOCATION TRACKING STATE                                                    */
/* -------------------------------------------------------------------------- */

export interface LocationTrackingState {
  tracking: boolean;

  backgroundTracking: boolean;

  permission:
    | LocationPermissionStatus;

  source: LocationSource;

  lastUpdatedAt?: unknown;

  error?: string | null;
}

/* -------------------------------------------------------------------------- */
/* LOCATION ACCURACY                                                          */
/* -------------------------------------------------------------------------- */

export interface LocationAccuracy {
  accuracyMeters: number;
}

/* -------------------------------------------------------------------------- */
/* LOCATION SAMPLE                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Local GPS sample before it is transformed into the canonical
 * CaptainLocation contract.
 */
export interface LocationSample {
  latitude: number;

  longitude: number;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  timestamp: unknown;

  source: LocationSource;
}

/* -------------------------------------------------------------------------- */
/* LOCATION HEARTBEAT                                                         */
/* -------------------------------------------------------------------------- */

/**
 * The MSD references a 10-second heartbeat.
 */
export interface LocationHeartbeat {
  captainId: string;

  latitude: number;

  longitude: number;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  onlineStatus: OnlineStatus;

  availabilityStatus: AvailabilityStatus;

  sentAt: unknown;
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

export function isValidCoordinates(
  coordinates: Coordinates,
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

export function isValidAccuracy(
  accuracyMeters: number,
): boolean {
  return (
    Number.isFinite(
      accuracyMeters,
    ) &&
    accuracyMeters >= 0
  );
}

export function isValidHeading(
  heading: number,
): boolean {
  return (
    Number.isFinite(heading) &&
    heading >= 0 &&
    heading <= 360
  );
}

export function isValidSpeedKmh(
  speedKmh: number,
): boolean {
  return (
    Number.isFinite(speedKmh) &&
    speedKmh >= 0
  );
}

/* -------------------------------------------------------------------------- */
/* STATUS GUARDS                                                              */
/* -------------------------------------------------------------------------- */

export function isOnlineStatus(
  value: unknown,
): value is OnlineStatus {
  return (
    typeof value === "string" &&
    (
      ONLINE_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isAvailabilityStatus(
  value: unknown,
): value is AvailabilityStatus {
  return (
    typeof value === "string" &&
    (
      AVAILABILITY_STATUSES as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN LOCATION GUARD                                                     */
/* -------------------------------------------------------------------------- */

export function isCaptainLocation(
  value: unknown,
): value is CaptainLocation {
  if (
    !value ||
    typeof value !== "object"
  ) {
    return false;
  }

  const location =
    value as Record<string, unknown>;

  if (
    typeof location.captainId !==
      "string" ||
    location.captainId.trim()
      .length === 0
  ) {
    return false;
  }

  if (
    typeof location.latitude !==
      "number" ||
    !isValidLatitude(
      location.latitude,
    )
  ) {
    return false;
  }

  if (
    typeof location.longitude !==
      "number" ||
    !isValidLongitude(
      location.longitude,
    )
  ) {
    return false;
  }

  if (
    typeof location.accuracyMeters !==
      "number" ||
    !isValidAccuracy(
      location.accuracyMeters,
    )
  ) {
    return false;
  }

  if (
    location.heading !==
      undefined &&
    (
      typeof location.heading !==
        "number" ||
      !isValidHeading(
        location.heading,
      )
    )
  ) {
    return false;
  }

  if (
    location.speedKmh !==
      undefined &&
    (
      typeof location.speedKmh !==
        "number" ||
      !isValidSpeedKmh(
        location.speedKmh,
      )
    )
  ) {
    return false;
  }

  if (
    !isOnlineStatus(
      location.onlineStatus,
    )
  ) {
    return false;
  }

  if (
    !isAvailabilityStatus(
      location.availabilityStatus,
    )
  ) {
    return false;
  }

  return true;
}

/* -------------------------------------------------------------------------- */
/* COORDINATE CONVERSION                                                      */
/* -------------------------------------------------------------------------- */

export interface GoogleLatLng {
  lat: number;

  lng: number;
}

export function toGoogleLatLng(
  coordinates: Coordinates,
): GoogleLatLng {
  return {
    lat: coordinates.latitude,
    lng: coordinates.longitude,
  };
}

export function fromGoogleLatLng(
  coordinates: GoogleLatLng,
): Coordinates {
  return {
    latitude: coordinates.lat,
    longitude: coordinates.lng,
  };
}

/* -------------------------------------------------------------------------- */
/* DISTANCE UTILITY                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Straight-line distance utility.
 *
 * This is for UI/map calculations only.
 * It does NOT determine authoritative dispatch eligibility.
 */
export function calculateDistanceMeters(
  first: Coordinates,
  second: Coordinates,
): number {
  const earthRadiusMeters =
    6_371_000;

  const lat1 =
    (first.latitude * Math.PI) /
    180;

  const lat2 =
    (second.latitude * Math.PI) /
    180;

  const deltaLat =
    ((second.latitude -
      first.latitude) *
      Math.PI) /
    180;

  const deltaLng =
    ((second.longitude -
      first.longitude) *
      Math.PI) /
    180;

  const a =
    Math.sin(deltaLat / 2) **
      2 +
    Math.cos(lat1) *
      Math.cos(lat2) *
      Math.sin(deltaLng / 2) **
        2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a),
    );

  return (
    earthRadiusMeters * c
  );
}

/* -------------------------------------------------------------------------- */
/* DISTANCE FORMATTING                                                        */
/* -------------------------------------------------------------------------- */

export function formatDistanceMeters(
  meters: number,
): string {
  if (!Number.isFinite(meters)) {
    return "—";
  }

  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }

  return `${(
    meters / 1000
  ).toFixed(1)} km`;
}

/* -------------------------------------------------------------------------- */
/* LOCATION FRESHNESS                                                         */
/* -------------------------------------------------------------------------- */

export function isLocationFresh(
  updatedAtMillis: number,
  nowMillis: number = Date.now(),
): boolean {
  if (
    !Number.isFinite(
      updatedAtMillis,
    )
  ) {
    return false;
  }

  return (
    nowMillis -
      updatedAtMillis <=
    LOCATION_STALE_AFTER_MS
  );
}

export function isLocationStale(
  updatedAtMillis: number,
  nowMillis: number = Date.now(),
): boolean {
  return !isLocationFresh(
    updatedAtMillis,
    nowMillis,
  );
}

/* -------------------------------------------------------------------------- */
/* OPERATIONAL HELPERS                                                        */
/* -------------------------------------------------------------------------- */

export function isCaptainOnline(
  location: Pick<
    CaptainLocation,
    "onlineStatus"
  >,
): boolean {
  return (
    location.onlineStatus ===
    "ONLINE"
  );
}

export function isCaptainAvailable(
  location: Pick<
    CaptainLocation,
    "availabilityStatus"
  >,
): boolean {
  return (
    location.availabilityStatus ===
    "AVAILABLE"
  );
}

export function isCaptainBusy(
  location: Pick<
    CaptainLocation,
    "availabilityStatus"
  >,
): boolean {
  return (
    location.availabilityStatus ===
    "BUSY"
  );
}

export function isCaptainBlocked(
  location: Pick<
    CaptainLocation,
    "availabilityStatus"
  >,
): boolean {
  return (
    location.availabilityStatus ===
    "BLOCKED"
  );
}

/* -------------------------------------------------------------------------- */
/* TRACKING HELPERS                                                           */
/* -------------------------------------------------------------------------- */

export function isLocationTrackingActive(
  state: LocationTrackingState,
): boolean {
  return state.tracking;
}

export function isBackgroundTrackingActive(
  state: LocationTrackingState,
): boolean {
  return state.backgroundTracking;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const locationTypes = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  LOCATION_HEARTBEAT_MS,

  LOCATION_STALE_AFTER_MS,

  ONLINE_STATUSES,

  AVAILABILITY_STATUSES,

  isValidLatitude,

  isValidLongitude,

  isValidCoordinates,

  isValidAccuracy,

  isValidHeading,

  isValidSpeedKmh,

  isOnlineStatus,

  isAvailabilityStatus,

  isCaptainLocation,

  toGoogleLatLng,

  fromGoogleLatLng,

  calculateDistanceMeters,

  formatDistanceMeters,

  isLocationFresh,

  isLocationStale,

  isCaptainOnline,

  isCaptainAvailable,

  isCaptainBusy,

  isCaptainBlocked,

  isLocationTrackingActive,

  isBackgroundTrackingActive,
};

export default locationTypes;