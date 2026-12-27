// src/store/locationStore.ts

/**
 * JuCaptain Location Store
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Canonical realtime location contract:
 *
 * captain_locations/{captainId}
 *
 * {
 *   captainId: string;
 *   latitude: number;
 *   longitude: number;
 *   accuracyMeters: number;
 *   heading?: number;
 *   speedKmh?: number;
 *   onlineStatus: "ONLINE" | "OFFLINE";
 *   availabilityStatus: "AVAILABLE" | "BUSY" | "BLOCKED";
 *   updatedAt: Timestamp;
 * }
 *
 * The MSD references a 10-second Captain location heartbeat.
 *
 * IMPORTANT:
 * - This store manages client-side location state.
 * - It does not make dispatch decisions.
 * - It does not calculate fares.
 * - It does not decide Captain eligibility.
 * - Authoritative location writes should use the trusted
 *   LocationService / Cloud Function boundary.
 */

import type { Unsubscribe } from "firebase/firestore";

/* -------------------------------------------------------------------------- */
/* CONTRACT CONSTANTS                                                         */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/**
 * MSD location heartbeat reference.
 */
export const LOCATION_HEARTBEAT_MS = 10_000;

/* -------------------------------------------------------------------------- */
/* CANONICAL STATUS TYPES                                                     */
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
/* LOCATION TYPES                                                             */
/* -------------------------------------------------------------------------- */

export interface CaptainCoordinates {
  latitude: number;

  longitude: number;
}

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
  | "PASSIVE"
  | "UNKNOWN";

/* -------------------------------------------------------------------------- */
/* STORE STATE                                                                */
/* -------------------------------------------------------------------------- */

export interface LocationStoreState {
  captainId: string | null;

  location: CaptainLocation | null;

  permission:
    LocationPermissionStatus;

  source: LocationSource;

  tracking: boolean;

  backgroundTracking: boolean;

  loading: boolean;

  initialized: boolean;

  connected: boolean;

  error: string | null;

  lastUpdatedAt: number | null;

  listener:
    Unsubscribe | null;
}

/* -------------------------------------------------------------------------- */
/* INITIAL STATE                                                              */
/* -------------------------------------------------------------------------- */

const initialState:
  LocationStoreState = {
    captainId: null,

    location: null,

    permission: "unknown",

    source: "UNKNOWN",

    tracking: false,

    backgroundTracking: false,

    loading: false,

    initialized: false,

    connected: false,

    error: null,

    lastUpdatedAt: null,

    listener: null,
  };

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let state:
  LocationStoreState = {
    ...initialState,
  };

/* -------------------------------------------------------------------------- */
/* SUBSCRIBERS                                                                */
/* -------------------------------------------------------------------------- */

type LocationStoreListener =
  (
    state: LocationStoreState,
  ) => void;

const listeners =
  new Set<LocationStoreListener>();

function notify(): void {
  const snapshot =
    getLocationStoreState();

  listeners.forEach(
    (listener) => {
      try {
        listener(snapshot);
      } catch {
        /*
         * A listener must never break
         * location-state updates.
         */
      }
    },
  );
}

/* -------------------------------------------------------------------------- */
/* STATE GETTER                                                               */
/* -------------------------------------------------------------------------- */

export function getLocationStoreState():
  LocationStoreState {
  return {
    ...state,

    location:
      state.location
        ? {
            ...state.location,
          }
        : null,
  };
}

/* -------------------------------------------------------------------------- */
/* SUBSCRIBE                                                                  */
/* -------------------------------------------------------------------------- */

export function subscribeToLocationStore(
  listener:
    LocationStoreListener,
): () => void {
  listeners.add(listener);

  listener(
    getLocationStoreState(),
  );

  return () => {
    listeners.delete(listener);
  };
}

/* -------------------------------------------------------------------------- */
/* VALIDATORS                                                                 */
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
  coordinates:
    CaptainCoordinates,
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
/* CAPTAIN ID                                                                 */
/* -------------------------------------------------------------------------- */

export function setLocationCaptainId(
  captainId: string,
): void {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  state = {
    ...state,

    captainId:
      captainId.trim(),

    initialized: true,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* PERMISSION                                                                */
/* -------------------------------------------------------------------------- */

export function setLocationPermission(
  permission:
    LocationPermissionStatus,
): void {
  state = {
    ...state,

    permission,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SOURCE                                                                     */
/* -------------------------------------------------------------------------- */

export function setLocationSource(
  source: LocationSource,
): void {
  state = {
    ...state,

    source,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* LOCATION VALIDATION                                                        */
/* -------------------------------------------------------------------------- */

function validateLocation(
  location:
    CaptainLocation,
): void {
  if (
    !location.captainId ||
    !location.captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  if (
    !isValidLatitude(
      location.latitude,
    )
  ) {
    throw new Error(
      "Invalid latitude.",
    );
  }

  if (
    !isValidLongitude(
      location.longitude,
    )
  ) {
    throw new Error(
      "Invalid longitude.",
    );
  }

  if (
    !Number.isFinite(
      location.accuracyMeters,
    ) ||
    location.accuracyMeters < 0
  ) {
    throw new Error(
      "accuracyMeters must be a non-negative number.",
    );
  }

  if (
    location.heading !==
      undefined
  ) {
    if (
      !Number.isFinite(
        location.heading,
      ) ||
      location.heading < 0 ||
      location.heading > 360
    ) {
      throw new Error(
        "heading must be between 0 and 360 degrees.",
      );
    }
  }

  if (
    location.speedKmh !==
      undefined
  ) {
    if (
      !Number.isFinite(
        location.speedKmh,
      ) ||
      location.speedKmh < 0
    ) {
      throw new Error(
        "speedKmh must be a non-negative number.",
      );
    }
  }

  if (
    !isOnlineStatus(
      location.onlineStatus,
    )
  ) {
    throw new Error(
      `Invalid onlineStatus: ${String(
        location.onlineStatus,
      )}`,
    );
  }

  if (
    !isAvailabilityStatus(
      location.availabilityStatus,
    )
  ) {
    throw new Error(
      `Invalid availabilityStatus: ${String(
        location.availabilityStatus,
      )}`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* SET LOCATION                                                               */
/* -------------------------------------------------------------------------- */

export function setCaptainLocation(
  location:
    CaptainLocation,
): void {
  validateLocation(
    location,
  );

  state = {
    ...state,

    captainId:
      location.captainId,

    location: {
      ...location,
    },

    initialized: true,

    connected: true,

    error: null,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE COORDINATES                                                         */
/* -------------------------------------------------------------------------- */

export function updateCoordinates(
  coordinates:
    CaptainCoordinates,
): void {
  if (
    !isValidCoordinates(
      coordinates,
    )
  ) {
    throw new Error(
      "Invalid Captain coordinates.",
    );
  }

  if (
    !state.location
  ) {
    state = {
      ...state,

      error:
        "Cannot update coordinates before the initial Captain location is available.",
    };

    notify();

    return;
  }

  state = {
    ...state,

    location: {
      ...state.location,

      latitude:
        coordinates.latitude,

      longitude:
        coordinates.longitude,
    },

    lastUpdatedAt:
      Date.now(),

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE ACCURACY                                                            */
/* -------------------------------------------------------------------------- */

export function updateAccuracy(
  accuracyMeters: number,
): void {
  if (
    !Number.isFinite(
      accuracyMeters,
    ) ||
    accuracyMeters < 0
  ) {
    throw new Error(
      "accuracyMeters must be a non-negative number.",
    );
  }

  if (
    !state.location
  ) {
    return;
  }

  state = {
    ...state,

    location: {
      ...state.location,

      accuracyMeters,
    },

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE HEADING                                                             */
/* -------------------------------------------------------------------------- */

export function updateHeading(
  heading: number | undefined,
): void {
  if (
    heading !== undefined &&
    (
      !Number.isFinite(
        heading,
      ) ||
      heading < 0 ||
      heading > 360
    )
  ) {
    throw new Error(
      "heading must be between 0 and 360 degrees.",
    );
  }

  if (
    !state.location
  ) {
    return;
  }

  const location =
    {
      ...state.location,
    };

  if (
    heading ===
    undefined
  ) {
    delete location.heading;
  } else {
    location.heading =
      heading;
  }

  state = {
    ...state,

    location,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE SPEED                                                               */
/* -------------------------------------------------------------------------- */

export function updateSpeed(
  speedKmh: number | undefined,
): void {
  if (
    speedKmh !== undefined &&
    (
      !Number.isFinite(
        speedKmh,
      ) ||
      speedKmh < 0
    )
  ) {
    throw new Error(
      "speedKmh must be a non-negative number.",
    );
  }

  if (
    !state.location
  ) {
    return;
  }

  const location =
    {
      ...state.location,
    };

  if (
    speedKmh ===
    undefined
  ) {
    delete location.speedKmh;
  } else {
    location.speedKmh =
      speedKmh;
  }

  state = {
    ...state,

    location,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE ONLINE STATUS                                                       */
/* -------------------------------------------------------------------------- */

export function updateOnlineStatus(
  onlineStatus:
    OnlineStatus,
): void {
  if (
    !isOnlineStatus(
      onlineStatus,
    )
  ) {
    throw new Error(
      `Invalid onlineStatus: ${String(
        onlineStatus,
      )}`,
    );
  }

  if (
    !state.location
  ) {
    return;
  }

  state = {
    ...state,

    location: {
      ...state.location,

      onlineStatus,
    },

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* UPDATE AVAILABILITY STATUS                                                 */
/* -------------------------------------------------------------------------- */

export function updateAvailabilityStatus(
  availabilityStatus:
    AvailabilityStatus,
): void {
  if (
    !isAvailabilityStatus(
      availabilityStatus,
    )
  ) {
    throw new Error(
      `Invalid availabilityStatus: ${String(
        availabilityStatus,
      )}`,
    );
  }

  if (
    !state.location
  ) {
    return;
  }

  state = {
    ...state,

    location: {
      ...state.location,

      availabilityStatus,
    },

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* START TRACKING                                                             */
/* -------------------------------------------------------------------------- */

export function startLocationTracking(): void {
  state = {
    ...state,

    tracking: true,

    loading: false,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* STOP TRACKING                                                              */
/* -------------------------------------------------------------------------- */

export function stopLocationTracking(): void {
  state = {
    ...state,

    tracking: false,

    backgroundTracking: false,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* BACKGROUND TRACKING                                                        */
/* -------------------------------------------------------------------------- */

export function setBackgroundTracking(
  enabled: boolean,
): void {
  state = {
    ...state,

    backgroundTracking:
      enabled,

    tracking:
      enabled
        ? true
        : state.tracking,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CONNECTED STATE                                                            */
/* -------------------------------------------------------------------------- */

export function setLocationConnected(
  connected: boolean,
): void {
  state = {
    ...state,

    connected,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* LOADING                                                                    */
/* -------------------------------------------------------------------------- */

export function setLocationLoading(
  loading: boolean,
): void {
  state = {
    ...state,

    loading,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* ERROR                                                                      */
/* -------------------------------------------------------------------------- */

export function setLocationError(
  error: unknown,
): void {
  const message =
    error instanceof Error
      ? error.message
      : String(error);

  state = {
    ...state,

    loading: false,

    error:
      message ||
      "Location operation failed.",
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CLEAR ERROR                                                                */
/* -------------------------------------------------------------------------- */

export function clearLocationError(): void {
  state = {
    ...state,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CURRENT LOCATION                                                           */
/* -------------------------------------------------------------------------- */

export function getCurrentLocation():
  CaptainLocation | null {
  return state.location
    ? {
        ...state.location,
      }
    : null;
}

/* -------------------------------------------------------------------------- */
/* CURRENT COORDINATES                                                        */
/* -------------------------------------------------------------------------- */

export function getCurrentCoordinates():
  CaptainCoordinates | null {
  if (
    !state.location
  ) {
    return null;
  }

  return {
    latitude:
      state.location.latitude,

    longitude:
      state.location.longitude,
  };
}

/* -------------------------------------------------------------------------- */
/* GET ACCURACY                                                               */
/* -------------------------------------------------------------------------- */

export function getAccuracyMeters():
  number | null {
  return (
    state.location
      ?.accuracyMeters ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* GET HEADING                                                                */
/* -------------------------------------------------------------------------- */

export function getHeading():
  number | undefined {
  return (
    state.location
      ?.heading
  );
}

/* -------------------------------------------------------------------------- */
/* GET SPEED                                                                  */
/* -------------------------------------------------------------------------- */

export function getSpeedKmh():
  number | undefined {
  return (
    state.location
      ?.speedKmh
  );
}

/* -------------------------------------------------------------------------- */
/* LOCATION AVAILABLE                                                         */
/* -------------------------------------------------------------------------- */

export function hasLocation(): boolean {
  return (
    state.location !==
    null
  );
}

/* -------------------------------------------------------------------------- */
/* LOCATION FRESHNESS                                                         */
/* -------------------------------------------------------------------------- */

export function getLocationAgeMs():
  number | null {
  if (
    !state.lastUpdatedAt
  ) {
    return null;
  }

  return (
    Date.now() -
    state.lastUpdatedAt
  );
}

export function isLocationFresh(
  maxAgeMs:
    number = LOCATION_HEARTBEAT_MS * 2,
): boolean {
  const age =
    getLocationAgeMs();

  if (
    age === null
  ) {
    return false;
  }

  return (
    age <= maxAgeMs
  );
}

/* -------------------------------------------------------------------------- */
/* LOCATION STALE                                                             */
/* -------------------------------------------------------------------------- */

export function isLocationStale(
  maxAgeMs:
    number = LOCATION_HEARTBEAT_MS * 2,
): boolean {
  return !isLocationFresh(
    maxAgeMs,
  );
}

/* -------------------------------------------------------------------------- */
/* LISTENER                                                                   */
/* -------------------------------------------------------------------------- */

export function setLocationListener(
  unsubscribe:
    Unsubscribe | null,
): void {
  if (
    state.listener &&
    state.listener !==
      unsubscribe
  ) {
    try {
      state.listener();
    } catch {
      // Ignore listener cleanup errors.
    }
  }

  state = {
    ...state,

    listener:
      unsubscribe,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CLEAR LISTENER                                                             */
/* -------------------------------------------------------------------------- */

export function clearLocationListener(): void {
  if (
    state.listener
  ) {
    try {
      state.listener();
    } catch {
      // Ignore cleanup errors.
    }
  }

  state = {
    ...state,

    listener: null,

    connected: false,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* RESET                                                                      */
/* -------------------------------------------------------------------------- */

export function resetLocationStore(): void {
  clearLocationListener();

  state = {
    ...initialState,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT STORE                                                              */
/* -------------------------------------------------------------------------- */

const locationStore = {
  getState:
    getLocationStoreState,

  subscribe:
    subscribeToLocationStore,

  setCaptainId:
    setLocationCaptainId,

  setPermission:
    setLocationPermission,

  setSource:
    setLocationSource,

  setLocation:
    setCaptainLocation,

  updateCoordinates,

  updateAccuracy,

  updateHeading,

  updateSpeed,

  updateOnlineStatus,

  updateAvailabilityStatus,

  startTracking:
    startLocationTracking,

  stopTracking:
    stopLocationTracking,

  setBackgroundTracking,

  setConnected:
    setLocationConnected,

  setLoading:
    setLocationLoading,

  setError:
    setLocationError,

  clearError:
    clearLocationError,

  getLocation:
    getCurrentLocation,

  getCoordinates:
    getCurrentCoordinates,

  getAccuracyMeters,

  getHeading,

  getSpeedKmh,

  hasLocation,

  getLocationAgeMs,

  isLocationFresh,

  isLocationStale,

  setListener:
    setLocationListener,

  clearListener:
    clearLocationListener,

  reset:
    resetLocationStore,
};

export default locationStore;