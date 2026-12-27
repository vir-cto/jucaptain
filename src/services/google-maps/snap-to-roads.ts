// src/services/google-maps/snap-to-roads.ts

/**
 * JuCaptain Google Maps Roads / Snap-to-Roads Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Snap Captain GPS coordinates to the nearest road.
 * - Improve the visual position of a Captain on the map.
 * - Smooth noisy GPS traces for navigation/map presentation.
 *
 * Important:
 * - This service is for map/location presentation.
 * - It does not decide Captain assignment.
 * - It does not calculate authoritative fares.
 * - It does not modify Captain operational state directly.
 * - Authoritative realtime location remains part of the shared
 *   captain_locations/{captainId} contract.
 */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface RoadPoint extends Coordinates {
  originalIndex: number;

  placeId?: string;
}

export interface SnapToRoadsRequest {
  points: Coordinates[];

  interpolate?: boolean;
}

export interface SnapToRoadsResult {
  success: boolean;

  points: RoadPoint[];

  message?: string;
}

export interface NearestRoadResult {
  success: boolean;

  point?: RoadPoint;

  message?: string;
}

export interface SnappedPathResult {
  success: boolean;

  path: RoadPoint[];

  message?: string;
}

/* -------------------------------------------------------------------------- */
/* BROWSER CHECK                                                              */
/* -------------------------------------------------------------------------- */

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof document !== "undefined"
  );
}

/* -------------------------------------------------------------------------- */
/* API KEY                                                                     */
/* -------------------------------------------------------------------------- */

function getGoogleMapsApiKey(): string {
  const apiKey =
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  if (!apiKey?.trim()) {
    throw new Error(
      "Missing NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.",
    );
  }

  return apiKey.trim();
}

/* -------------------------------------------------------------------------- */
/* GOOGLE MAPS SCRIPT LOADER                                                   */
/* -------------------------------------------------------------------------- */

let mapsScriptPromise:
  | Promise<typeof google.maps>
  | null = null;

export function loadGoogleMaps(): Promise<
  typeof google.maps
> {
  if (!isBrowser()) {
    return Promise.reject(
      new Error(
        "Google Maps can only be loaded in a browser environment.",
      ),
    );
  }

  if (
    typeof google !== "undefined" &&
    google.maps
  ) {
    return Promise.resolve(
      google.maps,
    );
  }

  if (mapsScriptPromise) {
    return mapsScriptPromise;
  }

  mapsScriptPromise =
    new Promise<
      typeof google.maps
    >((resolve, reject) => {
      const existingScript =
        document.querySelector<HTMLScriptElement>(
          'script[data-ju-google-maps="true"]',
        );

      if (existingScript) {
        existingScript.addEventListener(
          "load",
          () => {
            if (
              typeof google !== "undefined" &&
              google.maps
            ) {
              resolve(google.maps);
            } else {
              reject(
                new Error(
                  "Google Maps loaded without the Maps API.",
                ),
              );
            }
          },
        );

        existingScript.addEventListener(
          "error",
          () => {
            reject(
              new Error(
                "Unable to load Google Maps.",
              ),
            );
          },
        );

        return;
      }

      const script =
        document.createElement(
          "script",
        );

      script.src =
        `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
          getGoogleMapsApiKey(),
        )}&libraries=geometry`;

      script.async = true;
      script.defer = true;

      script.dataset.juGoogleMaps =
        "true";

      script.onload = () => {
        if (
          typeof google !== "undefined" &&
          google.maps
        ) {
          resolve(google.maps);
        } else {
          reject(
            new Error(
              "Google Maps loaded without the Maps API.",
            ),
          );
        }
      };

      script.onerror = () => {
        reject(
          new Error(
            "Unable to load Google Maps.",
          ),
        );
      };

      document.head.appendChild(
        script,
      );
    });

  return mapsScriptPromise;
}

/* -------------------------------------------------------------------------- */
/* VALIDATE COORDINATES                                                       */
/* -------------------------------------------------------------------------- */

export function validateCoordinates(
  coordinates: Coordinates,
): void {
  if (
    !Number.isFinite(
      coordinates.lat,
    ) ||
    !Number.isFinite(
      coordinates.lng,
    )
  ) {
    throw new Error(
      "Invalid latitude or longitude.",
    );
  }

  if (
    coordinates.lat < -90 ||
    coordinates.lat > 90
  ) {
    throw new Error(
      "Latitude must be between -90 and 90.",
    );
  }

  if (
    coordinates.lng < -180 ||
    coordinates.lng > 180
  ) {
    throw new Error(
      "Longitude must be between -180 and 180.",
    );
  }
}

/* -------------------------------------------------------------------------- */
/* VALIDATE POINT ARRAY                                                        */
/* -------------------------------------------------------------------------- */

function validatePoints(
  points: Coordinates[],
): void {
  if (!points.length) {
    throw new Error(
      "At least one GPS point is required.",
    );
  }

  points.forEach(
    validateCoordinates,
  );
}

/* -------------------------------------------------------------------------- */
/* ROADS API URL                                                               */
/* -------------------------------------------------------------------------- */

/**
 * The Google Roads API is an external REST API.
 *
 * NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is used because this client-side
 * service is intended for browser use.
 *
 * For production deployments, restrict the API key by:
 * - allowed web origins
 * - required Google APIs
 * - appropriate application restrictions
 */
function buildSnapToRoadsUrl(
  points: Coordinates[],
  interpolate: boolean,
): string {
  const path =
    points
      .map(
        (point) =>
          `${point.lat},${point.lng}`,
      )
      .join("|");

  const params =
    new URLSearchParams();

  params.set(
    "path",
    path,
  );

  params.set(
    "interpolate",
    String(interpolate),
  );

  params.set(
    "key",
    getGoogleMapsApiKey(),
  );

  return (
    "https://roads.googleapis.com/v1/snapToRoads?" +
    params.toString()
  );
}

/* -------------------------------------------------------------------------- */
/* SNAP STATUS MESSAGE                                                        */
/* -------------------------------------------------------------------------- */

function getRoadsErrorMessage(
  status: number,
): string {
  switch (status) {
    case 400:
      return "The Google Roads request is invalid.";

    case 403:
      return "Google Roads API access was denied. Check API key restrictions and enabled APIs.";

    case 404:
      return "The Google Roads API endpoint was not found.";

    case 429:
      return "Google Roads API request limit has been exceeded.";

    case 500:
    case 502:
    case 503:
    case 504:
      return "Google Roads API is temporarily unavailable.";

    default:
      return `Google Roads API request failed with status ${status}.`;
  }
}

/* -------------------------------------------------------------------------- */
/* SNAP TO ROADS                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Snaps a GPS path to roads.
 *
 * Google Roads API supports a maximum path size per request.
 * The implementation below processes the supplied path in chunks
 * so a long Captain GPS trace does not create one oversized request.
 */
export async function snapToRoads(
  request: SnapToRoadsRequest,
): Promise<SnapToRoadsResult> {
  try {
    validatePoints(
      request.points,
    );

    if (!isBrowser()) {
      return {
        success: false,

        points: [],

        message:
          "Snap-to-roads requires a browser environment.",
      };
    }

    const interpolate =
      request.interpolate ??
      true;

    const chunkSize =
      100;

    const snappedPoints: RoadPoint[] =
      [];

    for (
      let start = 0;
      start <
      request.points.length;
      start += chunkSize
    ) {
      const chunk =
        request.points.slice(
          start,
          start + chunkSize,
        );

      const url =
        buildSnapToRoadsUrl(
          chunk,
          interpolate,
        );

      const response =
        await fetch(url, {
          method: "GET",

          headers: {
            Accept:
              "application/json",
          },
        });

      if (!response.ok) {
        throw new Error(
          getRoadsErrorMessage(
            response.status,
          ),
        );
      }

      const data =
        (await response.json()) as {
          snappedPoints?: Array<{
            location: {
              latitude: number;
              longitude: number;
            };

            originalIndex?: number;

            placeId?: string;
          }>;
        };

      const chunkResults =
        data.snappedPoints ??
        [];

      chunkResults.forEach(
        (
          snappedPoint,
          localIndex,
        ) => {
          const originalIndex =
            typeof snappedPoint.originalIndex ===
            "number"
              ? snappedPoint.originalIndex +
                start
              : start +
                localIndex;

          snappedPoints.push({
            lat:
              snappedPoint.location
                .latitude,

            lng:
              snappedPoint.location
                .longitude,

            originalIndex,

            placeId:
              snappedPoint.placeId,
          });
        },
      );
    }

    return {
      success: true,

      points:
        snappedPoints,

      message:
        "GPS points snapped to roads successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain snap-to-roads error:",
      error,
    );

    return {
      success: false,

      points: [],

      message:
        error instanceof Error
          ? error.message
          : "Unable to snap GPS points to roads.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* SNAP SINGLE POINT                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Snaps one Captain GPS coordinate to the nearest road.
 */
export async function snapPointToRoad(
  point: Coordinates,
): Promise<NearestRoadResult> {
  const result =
    await snapToRoads({
      points: [point],

      interpolate: false,
    });

  if (
    !result.success
  ) {
    return {
      success: false,

      message:
        result.message,
    };
  }

  const snapped =
    result.points[0];

  if (!snapped) {
    return {
      success: false,

      message:
        "No road point was returned.",
    };
  }

  return {
    success: true,

    point: snapped,

    message:
      "GPS point snapped to road successfully.",
  };
}

/* -------------------------------------------------------------------------- */
/* SNAP CAPTAIN LOCATION                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Convenience helper for a Captain's current GPS position.
 *
 * This is only a presentation/location helper.
 * The canonical realtime Captain location remains stored through the
 * application's location service according to the shared contract.
 */
export async function snapCaptainLocation(
  captainLocation: Coordinates,
): Promise<NearestRoadResult> {
  return snapPointToRoad(
    captainLocation,
  );
}

/* -------------------------------------------------------------------------- */
/* SNAP CAPTAIN TRACK                                                          */
/* -------------------------------------------------------------------------- */

/**
 * Snaps a sequence of Captain GPS points to roads.
 *
 * Useful for:
 * - displaying a cleaner trip trail
 * - navigation visualization
 * - reducing visible GPS jitter
 */
export async function snapCaptainTrack(
  points: Coordinates[],
): Promise<SnappedPathResult> {
  const result =
    await snapToRoads({
      points,

      interpolate: true,
    });

  return {
    success:
      result.success,

    path:
      result.points,

    message:
      result.message,
  };
}

/* -------------------------------------------------------------------------- */
/* DISTANCE BETWEEN POINTS                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Calculates approximate straight-line distance between two coordinates.
 *
 * This is a geometry helper only.
 * It is NOT road distance and must not be used as authoritative pricing.
 */
export function calculateStraightLineDistanceMeters(
  first: Coordinates,
  second: Coordinates,
): number {
  validateCoordinates(
    first,
  );

  validateCoordinates(
    second,
  );

  const earthRadiusMeters =
    6371000;

  const latitudeDifference =
    toRadians(
      second.lat -
        first.lat,
    );

  const longitudeDifference =
    toRadians(
      second.lng -
        first.lng,
    );

  const firstLatitude =
    toRadians(
      first.lat,
    );

  const secondLatitude =
    toRadians(
      second.lat,
    );

  const a =
    Math.sin(
      latitudeDifference / 2,
    ) ** 2 +
    Math.cos(
      firstLatitude,
    ) *
      Math.cos(
        secondLatitude,
      ) *
      Math.sin(
        longitudeDifference / 2,
      ) ** 2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a),
    );

  return (
    earthRadiusMeters *
    c
  );
}

/* -------------------------------------------------------------------------- */
/* CONVERT DEGREES TO RADIANS                                                  */
/* -------------------------------------------------------------------------- */

function toRadians(
  degrees: number,
): number {
  return (
    degrees *
    (Math.PI / 180)
  );
}

/* -------------------------------------------------------------------------- */
/* FIND CLOSEST SNAPPED POINT                                                  */
/* -------------------------------------------------------------------------- */

export function findClosestSnappedPoint(
  currentLocation: Coordinates,
  snappedPoints: RoadPoint[],
): RoadPoint | null {
  validateCoordinates(
    currentLocation,
  );

  if (
    !snappedPoints.length
  ) {
    return null;
  }

  let closest:
    | RoadPoint
    | null = null;

  let closestDistance =
    Number.POSITIVE_INFINITY;

  for (const point of snappedPoints) {
    const distance =
      calculateStraightLineDistanceMeters(
        currentLocation,
        point,
      );

    if (
      distance <
      closestDistance
    ) {
      closestDistance =
        distance;

      closest =
        point;
    }
  }

  return closest;
}

/* -------------------------------------------------------------------------- */
/* REMOVE DUPLICATE POINTS                                                     */
/* -------------------------------------------------------------------------- */

export function removeDuplicateRoadPoints(
  points: RoadPoint[],
): RoadPoint[] {
  if (
    points.length <= 1
  ) {
    return [...points];
  }

  const result: RoadPoint[] =
    [];

  for (
    const point of points
  ) {
    const previous =
      result[
        result.length - 1
      ];

    if (!previous) {
      result.push(point);

      continue;
    }

    if (
      previous.lat ===
        point.lat &&
      previous.lng ===
        point.lng
    ) {
      continue;
    }

    result.push(point);
  }

  return result;
}

/* -------------------------------------------------------------------------- */
/* FORMAT COORDINATES                                                          */
/* -------------------------------------------------------------------------- */

export function formatCoordinates(
  coordinates: Coordinates,
): string {
  validateCoordinates(
    coordinates,
  );

  return `${coordinates.lat.toFixed(
    6,
  )}, ${coordinates.lng.toFixed(
    6,
  )}`;
}

/* -------------------------------------------------------------------------- */
/* RESET GOOGLE MAPS LOADER                                                    */
/* -------------------------------------------------------------------------- */

export function resetGoogleMapsLoader(): void {
  mapsScriptPromise = null;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const snapToRoadsService = {
  loadGoogleMaps,

  validateCoordinates,

  snapToRoads,

  snapPointToRoad,

  snapCaptainLocation,

  snapCaptainTrack,

  calculateStraightLineDistanceMeters,

  findClosestSnappedPoint,

  removeDuplicateRoadPoints,

  formatCoordinates,

  resetGoogleMapsLoader,
};

export default snapToRoadsService;