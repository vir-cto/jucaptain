
// src/services/location/geofence-service.ts

/**
 * JuCaptain Geofence Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Client-side geographic boundary calculations.
 * - Determine whether a Captain/device is inside a configured geographic area.
 * - Support pickup/service-area UI decisions.
 *
 * Important:
 * - This file does NOT create a Firestore geofence collection.
 * - This file does NOT assign Captains.
 * - This file does NOT decide dispatch eligibility.
 * - This file does NOT calculate authoritative fares.
 * - Server/ERP/DispatchService remains authoritative for operational decisions.
 *
 * MSD-related context:
 * - JURIDE specifies a 10 km pickup dispatch radius.
 * - Realtime Captain location uses captain_locations/{captainId}.
 * - Geographic scope is controlled by the platform hierarchy and ERP.
 */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface GeofenceCircle {
  id: string;

  center: GeoCoordinates;

  radiusMeters: number;

  name?: string;

  enabled?: boolean;
}

export interface GeofencePolygon {
  id: string;

  coordinates: GeoCoordinates[];

  name?: string;

  enabled?: boolean;
}

export interface GeofenceCheckResult {
  inside: boolean;

  distanceMeters: number;

  boundaryDistanceMeters?: number;

  geofenceId?: string;

  message?: string;
}

export interface GeofenceCollectionResult {
  inside: boolean;

  matchedGeofenceId?: string;

  matchedGeofenceName?: string;

  distanceMeters?: number;

  message?: string;
}

export interface GeofenceDistanceResult {
  distanceMeters: number;

  inside: boolean;
}

/* -------------------------------------------------------------------------- */
/* CONSTANTS                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * MSD JURIDE pickup dispatch radius.
 *
 * This value is useful for client-side display/pre-checks only.
 * Actual Captain dispatch eligibility must remain backend controlled.
 */
export const JURIDE_PICKUP_RADIUS_METERS =
  10_000;

/* -------------------------------------------------------------------------- */
/* VALIDATION                                                                 */
/* -------------------------------------------------------------------------- */

export function validateCoordinates(
  coordinates: GeoCoordinates,
): void {
  if (
    !Number.isFinite(
      coordinates.latitude,
    ) ||
    !Number.isFinite(
      coordinates.longitude,
    )
  ) {
    throw new Error(
      "Invalid latitude or longitude.",
    );
  }

  if (
    coordinates.latitude < -90 ||
    coordinates.latitude > 90
  ) {
    throw new Error(
      "Latitude must be between -90 and 90.",
    );
  }

  if (
    coordinates.longitude < -180 ||
    coordinates.longitude > 180
  ) {
    throw new Error(
      "Longitude must be between -180 and 180.",
    );
  }
}

export function validateRadius(
  radiusMeters: number,
): void {
  if (
    !Number.isFinite(
      radiusMeters,
    ) ||
    radiusMeters < 0
  ) {
    throw new Error(
      "radiusMeters must be a non-negative number.",
    );
  }
}

export function validateCircle(
  geofence: GeofenceCircle,
): void {
  if (
    !geofence.id.trim()
  ) {
    throw new Error(
      "Geofence id is required.",
    );
  }

  validateCoordinates(
    geofence.center,
  );

  validateRadius(
    geofence.radiusMeters,
  );
}

export function validatePolygon(
  geofence: GeofencePolygon,
): void {
  if (
    !geofence.id.trim()
  ) {
    throw new Error(
      "Geofence id is required.",
    );
  }

  if (
    geofence.coordinates.length <
    3
  ) {
    throw new Error(
      "A polygon geofence requires at least three coordinates.",
    );
  }

  geofence.coordinates.forEach(
    validateCoordinates,
  );
}

/* -------------------------------------------------------------------------- */
/* RADIANS                                                                    */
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
/* HAVERSINE DISTANCE                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Calculates great-circle distance between two points.
 *
 * This is useful for local geofence checks.
 * It is not a road distance and must not be used for fare calculation.
 */
export function calculateDistanceMeters(
  first: GeoCoordinates,
  second: GeoCoordinates,
): number {
  validateCoordinates(
    first,
  );

  validateCoordinates(
    second,
  );

  const earthRadiusMeters =
    6_371_000;

  const latitudeDifference =
    toRadians(
      second.latitude -
        first.latitude,
    );

  const longitudeDifference =
    toRadians(
      second.longitude -
        first.longitude,
    );

  const firstLatitude =
    toRadians(
      first.latitude,
    );

  const secondLatitude =
    toRadians(
      second.latitude,
    );

  const a =
    Math.sin(
      latitudeDifference / 2,
    ) **
      2 +
    Math.cos(
      firstLatitude,
    ) *
      Math.cos(
        secondLatitude,
      ) *
      Math.sin(
        longitudeDifference / 2,
      ) **
        2;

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
/* CIRCLE GEOFENCE                                                            */
/* -------------------------------------------------------------------------- */

export function isInsideCircleGeofence(
  location: GeoCoordinates,
  geofence: GeofenceCircle,
): boolean {
  validateCircle(
    geofence,
  );

  validateCoordinates(
    location,
  );

  if (
    geofence.enabled ===
    false
  ) {
    return false;
  }

  const distance =
    calculateDistanceMeters(
      location,
      geofence.center,
    );

  return (
    distance <=
    geofence.radiusMeters
  );
}

/* -------------------------------------------------------------------------- */
/* CIRCLE CHECK                                                               */
/* -------------------------------------------------------------------------- */

export function checkCircleGeofence(
  location: GeoCoordinates,
  geofence: GeofenceCircle,
): GeofenceCheckResult {
  validateCircle(
    geofence,
  );

  validateCoordinates(
    location,
  );

  const distance =
    calculateDistanceMeters(
      location,
      geofence.center,
    );

  if (
    geofence.enabled ===
    false
  ) {
    return {
      inside: false,

      distanceMeters:
        distance,

      message:
        "Geofence is disabled.",
    };
  }

  return {
    inside:
      distance <=
      geofence.radiusMeters,

    distanceMeters:
      distance,

    boundaryDistanceMeters:
      Math.abs(
        distance -
          geofence.radiusMeters,
      ),

    geofenceId:
      geofence.id,
  };
}

/* -------------------------------------------------------------------------- */
/* JURIDE PICKUP RADIUS                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Client-side helper for displaying whether a Captain is within
 * the MSD-defined 10 km JURIDE pickup radius.
 *
 * This is NOT authoritative dispatch eligibility.
 */
export function isWithinJuridePickupRadius(
  captainLocation: GeoCoordinates,
  pickupLocation: GeoCoordinates,
): boolean {
  const distance =
    calculateDistanceMeters(
      captainLocation,
      pickupLocation,
    );

  return (
    distance <=
    JURIDE_PICKUP_RADIUS_METERS
  );
}

/* -------------------------------------------------------------------------- */
/* JURIDE PICKUP RADIUS RESULT                                                */
/* -------------------------------------------------------------------------- */

export function checkJuridePickupRadius(
  captainLocation: GeoCoordinates,
  pickupLocation: GeoCoordinates,
): GeofenceDistanceResult {
  const distance =
    calculateDistanceMeters(
      captainLocation,
      pickupLocation,
    );

  return {
    distanceMeters:
      distance,

    inside:
      distance <=
      JURIDE_PICKUP_RADIUS_METERS,
  };
}

/* -------------------------------------------------------------------------- */
/* POLYGON HELPERS                                                            */
/* -------------------------------------------------------------------------- */

/**
 * Ray-casting point-in-polygon algorithm.
 *
 * This is a local geometry check and does not create or persist
 * a shared geofence definition.
 */
export function isInsidePolygon(
  location: GeoCoordinates,
  polygon: GeoCoordinates[],
): boolean {
  validateCoordinates(
    location,
  );

  if (
    polygon.length <
    3
  ) {
    return false;
  }

  polygon.forEach(
    validateCoordinates,
  );

  let inside = false;

  for (
    let index = 0,
    previousIndex =
      polygon.length - 1;
    index <
    polygon.length;
    previousIndex =
      index++
  ) {
    const current =
      polygon[index];

    const previous =
      polygon[
        previousIndex
      ];

    const intersects =
      current.longitude >
        location.longitude !==
        previous.longitude >
          location.longitude &&
      location.latitude <
        ((previous.latitude -
          current.latitude) *
          (location.longitude -
            current.longitude)) /
          (previous.longitude -
            current.longitude) +
          current.latitude;

    if (intersects) {
      inside = !inside;
    }
  }

  return inside;
}

/* -------------------------------------------------------------------------- */
/* POLYGON CHECK                                                              */
/* -------------------------------------------------------------------------- */

export function checkPolygonGeofence(
  location: GeoCoordinates,
  geofence: GeofencePolygon,
): GeofenceCheckResult {
  validatePolygon(
    geofence,
  );

  if (
    geofence.enabled ===
    false
  ) {
    return {
      inside: false,

      distanceMeters:
        Number.POSITIVE_INFINITY,

      geofenceId:
        geofence.id,

      message:
        "Geofence is disabled.",
    };
  }

  const inside =
    isInsidePolygon(
      location,
      geofence.coordinates,
    );

  return {
    inside,

    distanceMeters:
      inside
        ? 0
        : calculateDistanceToPolygon(
            location,
            geofence.coordinates,
          ),

    geofenceId:
      geofence.id,
  };
}

/* -------------------------------------------------------------------------- */
/* DISTANCE TO POLYGON                                                        */
/* -------------------------------------------------------------------------- */

function calculateDistanceToPolygon(
  location: GeoCoordinates,
  polygon: GeoCoordinates[],
): number {
  if (
    polygon.length <
    2
  ) {
    return Number.POSITIVE_INFINITY;
  }

  let minimumDistance =
    Number.POSITIVE_INFINITY;

  for (
    let index = 0;
    index <
    polygon.length;
    index++
  ) {
    const start =
      polygon[index];

    const end =
      polygon[
        (index + 1) %
          polygon.length
      ];

    const distance =
      approximatePointToSegmentDistance(
        location,
        start,
        end,
      );

    minimumDistance =
      Math.min(
        minimumDistance,
        distance,
      );
  }

  return minimumDistance;
}

/* -------------------------------------------------------------------------- */
/* POINT TO SEGMENT DISTANCE                                                  */
/* -------------------------------------------------------------------------- */

function approximatePointToSegmentDistance(
  point: GeoCoordinates,
  start: GeoCoordinates,
  end: GeoCoordinates,
): number {
  /*
   * Local equirectangular approximation.
   *
   * This is adequate for geofence UI calculations over normal
   * service-area distances. It is not a replacement for a road
   * distance service.
   */

  const latitudeScale =
    111_320;

  const longitudeScale =
    111_320 *
    Math.cos(
      toRadians(
        point.latitude,
      ),
    );

  const px =
    point.longitude *
    longitudeScale;

  const py =
    point.latitude *
    latitudeScale;

  const sx =
    start.longitude *
    longitudeScale;

  const sy =
    start.latitude *
    latitudeScale;

  const ex =
    end.longitude *
    longitudeScale;

  const ey =
    end.latitude *
    latitudeScale;

  const dx =
    ex - sx;

  const dy =
    ey - sy;

  if (
    dx === 0 &&
    dy === 0
  ) {
    return Math.sqrt(
      (px - sx) ** 2 +
        (py - sy) ** 2,
    );
  }

  const t =
    Math.max(
      0,
      Math.min(
        1,
        ((px - sx) * dx +
          (py - sy) * dy) /
          (dx * dx +
            dy * dy),
      ),
    );

  const closestX =
    sx + t * dx;

  const closestY =
    sy + t * dy;

  return Math.sqrt(
    (px - closestX) ** 2 +
      (py - closestY) ** 2,
  );
}

/* -------------------------------------------------------------------------- */
/* MULTIPLE CIRCLE GEOFENCES                                                  */
/* -------------------------------------------------------------------------- */

export function findMatchingCircleGeofence(
  location: GeoCoordinates,
  geofences: GeofenceCircle[],
): GeofenceCollectionResult {
  validateCoordinates(
    location,
  );

  for (
    const geofence of geofences
  ) {
    if (
      geofence.enabled ===
      false
    ) {
      continue;
    }

    const result =
      checkCircleGeofence(
        location,
        geofence,
      );

    if (
      result.inside
    ) {
      return {
        inside: true,

        matchedGeofenceId:
          geofence.id,

        matchedGeofenceName:
          geofence.name,

        distanceMeters:
          result.distanceMeters,
      };
    }
  }

  return {
    inside: false,

    message:
      "Captain location is outside all configured geofences.",
  };
}

/* -------------------------------------------------------------------------- */
/* MULTIPLE POLYGON GEOFENCES                                                 */
/* -------------------------------------------------------------------------- */

export function findMatchingPolygonGeofence(
  location: GeoCoordinates,
  geofences: GeofencePolygon[],
): GeofenceCollectionResult {
  validateCoordinates(
    location,
  );

  for (
    const geofence of geofences
  ) {
    if (
      geofence.enabled ===
      false
    ) {
      continue;
    }

    const result =
      checkPolygonGeofence(
        location,
        geofence,
      );

    if (
      result.inside
    ) {
      return {
        inside: true,

        matchedGeofenceId:
          geofence.id,

        matchedGeofenceName:
          geofence.name,

        distanceMeters:
          result.distanceMeters,
      };
    }
  }

  return {
    inside: false,

    message:
      "Captain location is outside all configured polygon geofences.",
  };
}

/* -------------------------------------------------------------------------- */
/* FORMAT DISTANCE                                                            */
/* -------------------------------------------------------------------------- */

export function formatDistance(
  distanceMeters: number,
): string {
  if (
    !Number.isFinite(
      distanceMeters,
    )
  ) {
    return "Unknown";
  }

  if (
    distanceMeters <
    1_000
  ) {
    return `${Math.round(
      distanceMeters,
    )} m`;
  }

  return `${(
    distanceMeters /
    1_000
  ).toFixed(2)} km`;
}

/* -------------------------------------------------------------------------- */
/* GEOFENCE STATUS TEXT                                                       */
/* -------------------------------------------------------------------------- */

export function getGeofenceStatusText(
  inside: boolean,
): string {
  return inside
    ? "Inside service area"
    : "Outside service area";
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const geofenceService = {
  validateCoordinates,

  validateRadius,

  validateCircle,

  validatePolygon,

  calculateDistanceMeters,

  isInsideCircleGeofence,

  checkCircleGeofence,

  isWithinJuridePickupRadius,

  checkJuridePickupRadius,

  isInsidePolygon,

  checkPolygonGeofence,

  findMatchingCircleGeofence,

  findMatchingPolygonGeofence,

  formatDistance,

  getGeofenceStatusText,
};

export default geofenceService;

