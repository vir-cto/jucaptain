
// // src/services/location/background-location.ts

// /**
//  * JuCaptain Background Location Service
//  *
//  * MSD_VERSION: 1.0.0
//  * CONTRACT_VERSION: 1.0.0
//  * APP_ID: JuCaptain
//  *
//  * MSD reference:
//  * - Captain realtime location contract
//  * - captain_locations/{captainId}
//  * - Approximate 10-second Captain location heartbeat
//  *
//  * Important:
//  * - This service collects location from the Captain device.
//  * - It does NOT decide Captain assignment or dispatch eligibility.
//  * - It does NOT calculate fares.
//  * - It does NOT modify ERP-authoritative state.
//  * - Actual background execution is subject to Android/iOS OS limitations,
//  *   permissions, battery policies and Capacitor/native configuration.
//  */

// import {
//   updateCaptainLocation,
// } from "@/services/firebase/firestore";

// /* -------------------------------------------------------------------------- */
// /* CONSTANTS                                                                  */
// /* -------------------------------------------------------------------------- */

// export const MSD_VERSION = "1.0.0" as const;

// export const CONTRACT_VERSION = "1.0.0" as const;

// export const APP_ID = "JuCaptain" as const;

// export const DEFAULT_LOCATION_HEARTBEAT_MS =
//   10_000;

// export const MIN_LOCATION_HEARTBEAT_MS =
//   5_000;

// /* -------------------------------------------------------------------------- */
// /* TYPES                                                                      */
// /* -------------------------------------------------------------------------- */

// export interface BackgroundLocationCoordinates {
//   latitude: number;
//   longitude: number;
// }

// export interface BackgroundLocationSample
//   extends BackgroundLocationCoordinates {
//   accuracyMeters: number;
//   heading?: number;
//   speedKmh?: number;
//   timestamp: number;
// }

// export type CaptainOnlineStatus =
//   | "ONLINE"
//   | "OFFLINE";

// export type CaptainAvailabilityStatus =
//   | "AVAILABLE"
//   | "BUSY"
//   | "BLOCKED";

// export interface CaptainLocationHeartbeat {
//   captainId: string;

//   latitude: number;
//   longitude: number;

//   accuracyMeters: number;

//   heading?: number;

//   speedKmh?: number;

//   onlineStatus: CaptainOnlineStatus;

//   availabilityStatus: CaptainAvailabilityStatus;

//   updatedAt: Date;
// }

// export interface BackgroundLocationOptions {
//   captainId: string;

//   heartbeatMs?: number;

//   onlineStatus?: CaptainOnlineStatus;

//   availabilityStatus?: CaptainAvailabilityStatus;

//   enableHighAccuracy?: boolean;

//   maximumAgeMs?: number;

//   timeoutMs?: number;

//   onLocation?: (
//     location: BackgroundLocationSample,
//   ) => void;

//   onError?: (
//     error: Error,
//   ) => void;
// }

// export interface BackgroundLocationState {
//   running: boolean;

//   captainId: string | null;

//   heartbeatMs: number;

//   lastLocation:
//     | BackgroundLocationSample
//     | null;

//   lastSentAt:
//     | Date
//     | null;

//   lastError:
//     | string
//     | null;
// }

// export interface BackgroundLocationStartResult {
//   success: boolean;

//   message: string;
// }

// export interface BackgroundLocationStopResult {
//   success: boolean;

//   message: string;
// }

// /* -------------------------------------------------------------------------- */
// /* INTERNAL STATE                                                             */
// /* -------------------------------------------------------------------------- */

// let watchId:
//   | number
//   | null = null;

// let heartbeatTimer:
//   | ReturnType<typeof setInterval>
//   | null = null;

// let currentOptions:
//   | BackgroundLocationOptions
//   | null = null;

// let currentState:
//   BackgroundLocationState = {
//     running: false,

//     captainId: null,

//     heartbeatMs:
//       DEFAULT_LOCATION_HEARTBEAT_MS,

//     lastLocation: null,

//     lastSentAt: null,

//     lastError: null,
//   };

// /* -------------------------------------------------------------------------- */
// /* ENVIRONMENT CHECK                                                          */
// /* -------------------------------------------------------------------------- */

// function isBrowser(): boolean {
//   return (
//     typeof window !== "undefined" &&
//     typeof navigator !== "undefined" &&
//     typeof navigator.geolocation !==
//       "undefined"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* VALIDATION                                                                 */
// /* -------------------------------------------------------------------------- */

// function validateCaptainId(
//   captainId: string,
// ): void {
//   if (
//     !captainId ||
//     !captainId.trim()
//   ) {
//     throw new Error(
//       "captainId is required.",
//     );
//   }
// }

// function validateHeartbeat(
//   heartbeatMs: number,
// ): void {
//   if (
//     !Number.isFinite(
//       heartbeatMs,
//     )
//   ) {
//     throw new Error(
//       "heartbeatMs must be a valid number.",
//     );
//   }

//   if (
//     heartbeatMs <
//     MIN_LOCATION_HEARTBEAT_MS
//   ) {
//     throw new Error(
//       `heartbeatMs must be at least ${MIN_LOCATION_HEARTBEAT_MS}ms.`,
//     );
//   }
// }

// function validateCoordinates(
//   latitude: number,
//   longitude: number,
// ): void {
//   if (
//     !Number.isFinite(
//       latitude,
//     ) ||
//     !Number.isFinite(
//       longitude,
//     )
//   ) {
//     throw new Error(
//       "Invalid Captain GPS coordinates.",
//     );
//   }

//   if (
//     latitude < -90 ||
//     latitude > 90
//   ) {
//     throw new Error(
//       "Latitude must be between -90 and 90.",
//     );
//   }

//   if (
//     longitude < -180 ||
//     longitude > 180
//   ) {
//     throw new Error(
//       "Longitude must be between -180 and 180.",
//     );
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* GEOLOCATION ERROR                                                          */
// /* -------------------------------------------------------------------------- */

// function getGeolocationErrorMessage(
//   error: GeolocationPositionError,
// ): string {
//   switch (
//     error.code
//   ) {
//     case error.PERMISSION_DENIED:
//       return "Location permission was denied.";

//     case error.POSITION_UNAVAILABLE:
//       return "Captain location is currently unavailable.";

//     case error.TIMEOUT:
//       return "Captain location request timed out.";

//     default:
//       return "Unable to obtain Captain location.";
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* CONVERT GEOLOCATION POSITION                                               */
// /* -------------------------------------------------------------------------- */

// function convertPosition(
//   position: GeolocationPosition,
// ): BackgroundLocationSample {
//   const {
//     latitude,
//     longitude,
//     accuracy,
//     heading,
//     speed,
//   } = position.coords;

//   validateCoordinates(
//     latitude,
//     longitude,
//   );

//   const location: BackgroundLocationSample =
//     {
//       latitude,

//       longitude,

//       accuracyMeters:
//         Number.isFinite(
//           accuracy,
//         )
//           ? accuracy
//           : 0,

//       timestamp:
//         position.timestamp,
//     };

//   if (
//     heading !== null &&
//     Number.isFinite(
//       heading,
//     )
//   ) {
//     location.heading =
//       heading;
//   }

//   if (
//     speed !== null &&
//     Number.isFinite(
//       speed,
//     ) &&
//     speed >= 0
//   ) {
//     /*
//      * Browser Geolocation speed is meters/second.
//      * The MSD location contract uses speedKmh.
//      */
//     location.speedKmh =
//       speed * 3.6;
//   }

//   return location;
// }

// /* -------------------------------------------------------------------------- */
// /* GET CURRENT LOCATION                                                       */
// /* -------------------------------------------------------------------------- */

// export async function getCurrentLocation(): Promise<
//   BackgroundLocationSample
// > {
//   if (!isBrowser()) {
//     throw new Error(
//       "Geolocation is only available in a browser/native runtime.",
//     );
//   }

//   return new Promise(
//     (
//       resolve,
//       reject,
//     ) => {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           try {
//             resolve(
//               convertPosition(
//                 position,
//               ),
//             );
//           } catch (error) {
//             reject(
//               error,
//             );
//           }
//         },

//         (error) => {
//           reject(
//             new Error(
//               getGeolocationErrorMessage(
//                 error,
//               ),
//             ),
//           );
//         },

//         {
//           enableHighAccuracy:
//             true,

//           maximumAge:
//             5_000,

//           timeout:
//             15_000,
//         },
//       );
//     },
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* BUILD HEARTBEAT                                                            */
// /* -------------------------------------------------------------------------- */

// function buildHeartbeat(
//   location: BackgroundLocationSample,
//   options: BackgroundLocationOptions,
// ): CaptainLocationHeartbeat {
//   validateCaptainId(
//     options.captainId,
//   );

//   return {
//     captainId:
//       options.captainId,

//     latitude:
//       location.latitude,

//     longitude:
//       location.longitude,

//     accuracyMeters:
//       location.accuracyMeters,

//     ...(location.heading !==
//     undefined
//       ? {
//           heading:
//             location.heading,
//         }
//       : {}),

//     ...(location.speedKmh !==
//     undefined
//       ? {
//           speedKmh:
//             location.speedKmh,
//         }
//       : {}),

//     onlineStatus:
//       options.onlineStatus ??
//       "ONLINE",

//     availabilityStatus:
//       options.availabilityStatus ??
//       "AVAILABLE",

//     updatedAt:
//       new Date(),
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* SEND LOCATION TO FIRESTORE SERVICE                                         */
// /* -------------------------------------------------------------------------- */

// /**
//  * Sends the latest location through the application's Firestore service.
//  *
//  * The Firestore service owns the canonical captain_locations structure.
//  */
// async function sendLocationHeartbeat(
//   location: BackgroundLocationSample,
// ): Promise<void> {
//   if (!currentOptions) {
//     return;
//   }

//   const heartbeat =
//     buildHeartbeat(
//       location,
//       currentOptions,
//     );

//   await updateCaptainLocation(
//     currentOptions.captainId,
//     {
//       latitude:
//         heartbeat.latitude,

//       longitude:
//         heartbeat.longitude,

//       accuracyMeters:
//         heartbeat.accuracyMeters,

//       ...(heartbeat.heading !==
//       undefined
//         ? {
//             heading:
//               heartbeat.heading,
//           }
//         : {}),

//       ...(heartbeat.speedKmh !==
//       undefined
//         ? {
//             speedKmh:
//               heartbeat.speedKmh,
//           }
//         : {}),

//       onlineStatus:
//         heartbeat.onlineStatus,

//       availabilityStatus:
//         heartbeat.availabilityStatus,

      
//     },
//   );

//   currentState = {
//     ...currentState,

//     lastLocation:
//       location,

//     lastSentAt:
//       new Date(),

//     lastError:
//       null,
//   };

//   currentOptions.onLocation?.(
//     location,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* LOCATION SUCCESS                                                           */
// /* -------------------------------------------------------------------------- */

// async function handleLocationSuccess(
//   position: GeolocationPosition,
// ): Promise<void> {
//   try {
//     const location =
//       convertPosition(
//         position,
//       );

//     currentState = {
//       ...currentState,

//       lastLocation:
//         location,

//       lastError:
//         null,
//     };

//     await sendLocationHeartbeat(
//       location,
//     );
//   } catch (error) {
//     handleLocationError(
//       error,
//     );
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* LOCATION ERROR                                                             */
// /* -------------------------------------------------------------------------- */

// function handleLocationError(
//   error: unknown,
// ): void {
//   const normalizedError =
//     error instanceof Error
//       ? error
//       : new Error(
//           "Unable to update Captain location.",
//         );

//   currentState = {
//     ...currentState,

//     lastError:
//       normalizedError.message,
//   };

//   currentOptions?.onError?.(
//     normalizedError,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* START GEOLOCATION WATCH                                                    */
// /* -------------------------------------------------------------------------- */

// function startGeolocationWatch(): void {
//   if (!isBrowser()) {
//     throw new Error(
//       "Geolocation is unavailable in this runtime.",
//     );
//   }

//   if (
//     watchId !== null
//   ) {
//     return;
//   }

//   if (!currentOptions) {
//     throw new Error(
//       "Background location options are not initialized.",
//     );
//   }

//   watchId =
//     navigator.geolocation.watchPosition(
//       (
//         position,
//       ) => {
//         void handleLocationSuccess(
//           position,
//         );
//       },

//       (
//         error,
//       ) => {
//         handleLocationError(
//           new Error(
//             getGeolocationErrorMessage(
//               error,
//             ),
//           ),
//         );
//       },

//       {
//         enableHighAccuracy:
//           currentOptions.enableHighAccuracy ??
//           true,

//         maximumAge:
//           currentOptions.maximumAgeMs ??
//           5_000,

//         timeout:
//           currentOptions.timeoutMs ??
//           15_000,
//       },
//     );
// }

// /* -------------------------------------------------------------------------- */
// /* STOP GEOLOCATION WATCH                                                     */
// /* -------------------------------------------------------------------------- */

// function stopGeolocationWatch(): void {
//   if (
//     !isBrowser()
//   ) {
//     return;
//   }

//   if (
//     watchId !== null
//   ) {
//     navigator.geolocation.clearWatch(
//       watchId,
//     );

//     watchId = null;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* HEARTBEAT TIMER                                                            */
// /* -------------------------------------------------------------------------- */

// /**
//  * The watchPosition callback provides realtime browser/native updates.
//  *
//  * The 10-second heartbeat ensures that the canonical location document
//  * is refreshed at approximately the MSD-specified interval.
//  */
// function startHeartbeatTimer(): void {
//   if (
//     heartbeatTimer !== null
//   ) {
//     return;
//   }

//   if (!currentOptions) {
//     throw new Error(
//       "Background location options are not initialized.",
//     );
//   }

//   heartbeatTimer =
//     setInterval(
//       async () => {
//         try {
//           const location =
//             await getCurrentLocation();

//           await sendLocationHeartbeat(
//             location,
//           );
//         } catch (error) {
//           handleLocationError(
//             error,
//           );
//         }
//       },
//       currentOptions.heartbeatMs,
//     );
// }

// /* -------------------------------------------------------------------------- */
// /* STOP HEARTBEAT TIMER                                                       */
// /* -------------------------------------------------------------------------- */

// function stopHeartbeatTimer(): void {
//   if (
//     heartbeatTimer !== null
//   ) {
//     clearInterval(
//       heartbeatTimer,
//     );

//     heartbeatTimer =
//       null;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* START BACKGROUND LOCATION                                                  */
// /* -------------------------------------------------------------------------- */

// export async function startBackgroundLocation(
//   options: BackgroundLocationOptions,
// ): Promise<BackgroundLocationStartResult> {
//   try {
//     validateCaptainId(
//       options.captainId,
//     );

//     const heartbeatMs =
//       options.heartbeatMs ??
//       DEFAULT_LOCATION_HEARTBEAT_MS;

//     validateHeartbeat(
//       heartbeatMs,
//     );

//     if (!isBrowser()) {
//       return {
//         success: false,

//         message:
//           "Location services are unavailable in the current runtime.",
//       };
//     }

//     if (
//       currentState.running
//     ) {
//       if (
//         currentState.captainId ===
//         options.captainId
//       ) {
//         return {
//           success: true,

//           message:
//             "Background location is already running.",
//         };
//       }

//       await stopBackgroundLocation();
//     }

//     currentOptions = {
//       ...options,

//       heartbeatMs,
//     };

//     currentState = {
//       running: true,

//       captainId:
//         options.captainId,

//       heartbeatMs,

//       lastLocation: null,

//       lastSentAt: null,

//       lastError: null,
//     };

//     /*
//      * Start continuous location observation.
//      */
//     startGeolocationWatch();

//     /*
//      * Start approximately 10-second heartbeat.
//      */
//     startHeartbeatTimer();

//     /*
//      * Send the first location immediately instead of waiting
//      * for the first heartbeat interval.
//      */
//     try {
//       const initialLocation =
//         await getCurrentLocation();

//       await sendLocationHeartbeat(
//         initialLocation,
//       );
//     } catch (error) {
//       handleLocationError(
//         error,
//       );
//     }

//     return {
//       success: true,

//       message:
//         "Captain background location service started.",
//     };
//   } catch (error) {
//     const message =
//       error instanceof Error
//         ? error.message
//         : "Unable to start background location.";

//     currentState = {
//       ...currentState,

//       running: false,

//       lastError:
//         message,
//     };

//     return {
//       success: false,

//       message,
//     };
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* STOP BACKGROUND LOCATION                                                   */
// /* -------------------------------------------------------------------------- */

// export async function stopBackgroundLocation(): Promise<BackgroundLocationStopResult> {
//   try {
//     stopGeolocationWatch();

//     stopHeartbeatTimer();

//     currentOptions =
//       null;

//     currentState = {
//       running: false,

//       captainId: null,

//       heartbeatMs:
//         DEFAULT_LOCATION_HEARTBEAT_MS,

//       lastLocation:
//         currentState.lastLocation,

//       lastSentAt:
//         currentState.lastSentAt,

//       lastError: null,
//     };

//     return {
//       success: true,

//       message:
//         "Captain background location service stopped.",
//     };
//   } catch (error) {
//     const message =
//       error instanceof Error
//         ? error.message
//         : "Unable to stop background location.";

//     return {
//       success: false,

//       message,
//     };
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* PAUSE LOCATION                                                             */
// /* -------------------------------------------------------------------------- */

// export function pauseBackgroundLocation(): void {
//   stopGeolocationWatch();

//   stopHeartbeatTimer();

//   currentState = {
//     ...currentState,

//     running: false,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* RESUME LOCATION                                                            */
// /* -------------------------------------------------------------------------- */

// export async function resumeBackgroundLocation(): Promise<BackgroundLocationStartResult> {
//   if (!currentOptions) {
//     return {
//       success: false,

//       message:
//         "No Captain location configuration is available to resume.",
//     };
//   }

//   return startBackgroundLocation(
//     currentOptions,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* UPDATE OPERATIONAL STATUS                                                  */
// /* -------------------------------------------------------------------------- */

// /**
//  * Updates the status values used by the heartbeat.
//  *
//  * These values must ultimately remain consistent with the authoritative
//  * Captain operational state. This helper only updates the values that the
//  * location heartbeat sends.
//  */
// export function setLocationOperationalStatus(
//   onlineStatus: CaptainOnlineStatus,
//   availabilityStatus: CaptainAvailabilityStatus,
// ): void {
//   if (!currentOptions) {
//     return;
//   }

//   currentOptions = {
//     ...currentOptions,

//     onlineStatus,

//     availabilityStatus,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* GET SERVICE STATE                                                          */
// /* -------------------------------------------------------------------------- */

// export function getBackgroundLocationState(): BackgroundLocationState {
//   return {
//     ...currentState,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* IS RUNNING                                                                 */
// /* -------------------------------------------------------------------------- */

// export function isBackgroundLocationRunning(): boolean {
//   return currentState.running;
// }

// /* -------------------------------------------------------------------------- */
// /* GET LAST LOCATION                                                          */
// /* -------------------------------------------------------------------------- */

// export function getLastCaptainLocation():
//   | BackgroundLocationSample
//   | null {
//   return currentState.lastLocation;
// }

// /* -------------------------------------------------------------------------- */
// /* GET LAST SENT TIME                                                          */
// /* -------------------------------------------------------------------------- */

// export function getLastLocationSentAt():
//   | Date
//   | null {
//   return currentState.lastSentAt;
// }

// /* -------------------------------------------------------------------------- */
// /* LOCATION PERMISSION                                                        */
// /* -------------------------------------------------------------------------- */

// export async function requestLocationPermission(): Promise<boolean> {
//   if (!isBrowser()) {
//     return false;
//   }

//   try {
//     await getCurrentLocation();

//     return true;
//   } catch (error) {
//     handleLocationError(
//       error,
//     );

//     return false;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* CLEANUP                                                                    */
// /* -------------------------------------------------------------------------- */

// export async function disposeBackgroundLocation(): Promise<void> {
//   await stopBackgroundLocation();
// }

// /* -------------------------------------------------------------------------- */
// /* DEFAULT EXPORT                                                             */
// /* -------------------------------------------------------------------------- */

// const backgroundLocationService = {
//   startBackgroundLocation,

//   stopBackgroundLocation,

//   pauseBackgroundLocation,

//   resumeBackgroundLocation,

//   setLocationOperationalStatus,

//   getBackgroundLocationState,

//   isBackgroundLocationRunning,

//   getLastCaptainLocation,

//   getLastLocationSentAt,

//   getCurrentLocation,

//   requestLocationPermission,

//   disposeBackgroundLocation,
// };

// export default backgroundLocationService;


// src/services/location/background-location.ts

/**
 * JuCaptain Background Location Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * MSD reference:
 * - Captain realtime location contract
 * - captain_locations/{captainId}
 * - Approximate 10-second Captain location heartbeat
 *
 * Important:
 * - This service collects location from the Captain device.
 * - It does NOT decide Captain assignment or dispatch eligibility.
 * - It does NOT calculate fares.
 * - It does NOT modify ERP-authoritative state.
 * - Browser / mobile-web cannot guarantee true background tracking when
 *   the tab is suspended. Native Capacitor plugins are required for that.
 */

import { updateCaptainLocation } from "@/services/firebase/firestore";

/* -------------------------------------------------------------------------- */
/* CONSTANTS                                                                  */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

export const DEFAULT_LOCATION_HEARTBEAT_MS = 10_000;
export const MIN_LOCATION_HEARTBEAT_MS = 5_000;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface BackgroundLocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface BackgroundLocationSample
  extends BackgroundLocationCoordinates {
  accuracyMeters: number;
  heading?: number;
  speedKmh?: number;
  timestamp: number;
}

export type CaptainOnlineStatus = "ONLINE" | "OFFLINE";

export type CaptainAvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "BLOCKED";

export interface CaptainLocationHeartbeat {
  captainId: string;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  heading?: number;
  speedKmh?: number;
  onlineStatus: CaptainOnlineStatus;
  availabilityStatus: CaptainAvailabilityStatus;
  updatedAt: Date;
}

export interface BackgroundLocationOptions {
  captainId: string;
  heartbeatMs?: number;
  onlineStatus?: CaptainOnlineStatus;
  availabilityStatus?: CaptainAvailabilityStatus;
  enableHighAccuracy?: boolean;
  maximumAgeMs?: number;
  timeoutMs?: number;
  onLocation?: (location: BackgroundLocationSample) => void;
  onError?: (error: Error) => void;
}

export interface BackgroundLocationState {
  running: boolean;
  captainId: string | null;
  heartbeatMs: number;
  lastLocation: BackgroundLocationSample | null;
  lastSentAt: Date | null;
  lastError: string | null;
}

export interface BackgroundLocationStartResult {
  success: boolean;
  message: string;
}

export interface BackgroundLocationStopResult {
  success: boolean;
  message: string;
}

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let watchId: number | null = null;
let heartbeatTimer: ReturnType<typeof setInterval> | null = null;
let currentOptions: BackgroundLocationOptions | null = null;

let currentState: BackgroundLocationState = {
  running: false,
  captainId: null,
  heartbeatMs: DEFAULT_LOCATION_HEARTBEAT_MS,
  lastLocation: null,
  lastSentAt: null,
  lastError: null,
};

/* -------------------------------------------------------------------------- */
/* ENVIRONMENT CHECK                                                          */
/* -------------------------------------------------------------------------- */

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof navigator !== "undefined" &&
    typeof navigator.geolocation !== "undefined"
  );
}

/* -------------------------------------------------------------------------- */
/* VALIDATION                                                                 */
/* -------------------------------------------------------------------------- */

function validateCaptainId(captainId: string): void {
  if (!captainId || !captainId.trim()) {
    throw new Error("captainId is required.");
  }
}

function validateHeartbeat(heartbeatMs: number): void {
  if (!Number.isFinite(heartbeatMs)) {
    throw new Error("heartbeatMs must be a valid number.");
  }
  if (heartbeatMs < MIN_LOCATION_HEARTBEAT_MS) {
    throw new Error(
      `heartbeatMs must be at least ${MIN_LOCATION_HEARTBEAT_MS}ms.`,
    );
  }
}

function validateCoordinates(latitude: number, longitude: number): void {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
    throw new Error("Invalid Captain GPS coordinates.");
  }
  if (latitude < -90 || latitude > 90) {
    throw new Error("Latitude must be between -90 and 90.");
  }
  if (longitude < -180 || longitude > 180) {
    throw new Error("Longitude must be between -180 and 180.");
  }
}

/* -------------------------------------------------------------------------- */
/* GEOLOCATION ERROR                                                          */
/* -------------------------------------------------------------------------- */

function getGeolocationErrorMessage(
  error: GeolocationPositionError,
): string {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Location permission was denied.";
    case error.POSITION_UNAVAILABLE:
      return "Captain location is currently unavailable.";
    case error.TIMEOUT:
      return "Captain location request timed out.";
    default:
      return "Unable to obtain Captain location.";
  }
}

/* -------------------------------------------------------------------------- */
/* CONVERT GEOLOCATION POSITION                                               */
/* -------------------------------------------------------------------------- */

function convertPosition(
  position: GeolocationPosition,
): BackgroundLocationSample {
  const { latitude, longitude, accuracy, heading, speed } =
    position.coords;

  validateCoordinates(latitude, longitude);

  const location: BackgroundLocationSample = {
    latitude,
    longitude,
    accuracyMeters: Number.isFinite(accuracy) ? accuracy : 0,
    timestamp: position.timestamp,
  };

  if (heading !== null && Number.isFinite(heading)) {
    location.heading = heading;
  }

  if (speed !== null && Number.isFinite(speed) && speed >= 0) {
    // Browser Geolocation speed is m/s; contract uses km/h
    location.speedKmh = speed * 3.6;
  }

  return location;
}

/* -------------------------------------------------------------------------- */
/* GET CURRENT LOCATION                                                       */
/* -------------------------------------------------------------------------- */

export async function getCurrentLocation(): Promise<BackgroundLocationSample> {
  if (!isBrowser()) {
    throw new Error(
      "Geolocation is only available in a browser/native runtime.",
    );
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        try {
          resolve(convertPosition(position));
        } catch (error) {
          reject(error);
        }
      },
      (error) => {
        reject(new Error(getGeolocationErrorMessage(error)));
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5_000,
        timeout: 15_000,
      },
    );
  });
}

/* -------------------------------------------------------------------------- */
/* BUILD HEARTBEAT                                                            */
/* -------------------------------------------------------------------------- */

function buildHeartbeat(
  location: BackgroundLocationSample,
  options: BackgroundLocationOptions,
): CaptainLocationHeartbeat {
  validateCaptainId(options.captainId);

  return {
    captainId: options.captainId,
    latitude: location.latitude,
    longitude: location.longitude,
    accuracyMeters: location.accuracyMeters,
    ...(location.heading !== undefined ? { heading: location.heading } : {}),
    ...(location.speedKmh !== undefined
      ? { speedKmh: location.speedKmh }
      : {}),
    onlineStatus: options.onlineStatus ?? "ONLINE",
    availabilityStatus: options.availabilityStatus ?? "AVAILABLE",
    updatedAt: new Date(),
  };
}

/* -------------------------------------------------------------------------- */
/* SEND LOCATION TO FIRESTORE                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Writes the latest location through the application's Firestore service.
 * The Firestore service owns the canonical captain_locations structure.
 */
async function sendLocationHeartbeat(
  location: BackgroundLocationSample,
): Promise<void> {
  if (!currentOptions) {
    return;
  }

  const heartbeat = buildHeartbeat(location, currentOptions);

  await updateCaptainLocation(currentOptions.captainId, {
    latitude: heartbeat.latitude,
    longitude: heartbeat.longitude,
    accuracyMeters: heartbeat.accuracyMeters,
    ...(heartbeat.heading !== undefined ? { heading: heartbeat.heading } : {}),
    ...(heartbeat.speedKmh !== undefined
      ? { speedKmh: heartbeat.speedKmh }
      : {}),
    onlineStatus: heartbeat.onlineStatus,
    availabilityStatus: heartbeat.availabilityStatus,
  });

  currentState = {
    ...currentState,
    lastLocation: location,
    lastSentAt: new Date(),
    lastError: null,
  };

  currentOptions.onLocation?.(location);
}

/* -------------------------------------------------------------------------- */
/* LOCATION SUCCESS / ERROR HANDLERS                                          */
/* -------------------------------------------------------------------------- */

async function handleLocationSuccess(
  position: GeolocationPosition,
): Promise<void> {
  try {
    const location = convertPosition(position);

    currentState = {
      ...currentState,
      lastLocation: location,
      lastError: null,
    };

    await sendLocationHeartbeat(location);
  } catch (error) {
    handleLocationError(error);
  }
}

function handleLocationError(error: unknown): void {
  const normalizedError =
    error instanceof Error
      ? error
      : new Error("Unable to update Captain location.");

  currentState = {
    ...currentState,
    lastError: normalizedError.message,
  };

  currentOptions?.onError?.(normalizedError);
}

/* -------------------------------------------------------------------------- */
/* GEOLOCATION WATCH                                                          */
/* -------------------------------------------------------------------------- */

function startGeolocationWatch(): void {
  if (!isBrowser()) {
    throw new Error("Geolocation is unavailable in this runtime.");
  }

  if (watchId !== null) {
    return;
  }

  if (!currentOptions) {
    throw new Error("Background location options are not initialized.");
  }

  watchId = navigator.geolocation.watchPosition(
    (position) => {
      void handleLocationSuccess(position);
    },
    (error) => {
      handleLocationError(new Error(getGeolocationErrorMessage(error)));
    },
    {
      enableHighAccuracy: currentOptions.enableHighAccuracy ?? true,
      maximumAge: currentOptions.maximumAgeMs ?? 5_000,
      timeout: currentOptions.timeoutMs ?? 15_000,
    },
  );
}

function stopGeolocationWatch(): void {
  if (!isBrowser()) {
    return;
  }

  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
  }
}

/* -------------------------------------------------------------------------- */
/* HEARTBEAT TIMER                                                            */
/* -------------------------------------------------------------------------- */

/**
 * watchPosition provides continuous updates when the page is active.
 * The interval ensures the canonical document is refreshed at ~10s
 * even if the watch callback is sparse.
 */
function startHeartbeatTimer(): void {
  if (heartbeatTimer !== null) {
    return;
  }

  if (!currentOptions) {
    throw new Error("Background location options are not initialized.");
  }

  heartbeatTimer = setInterval(async () => {
    try {
      const location = await getCurrentLocation();
      await sendLocationHeartbeat(location);
    } catch (error) {
      handleLocationError(error);
    }
  }, currentOptions.heartbeatMs);
}

function stopHeartbeatTimer(): void {
  if (heartbeatTimer !== null) {
    clearInterval(heartbeatTimer);
    heartbeatTimer = null;
  }
}

/* -------------------------------------------------------------------------- */
/* INTERNAL STOP (used for rollback on failed start)                          */
/* -------------------------------------------------------------------------- */

async function internalStop(reason?: string): Promise<void> {
  stopGeolocationWatch();
  stopHeartbeatTimer();

  currentOptions = null;

  currentState = {
    running: false,
    captainId: currentState.captainId,
    heartbeatMs: currentState.heartbeatMs,
    lastLocation: currentState.lastLocation,
    lastSentAt: currentState.lastSentAt,
    lastError: reason ?? currentState.lastError,
  };
}

/* -------------------------------------------------------------------------- */
/* START BACKGROUND LOCATION                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Starts location tracking for a captain.
 *
 * Success is returned ONLY after:
 * 1. A valid initial GPS fix is obtained
 * 2. The first Firestore heartbeat write succeeds
 *
 * If either step fails, tracking is fully stopped and success: false is returned.
 */
export async function startBackgroundLocation(
  options: BackgroundLocationOptions,
): Promise<BackgroundLocationStartResult> {
  try {
    validateCaptainId(options.captainId);

    const heartbeatMs =
      options.heartbeatMs ?? DEFAULT_LOCATION_HEARTBEAT_MS;
    validateHeartbeat(heartbeatMs);

    if (!isBrowser()) {
      return {
        success: false,
        message:
          "Location services are unavailable in the current runtime.",
      };
    }

    // Already running for the same captain → no-op success
    if (currentState.running) {
      if (currentState.captainId === options.captainId) {
        return {
          success: true,
          message: "Background location is already running.",
        };
      }
      await stopBackgroundLocation();
    }

    currentOptions = {
      ...options,
      heartbeatMs,
    };

    currentState = {
      running: false, // not yet proven
      captainId: options.captainId,
      heartbeatMs,
      lastLocation: null,
      lastSentAt: null,
      lastError: null,
    };

    // 1. Obtain a valid first fix BEFORE claiming success
    let initialLocation: BackgroundLocationSample;
    try {
      initialLocation = await getCurrentLocation();
    } catch (error) {
      await internalStop("Initial GPS fix failed");
      const message =
        error instanceof Error
          ? error.message
          : "Unable to get current location.";
      currentState = {
        ...currentState,
        running: false,
        lastError: message,
      };
      return { success: false, message };
    }

    // 2. Start continuous observation + heartbeat timer
    startGeolocationWatch();
    startHeartbeatTimer();

    // 3. Write the first heartbeat — must succeed
    try {
      await sendLocationHeartbeat(initialLocation);
    } catch (error) {
      await internalStop("Initial location heartbeat failed");
      const message =
        error instanceof Error
          ? error.message
          : "Unable to write first location update.";
      currentState = {
        ...currentState,
        running: false,
        lastError: message,
      };
      return { success: false, message };
    }

    currentState = {
      ...currentState,
      running: true,
      lastLocation: initialLocation,
      lastSentAt: new Date(),
      lastError: null,
    };

    return {
      success: true,
      message: "Captain background location service started.",
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to start background location.";

    await internalStop(message);

    currentState = {
      ...currentState,
      running: false,
      lastError: message,
    };

    return {
      success: false,
      message,
    };
  }
}

/* -------------------------------------------------------------------------- */
/* STOP BACKGROUND LOCATION                                                   */
/* -------------------------------------------------------------------------- */

export async function stopBackgroundLocation(): Promise<BackgroundLocationStopResult> {
  try {
    stopGeolocationWatch();
    stopHeartbeatTimer();

    currentOptions = null;

    currentState = {
      running: false,
      captainId: null,
      heartbeatMs: DEFAULT_LOCATION_HEARTBEAT_MS,
      lastLocation: currentState.lastLocation,
      lastSentAt: currentState.lastSentAt,
      lastError: null,
    };

    return {
      success: true,
      message: "Captain background location service stopped.",
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to stop background location.";

    return {
      success: false,
      message,
    };
  }
}

/* -------------------------------------------------------------------------- */
/* PAUSE / RESUME                                                             */
/* -------------------------------------------------------------------------- */

export function pauseBackgroundLocation(): void {
  stopGeolocationWatch();
  stopHeartbeatTimer();

  currentState = {
    ...currentState,
    running: false,
  };
}

export async function resumeBackgroundLocation(): Promise<BackgroundLocationStartResult> {
  if (!currentOptions) {
    return {
      success: false,
      message: "No Captain location configuration is available to resume.",
    };
  }

  return startBackgroundLocation(currentOptions);
}

/* -------------------------------------------------------------------------- */
/* OPERATIONAL STATUS (values sent on each heartbeat)                         */
/* -------------------------------------------------------------------------- */

/**
 * Updates the status values used by subsequent heartbeats.
 * Does not overwrite BUSY/BLOCKED with AVAILABLE — caller must pass the
 * correct availabilityStatus.
 */
export function setLocationOperationalStatus(
  onlineStatus: CaptainOnlineStatus,
  availabilityStatus: CaptainAvailabilityStatus,
): void {
  if (!currentOptions) {
    return;
  }

  currentOptions = {
    ...currentOptions,
    onlineStatus,
    availabilityStatus,
  };
}

/* -------------------------------------------------------------------------- */
/* STATE ACCESSORS                                                            */
/* -------------------------------------------------------------------------- */

export function getBackgroundLocationState(): BackgroundLocationState {
  return { ...currentState };
}

export function isBackgroundLocationRunning(): boolean {
  return currentState.running;
}

export function getLastCaptainLocation(): BackgroundLocationSample | null {
  return currentState.lastLocation;
}

export function getLastLocationSentAt(): Date | null {
  return currentState.lastSentAt;
}

/* -------------------------------------------------------------------------- */
/* PERMISSION HELPER                                                          */
/* -------------------------------------------------------------------------- */

export async function requestLocationPermission(): Promise<boolean> {
  if (!isBrowser()) {
    return false;
  }

  try {
    await getCurrentLocation();
    return true;
  } catch (error) {
    handleLocationError(error);
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/* CLEANUP                                                                    */
/* -------------------------------------------------------------------------- */

export async function disposeBackgroundLocation(): Promise<void> {
  await stopBackgroundLocation();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const backgroundLocationService = {
  startBackgroundLocation,
  stopBackgroundLocation,
  pauseBackgroundLocation,
  resumeBackgroundLocation,
  setLocationOperationalStatus,
  getBackgroundLocationState,
  isBackgroundLocationRunning,
  getLastCaptainLocation,
  getLastLocationSentAt,
  getCurrentLocation,
  requestLocationPermission,
  disposeBackgroundLocation,
};

export default backgroundLocationService;