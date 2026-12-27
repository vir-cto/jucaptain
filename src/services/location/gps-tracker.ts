
// src/services/location/gps-tracker.ts

/**
 * JuCaptain GPS Tracker
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Track the Captain's current GPS position.
 * - Normalize browser/native Geolocation data.
 * - Provide realtime location samples to JuCaptain services.
 * - Support the approximately 10-second location heartbeat.
 *
 * Important:
 * - This service collects GPS information.
 * - It does not assign a Captain.
 * - It does not determine dispatch eligibility.
 * - It does not calculate authoritative fares.
 * - It does not create a new Firestore location schema.
 * - The canonical realtime location contract remains:
 *
 *   captain_locations/{captainId}
 *
 * Actual mobile background execution remains subject to
 * Android/iOS platform restrictions and permissions.
 */

import {
  updateCaptainLocation,
} from "@/services/firebase/firestore";

/* -------------------------------------------------------------------------- */
/* CONSTANTS                                                                  */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION =
  "1.0.0" as const;

export const APP_ID =
  "JuCaptain" as const;

/**
 * MSD references an approximately 10-second
 * Captain location heartbeat.
 */
export const DEFAULT_TRACKING_INTERVAL_MS =
  10_000;

export const MIN_TRACKING_INTERVAL_MS =
  5_000;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface GPSCoordinates {
  latitude: number;
  longitude: number;
}

export interface GPSSample
  extends GPSCoordinates {
  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  altitudeMeters?: number;

  timestamp: number;
}

export type GPSPermissionState =
  | "granted"
  | "denied"
  | "prompt"
  | "unknown";

export type CaptainOnlineStatus =
  | "ONLINE"
  | "OFFLINE";

export type CaptainAvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "BLOCKED";

export interface GPSTrackerOptions {
  captainId: string;

  intervalMs?: number;

  enableHighAccuracy?: boolean;

  maximumAgeMs?: number;

  timeoutMs?: number;

  onlineStatus?: CaptainOnlineStatus;

  availabilityStatus?: CaptainAvailabilityStatus;

  onLocation?: (
    location: GPSSample,
  ) => void;

  onError?: (
    error: Error,
  ) => void;
}

export interface GPSTrackerState {
  running: boolean;

  captainId: string | null;

  intervalMs: number;

  permission:
    | GPSPermissionState;

  lastLocation:
    | GPSSample
    | null;

  lastUpdateAt:
    | Date
    | null;

  lastError:
    | string
    | null;
}

export interface GPSTrackerStartResult {
  success: boolean;

  message: string;
}

export interface GPSTrackerStopResult {
  success: boolean;

  message: string;
}

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let watchId:
  | number
  | null = null;

let heartbeatTimer:
  | ReturnType<typeof setInterval>
  | null = null;

let trackerOptions:
  | GPSTrackerOptions
  | null = null;

let trackerState:
  GPSTrackerState = {
    running: false,

    captainId: null,

    intervalMs:
      DEFAULT_TRACKING_INTERVAL_MS,

    permission: "unknown",

    lastLocation: null,

    lastUpdateAt: null,

    lastError: null,
  };

/* -------------------------------------------------------------------------- */
/* ENVIRONMENT                                                                */
/* -------------------------------------------------------------------------- */

function isBrowser(): boolean {
  return (
    typeof window !==
      "undefined" &&
    typeof navigator !==
      "undefined"
  );
}

function hasGeolocation(): boolean {
  return (
    isBrowser() &&
    "geolocation" in
      navigator
  );
}

/* -------------------------------------------------------------------------- */
/* VALIDATION                                                                 */
/* -------------------------------------------------------------------------- */

function validateCaptainId(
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
}

function validateInterval(
  intervalMs: number,
): void {
  if (
    !Number.isFinite(
      intervalMs,
    )
  ) {
    throw new Error(
      "GPS tracking interval must be a valid number.",
    );
  }

  if (
    intervalMs <
    MIN_TRACKING_INTERVAL_MS
  ) {
    throw new Error(
      `GPS tracking interval must be at least ${MIN_TRACKING_INTERVAL_MS}ms.`,
    );
  }
}

function validateCoordinates(
  latitude: number,
  longitude: number,
): void {
  if (
    !Number.isFinite(
      latitude,
    ) ||
    !Number.isFinite(
      longitude,
    )
  ) {
    throw new Error(
      "Invalid GPS coordinates.",
    );
  }

  if (
    latitude < -90 ||
    latitude > 90
  ) {
    throw new Error(
      "Latitude must be between -90 and 90.",
    );
  }

  if (
    longitude < -180 ||
    longitude > 180
  ) {
    throw new Error(
      "Longitude must be between -180 and 180.",
    );
  }
}

/* -------------------------------------------------------------------------- */
/* GEOLOCATION ERROR                                                           */
/* -------------------------------------------------------------------------- */

function getPositionError(
  error: GeolocationPositionError,
): Error {
  switch (
    error.code
  ) {
    case error.PERMISSION_DENIED:
      return new Error(
        "Location permission was denied.",
      );

    case error.POSITION_UNAVAILABLE:
      return new Error(
        "GPS location is currently unavailable.",
      );

    case error.TIMEOUT:
      return new Error(
        "GPS location request timed out.",
      );

    default:
      return new Error(
        "Unable to retrieve GPS location.",
      );
  }
}

/* -------------------------------------------------------------------------- */
/* POSITION → GPS SAMPLE                                                       */
/* -------------------------------------------------------------------------- */

function convertPositionToSample(
  position: GeolocationPosition,
): GPSSample {
  const {
    latitude,
    longitude,
    accuracy,
    altitude,
    heading,
    speed,
  } = position.coords;

  validateCoordinates(
    latitude,
    longitude,
  );

  const sample: GPSSample = {
    latitude,

    longitude,

    accuracyMeters:
      Number.isFinite(
        accuracy,
      )
        ? accuracy
        : 0,

    timestamp:
      position.timestamp,
  };

  if (
    altitude !== null &&
    Number.isFinite(
      altitude,
    )
  ) {
    sample.altitudeMeters =
      altitude;
  }

  if (
    heading !== null &&
    Number.isFinite(
      heading,
    )
  ) {
    sample.heading =
      heading;
  }

  /*
   * Browser Geolocation speed is meters/second.
   * The shared Captain location contract uses speedKmh.
   */
  if (
    speed !== null &&
    Number.isFinite(
      speed,
    ) &&
    speed >= 0
  ) {
    sample.speedKmh =
      speed * 3.6;
  }

  return sample;
}

/* -------------------------------------------------------------------------- */
/* GET PERMISSION                                                             */
/* -------------------------------------------------------------------------- */

export async function getGPSPermissionState(): Promise<GPSPermissionState> {
  if (
    !isBrowser()
  ) {
    return "unknown";
  }

  if (
    !hasGeolocation()
  ) {
    return "denied";
  }

  if (
    !navigator.permissions
  ) {
    return "unknown";
  }

  try {
    const permission =
      await navigator.permissions.query(
        {
          name:
            "geolocation",
        },
      );

    return permission.state;
  } catch {
    return "unknown";
  }
}

/* -------------------------------------------------------------------------- */
/* REQUEST CURRENT GPS                                                        */
/* -------------------------------------------------------------------------- */

export async function getCurrentGPS(): Promise<GPSSample> {
  if (
    !isBrowser()
  ) {
    throw new Error(
      "GPS is unavailable outside a browser/native runtime.",
    );
  }

  if (
    !hasGeolocation()
  ) {
    throw new Error(
      "Geolocation is not supported by this device.",
    );
  }

  return new Promise(
    (
      resolve,
      reject,
    ) => {
      navigator.geolocation.getCurrentPosition(
        (
          position,
        ) => {
          try {
            const sample =
              convertPositionToSample(
                position,
              );

            trackerState = {
              ...trackerState,

              permission:
                "granted",

              lastLocation:
                sample,

              lastUpdateAt:
                new Date(
                  position.timestamp,
                ),

              lastError:
                null,
            };

            resolve(
              sample,
            );
          } catch (error) {
            reject(
              error,
            );
          }
        },

        (
          error,
        ) => {
          const normalized =
            getPositionError(
              error,
            );

          trackerState = {
            ...trackerState,

            permission:
              error.code ===
              error.PERMISSION_DENIED
                ? "denied"
                : trackerState.permission,

            lastError:
              normalized.message,
          };

          reject(
            normalized,
          );
        },

        {
          enableHighAccuracy:
            trackerOptions?.enableHighAccuracy ??
            true,

          maximumAge:
            trackerOptions?.maximumAgeMs ??
            5_000,

          timeout:
            trackerOptions?.timeoutMs ??
            15_000,
        },
      );
    },
  );
}

/* -------------------------------------------------------------------------- */
/* BUILD FIRESTORE LOCATION PAYLOAD                                           */
/* -------------------------------------------------------------------------- */

function buildLocationPayload(
  sample: GPSSample,
) {
  if (
    !trackerOptions
  ) {
    throw new Error(
      "GPS tracker has not been initialized.",
    );
  }

  return {
    latitude:
      sample.latitude,

    longitude:
      sample.longitude,

    accuracyMeters:
      sample.accuracyMeters,

    ...(sample.heading !==
    undefined
      ? {
          heading:
            sample.heading,
        }
      : {}),

    ...(sample.speedKmh !==
    undefined
      ? {
          speedKmh:
            sample.speedKmh,
        }
      : {}),

    onlineStatus:
      trackerOptions.onlineStatus ??
      "ONLINE",

    availabilityStatus:
      trackerOptions.availabilityStatus ??
      "AVAILABLE",

    updatedAt:
      new Date(
        sample.timestamp,
      ),
  };
}

/* -------------------------------------------------------------------------- */
/* SEND LOCATION                                                              */
/* -------------------------------------------------------------------------- */

async function publishLocation(
  sample: GPSSample,
): Promise<void> {
  if (
    !trackerOptions
  ) {
    return;
  }

  const payload =
    buildLocationPayload(
      sample,
    );

  await updateCaptainLocation(
    trackerOptions.captainId,
    payload,
  );

  trackerState = {
    ...trackerState,

    lastLocation:
      sample,

    lastUpdateAt:
      new Date(
        sample.timestamp,
      ),

    lastError:
      null,
  };

  trackerOptions.onLocation?.(
    sample,
  );
}

/* -------------------------------------------------------------------------- */
/* HANDLE POSITION                                                             */
/* -------------------------------------------------------------------------- */

async function handlePosition(
  position: GeolocationPosition,
): Promise<void> {
  try {
    const sample =
      convertPositionToSample(
        position,
      );

    trackerState = {
      ...trackerState,

      permission:
        "granted",

      lastLocation:
        sample,

      lastUpdateAt:
        new Date(
          sample.timestamp,
        ),

      lastError:
        null,
    };

    await publishLocation(
      sample,
    );
  } catch (error) {
    handleTrackerError(
      error,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* HANDLE ERROR                                                                */
/* -------------------------------------------------------------------------- */

function handleTrackerError(
  error: unknown,
): void {
  const normalized =
    error instanceof Error
      ? error
      : new Error(
          "GPS tracking failed.",
        );

  trackerState = {
    ...trackerState,

    lastError:
      normalized.message,
  };

  trackerOptions?.onError?.(
    normalized,
  );
}

/* -------------------------------------------------------------------------- */
/* START GEOLOCATION WATCH                                                    */
/* -------------------------------------------------------------------------- */

function startPositionWatch(): void {
  if (
    !hasGeolocation()
  ) {
    throw new Error(
      "Geolocation is not supported by this device.",
    );
  }

  if (
    watchId !== null
  ) {
    return;
  }

  watchId =
    navigator.geolocation.watchPosition(
      (
        position,
      ) => {
        void handlePosition(
          position,
        );
      },

      (
        error,
      ) => {
        handleTrackerError(
          getPositionError(
            error,
          ),
        );
      },

      {
        enableHighAccuracy:
          trackerOptions?.enableHighAccuracy ??
          true,

        maximumAge:
          trackerOptions?.maximumAgeMs ??
          5_000,

        timeout:
          trackerOptions?.timeoutMs ??
          15_000,
      },
    );
}

/* -------------------------------------------------------------------------- */
/* STOP GEOLOCATION WATCH                                                     */
/* -------------------------------------------------------------------------- */

function stopPositionWatch(): void {
  if (
    !isBrowser()
  ) {
    return;
  }

  if (
    watchId !== null
  ) {
    navigator.geolocation.clearWatch(
      watchId,
    );

    watchId = null;
  }
}

/* -------------------------------------------------------------------------- */
/* START HEARTBEAT                                                            */
/* -------------------------------------------------------------------------- */

function startHeartbeat(): void {
  if (
    heartbeatTimer !== null
  ) {
    return;
  }

  if (
    !trackerOptions
  ) {
    throw new Error(
      "GPS tracker options are not initialized.",
    );
  }

  heartbeatTimer =
    setInterval(
      async () => {
        try {
          const sample =
            await getCurrentGPS();

          await publishLocation(
            sample,
          );
        } catch (error) {
          handleTrackerError(
            error,
          );
        }
      },
      trackerOptions.intervalMs ??
        DEFAULT_TRACKING_INTERVAL_MS,
    );
}

/* -------------------------------------------------------------------------- */
/* STOP HEARTBEAT                                                             */
/* -------------------------------------------------------------------------- */

function stopHeartbeat(): void {
  if (
    heartbeatTimer !== null
  ) {
    clearInterval(
      heartbeatTimer,
    );

    heartbeatTimer =
      null;
  }
}

/* -------------------------------------------------------------------------- */
/* START GPS TRACKER                                                          */
/* -------------------------------------------------------------------------- */

export async function startGPSTracker(
  options: GPSTrackerOptions,
): Promise<GPSTrackerStartResult> {
  try {
    validateCaptainId(
      options.captainId,
    );

    const intervalMs =
      options.intervalMs ??
      DEFAULT_TRACKING_INTERVAL_MS;

    validateInterval(
      intervalMs,
    );

    if (
      !isBrowser()
    ) {
      return {
        success: false,

        message:
          "GPS tracking is unavailable in the current runtime.",
      };
    }

    if (
      !hasGeolocation()
    ) {
      return {
        success: false,

        message:
          "Geolocation is not supported by this device.",
      };
    }

    if (
      trackerState.running
    ) {
      if (
        trackerState.captainId ===
        options.captainId
      ) {
        return {
          success: true,

          message:
            "GPS tracker is already running.",
        };
      }

      await stopGPSTracker();
    }

    trackerOptions = {
      ...options,

      intervalMs,
    };

    const permission =
      await getGPSPermissionState();

    trackerState = {
      running: true,

      captainId:
        options.captainId,

      intervalMs,

      permission,

      lastLocation: null,

      lastUpdateAt: null,

      lastError: null,
    };

    /*
     * Start continuous device location updates.
     */
    startPositionWatch();

    /*
     * Start the MSD-aligned approximately
     * 10-second heartbeat.
     */
    startHeartbeat();

    /*
     * Obtain and publish the first location immediately.
     */
    try {
      const initial =
        await getCurrentGPS();

      await publishLocation(
        initial,
      );
    } catch (error) {
      handleTrackerError(
        error,
      );
    }

    return {
      success: true,

      message:
        "Captain GPS tracker started successfully.",
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to start GPS tracker.";

    trackerState = {
      ...trackerState,

      running: false,

      lastError:
        message,
    };

    return {
      success: false,

      message,
    };
  }
}

/* -------------------------------------------------------------------------- */
/* STOP GPS TRACKER                                                           */
/* -------------------------------------------------------------------------- */

export async function stopGPSTracker(): Promise<GPSTrackerStopResult> {
  try {
    stopPositionWatch();

    stopHeartbeat();

    trackerOptions =
      null;

    trackerState = {
      running: false,

      captainId: null,

      intervalMs:
        DEFAULT_TRACKING_INTERVAL_MS,

      permission:
        trackerState.permission,

      lastLocation:
        trackerState.lastLocation,

      lastUpdateAt:
        trackerState.lastUpdateAt,

      lastError: null,
    };

    return {
      success: true,

      message:
        "Captain GPS tracker stopped successfully.",
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to stop GPS tracker.";

    return {
      success: false,

      message,
    };
  }
}

/* -------------------------------------------------------------------------- */
/* PAUSE                                                                      */
/* -------------------------------------------------------------------------- */

export function pauseGPSTracker(): void {
  stopPositionWatch();

  stopHeartbeat();

  trackerState = {
    ...trackerState,

    running: false,
  };
}

/* -------------------------------------------------------------------------- */
/* RESUME                                                                     */
/* -------------------------------------------------------------------------- */

export async function resumeGPSTracker(): Promise<GPSTrackerStartResult> {
  if (
    !trackerOptions
  ) {
    return {
      success: false,

      message:
        "No previous GPS tracker configuration is available.",
    };
  }

  return startGPSTracker(
    trackerOptions,
  );
}

/* -------------------------------------------------------------------------- */
/* UPDATE STATUS                                                              */
/* -------------------------------------------------------------------------- */

export function updateGPSTrackerStatus(
  onlineStatus: CaptainOnlineStatus,
  availabilityStatus: CaptainAvailabilityStatus,
): void {
  if (
    !trackerOptions
  ) {
    return;
  }

  trackerOptions = {
    ...trackerOptions,

    onlineStatus,

    availabilityStatus,
  };
}

/* -------------------------------------------------------------------------- */
/* STATE                                                                       */
/* -------------------------------------------------------------------------- */

export function getGPSTrackerState(): GPSTrackerState {
  return {
    ...trackerState,
  };
}

/* -------------------------------------------------------------------------- */
/* RUNNING                                                                     */
/* -------------------------------------------------------------------------- */

export function isGPSTrackerRunning(): boolean {
  return trackerState.running;
}

/* -------------------------------------------------------------------------- */
/* LAST LOCATION                                                              */
/* -------------------------------------------------------------------------- */

export function getLastGPSLocation():
  | GPSSample
  | null {
  return trackerState.lastLocation;
}

/* -------------------------------------------------------------------------- */
/* LAST UPDATE                                                                */
/* -------------------------------------------------------------------------- */

export function getLastGPSUpdateTime():
  | Date
  | null {
  return trackerState.lastUpdateAt;
}

/* -------------------------------------------------------------------------- */
/* TRACKING INTERVAL                                                          */
/* -------------------------------------------------------------------------- */

export function getGPSTrackingInterval(): number {
  return trackerState.intervalMs;
}

/* -------------------------------------------------------------------------- */
/* CLEANUP                                                                    */
/* -------------------------------------------------------------------------- */

export async function disposeGPSTracker(): Promise<void> {
  await stopGPSTracker();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const gpsTrackerService = {
  startGPSTracker,

  stopGPSTracker,

  pauseGPSTracker,

  resumeGPSTracker,

  getCurrentGPS,

  getGPSPermissionState,

  updateGPSTrackerStatus,

  getGPSTrackerState,

  isGPSTrackerRunning,

  getLastGPSLocation,

  getLastGPSUpdateTime,

  getGPSTrackingInterval,

  disposeGPSTracker,
};

export default gpsTrackerService;

