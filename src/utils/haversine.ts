// /**
//  * JUONE ECOSYSTEM
//  * JuCaptain
//  *
//  * Haversine / Geographic Distance Utilities
//  *
//  * MSD_VERSION: 1.0.0
//  * CONTRACT_VERSION: 1.0.0
//  *
//  * MSD ALIGNMENT:
//  * - Captain realtime location uses latitude / longitude.
//  * - JURIDE dispatch uses a 10 km pickup radius.
//  * - Geographic dispatch eligibility remains backend authoritative.
//  * - This file provides mathematical/UI helper functions only.
//  *
//  * IMPORTANT:
//  * This utility MUST NOT independently assign a Captain,
//  * approve dispatch eligibility, or calculate authoritative fares.
//  */

// export const MSD_VERSION = "1.0.0" as const;

// export const CONTRACT_VERSION = "1.0.0" as const;

// export const APP_ID = "JuCaptain" as const;

// /* -------------------------------------------------------------------------- */
// /* CONSTANTS                                                                  */
// /* -------------------------------------------------------------------------- */

// export const EARTH_RADIUS_METERS =
//   6_371_000;

// export const EARTH_RADIUS_KILOMETERS =
//   6_371;

// export const JURIDE_PICKUP_RADIUS_METERS =
//   10_000;

// export const JURIDE_PICKUP_RADIUS_KILOMETERS =
//   10;

// /* -------------------------------------------------------------------------- */
// /* TYPES                                                                      */
// /* -------------------------------------------------------------------------- */

// export interface Coordinates {
//   latitude: number;
//   longitude: number;
// }

// export interface DistanceResult {
//   meters: number;
//   kilometers: number;
// }

// export interface BearingResult {
//   degrees: number;
// }

// export interface DistanceWithBearing
//   extends DistanceResult {
//   bearingDegrees: number;
// }

// export interface NearestPointResult {
//   point: Coordinates;
//   index: number;
//   distanceMeters: number;
// }

// /* -------------------------------------------------------------------------- */
// /* VALIDATION                                                                 */
// /* -------------------------------------------------------------------------- */

// export function isValidLatitude(
//   latitude: number,
// ): boolean {
//   return (
//     Number.isFinite(latitude) &&
//     latitude >= -90 &&
//     latitude <= 90
//   );
// }

// export function isValidLongitude(
//   longitude: number,
// ): boolean {
//   return (
//     Number.isFinite(longitude) &&
//     longitude >= -180 &&
//     longitude <= 180
//   );
// }

// export function isValidCoordinates(
//   coordinates: Coordinates,
// ): boolean {
//   return (
//     coordinates !== null &&
//     coordinates !== undefined &&
//     isValidLatitude(
//       coordinates.latitude,
//     ) &&
//     isValidLongitude(
//       coordinates.longitude,
//     )
//   );
// }

// export function assertValidCoordinates(
//   coordinates: Coordinates,
//   name = "coordinates",
// ): void {
//   if (
//     !isValidCoordinates(
//       coordinates,
//     )
//   ) {
//     throw new Error(
//       `Invalid ${name}: latitude must be between -90 and 90 and longitude must be between -180 and 180.`,
//     );
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* DEGREE / RADIAN CONVERSION                                                 */
// /* -------------------------------------------------------------------------- */

// export function degreesToRadians(
//   degrees: number,
// ): number {
//   return (
//     degrees *
//     (Math.PI / 180)
//   );
// }

// export function radiansToDegrees(
//   radians: number,
// ): number {
//   return (
//     radians *
//     (180 / Math.PI)
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* HAVERSINE DISTANCE                                                         */
// /* -------------------------------------------------------------------------- */

// /**
//  * Calculates the great-circle distance between two coordinates.
//  *
//  * Returns distance in meters.
//  */
// export function haversineDistanceMeters(
//   from: Coordinates,
//   to: Coordinates,
// ): number {
//   assertValidCoordinates(
//     from,
//     "from",
//   );

//   assertValidCoordinates(
//     to,
//     "to",
//   );

//   const latitude1 =
//     degreesToRadians(
//       from.latitude,
//     );

//   const latitude2 =
//     degreesToRadians(
//       to.latitude,
//     );

//   const latitudeDifference =
//     degreesToRadians(
//       to.latitude -
//         from.latitude,
//     );

//   const longitudeDifference =
//     degreesToRadians(
//       to.longitude -
//         from.longitude,
//     );

//   const sinLatitude =
//     Math.sin(
//       latitudeDifference /
//         2,
//     );

//   const sinLongitude =
//     Math.sin(
//       longitudeDifference /
//         2,
//     );

//   const a =
//     sinLatitude *
//       sinLatitude +
//     Math.cos(latitude1) *
//       Math.cos(latitude2) *
//       sinLongitude *
//       sinLongitude;

//   const c =
//     2 *
//     Math.atan2(
//       Math.sqrt(a),
//       Math.sqrt(1 - a),
//     );

//   return (
//     EARTH_RADIUS_METERS *
//     c
//   );
// }

// /**
//  * Calculates great-circle distance in kilometres.
//  */
// export function haversineDistanceKilometers(
//   from: Coordinates,
//   to: Coordinates,
// ): number {
//   return (
//     haversineDistanceMeters(
//       from,
//       to,
//     ) / 1000
//   );
// }

// /**
//  * Returns both meter and kilometre representations.
//  */
// export function calculateDistance(
//   from: Coordinates,
//   to: Coordinates,
// ): DistanceResult {
//   const meters =
//     haversineDistanceMeters(
//       from,
//       to,
//     );

//   return {
//     meters,
//     kilometers:
//       meters / 1000,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* JURIDE PICKUP RADIUS                                                       */
// /* -------------------------------------------------------------------------- */

// /**
//  * MSD requirement:
//  * JURIDE uses a 10 km pickup dispatch radius.
//  *
//  * This function is only a local/pre-check helper.
//  * Backend dispatch remains authoritative.
//  */
// export function isWithinJuridePickupRadius(
//   captainLocation: Coordinates,
//   pickupLocation: Coordinates,
// ): boolean {
//   const distance =
//     haversineDistanceMeters(
//       captainLocation,
//       pickupLocation,
//     );

//   return (
//     distance <=
//     JURIDE_PICKUP_RADIUS_METERS
//   );
// }

// export function getJuridePickupDistanceMeters(
//   captainLocation: Coordinates,
//   pickupLocation: Coordinates,
// ): number {
//   return haversineDistanceMeters(
//     captainLocation,
//     pickupLocation,
//   );
// }

// export function getJuridePickupDistanceKilometers(
//   captainLocation: Coordinates,
//   pickupLocation: Coordinates,
// ): number {
//   return haversineDistanceKilometers(
//     captainLocation,
//     pickupLocation,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* BEARING                                                                     */
// /* -------------------------------------------------------------------------- */

// /**
//  * Calculates initial bearing from one coordinate to another.
//  *
//  * Result is normalized to 0–360 degrees.
//  *
//  * 0   = North
//  * 90  = East
//  * 180 = South
//  * 270 = West
//  */
// export function calculateBearingDegrees(
//   from: Coordinates,
//   to: Coordinates,
// ): number {
//   assertValidCoordinates(
//     from,
//     "from",
//   );

//   assertValidCoordinates(
//     to,
//     "to",
//   );

//   const latitude1 =
//     degreesToRadians(
//       from.latitude,
//     );

//   const latitude2 =
//     degreesToRadians(
//       to.latitude,
//     );

//   const longitudeDifference =
//     degreesToRadians(
//       to.longitude -
//         from.longitude,
//     );

//   const y =
//     Math.sin(
//       longitudeDifference,
//     ) *
//     Math.cos(latitude2);

//   const x =
//     Math.cos(latitude1) *
//       Math.sin(latitude2) -
//     Math.sin(latitude1) *
//       Math.cos(latitude2) *
//       Math.cos(
//         longitudeDifference,
//       );

//   const bearing =
//     radiansToDegrees(
//       Math.atan2(y, x),
//     );

//   return normalizeBearing(
//     bearing,
//   );
// }

// export function normalizeBearing(
//   degrees: number,
// ): number {
//   const normalized =
//     degrees % 360;

//   return normalized < 0
//     ? normalized + 360
//     : normalized;
// }

// /* -------------------------------------------------------------------------- */
// /* DISTANCE + BEARING                                                         */
// /* -------------------------------------------------------------------------- */

// export function calculateDistanceWithBearing(
//   from: Coordinates,
//   to: Coordinates,
// ): DistanceWithBearing {
//   return {
//     ...calculateDistance(
//       from,
//       to,
//     ),

//     bearingDegrees:
//       calculateBearingDegrees(
//         from,
//         to,
//       ),
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* MIDPOINT                                                                    */
// /* -------------------------------------------------------------------------- */

// export function calculateMidpoint(
//   from: Coordinates,
//   to: Coordinates,
// ): Coordinates {
//   assertValidCoordinates(
//     from,
//     "from",
//   );

//   assertValidCoordinates(
//     to,
//     "to",
//   );

//   const latitude1 =
//     degreesToRadians(
//       from.latitude,
//     );

//   const longitude1 =
//     degreesToRadians(
//       from.longitude,
//     );

//   const latitude2 =
//     degreesToRadians(
//       to.latitude,
//     );

//   const longitude2 =
//     degreesToRadians(
//       to.longitude,
//     );

//   const x =
//     Math.cos(latitude2) *
//     Math.cos(
//       longitude2 -
//         longitude1,
//     );

//   const y =
//     Math.cos(latitude2) *
//     Math.sin(
//       longitude2 -
//         longitude1,
//     );

//   const latitude =
//     Math.atan2(
//       Math.sin(latitude1) +
//         Math.sin(latitude2),

//       Math.sqrt(
//         (Math.cos(latitude1) +
//           x) *
//           (Math.cos(latitude1) +
//             x) +
//           y * y,
//       ),
//     );

//   const longitude =
//     longitude1 +
//     Math.atan2(y, x);

//   return {
//     latitude:
//       radiansToDegrees(
//         latitude,
//       ),

//     longitude:
//       radiansToDegrees(
//         longitude,
//       ),
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* POINT ALONG ROUTE                                                          */
// /* -------------------------------------------------------------------------- */

// export function calculateDestinationPoint(
//   start: Coordinates,
//   distanceMeters: number,
//   bearingDegrees: number,
// ): Coordinates {
//   assertValidCoordinates(
//     start,
//     "start",
//   );

//   if (
//     !Number.isFinite(
//       distanceMeters,
//     )
//   ) {
//     throw new Error(
//       "distanceMeters must be a finite number.",
//     );
//   }

//   if (
//     !Number.isFinite(
//       bearingDegrees,
//     )
//   ) {
//     throw new Error(
//       "bearingDegrees must be a finite number.",
//     );
//   }

//   const angularDistance =
//     distanceMeters /
//     EARTH_RADIUS_METERS;

//   const bearing =
//     degreesToRadians(
//       bearingDegrees,
//     );

//   const latitude1 =
//     degreesToRadians(
//       start.latitude,
//     );

//   const longitude1 =
//     degreesToRadians(
//       start.longitude,
//     );

//   const latitude2 =
//     Math.asin(
//       Math.sin(latitude1) *
//         Math.cos(
//           angularDistance,
//         ) +
//         Math.cos(latitude1) *
//           Math.sin(
//             angularDistance,
//           ) *
//           Math.cos(bearing),
//     );

//   const longitude2 =
//     longitude1 +
//     Math.atan2(
//       Math.sin(bearing) *
//         Math.sin(
//           angularDistance,
//         ) *
//         Math.cos(latitude1),

//       Math.cos(
//         angularDistance,
//       ) -
//         Math.sin(latitude1) *
//           Math.sin(latitude2),
//     );

//   return {
//     latitude:
//       radiansToDegrees(
//         latitude2,
//       ),

//     longitude:
//       normalizeLongitude(
//         radiansToDegrees(
//           longitude2,
//         ),
//       ),
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* LONGITUDE NORMALIZATION                                                    */
// /* -------------------------------------------------------------------------- */

// export function normalizeLongitude(
//   longitude: number,
// ): number {
//   let result =
//     ((longitude + 180) %
//       360) -
//     180;

//   if (result === -180) {
//     result = 180;
//   }

//   return result;
// }

// /* -------------------------------------------------------------------------- */
// /* POLYLINE / PATH DISTANCE                                                   */
// /* -------------------------------------------------------------------------- */

// export function calculatePathDistanceMeters(
//   points: Coordinates[],
// ): number {
//   if (points.length < 2) {
//     return 0;
//   }

//   let totalDistance = 0;

//   for (
//     let index = 1;
//     index < points.length;
//     index += 1
//   ) {
//     totalDistance +=
//       haversineDistanceMeters(
//         points[index - 1],
//         points[index],
//       );
//   }

//   return totalDistance;
// }

// export function calculatePathDistanceKilometers(
//   points: Coordinates[],
// ): number {
//   return (
//     calculatePathDistanceMeters(
//       points,
//     ) / 1000
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* NEAREST POINT                                                               */
// /* -------------------------------------------------------------------------- */

// export function findNearestPoint(
//   origin: Coordinates,
//   points: Coordinates[],
// ): NearestPointResult | null {
//   assertValidCoordinates(
//     origin,
//     "origin",
//   );

//   if (points.length === 0) {
//     return null;
//   }

//   let nearestIndex = 0;

//   let nearestDistance =
//     haversineDistanceMeters(
//       origin,
//       points[0],
//     );

//   for (
//     let index = 1;
//     index < points.length;
//     index += 1
//   ) {
//     const distance =
//       haversineDistanceMeters(
//         origin,
//         points[index],
//       );

//     if (
//       distance <
//       nearestDistance
//     ) {
//       nearestDistance =
//         distance;

//       nearestIndex =
//         index;
//     }
//   }

//   return {
//     point: points[nearestIndex],
//     index: nearestIndex,
//     distanceMeters:
//       nearestDistance,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* MULTIPLE DESTINATIONS                                                       */
// /* -------------------------------------------------------------------------- */

// export function calculateDistancesToPoints(
//   origin: Coordinates,
//   points: Coordinates[],
// ): number[] {
//   assertValidCoordinates(
//     origin,
//     "origin",
//   );

//   return points.map(
//     (point) =>
//       haversineDistanceMeters(
//         origin,
//         point,
//       ),
//   );
// }

// export function findNearestPointIndex(
//   origin: Coordinates,
//   points: Coordinates[],
// ): number {
//   const result =
//     findNearestPoint(
//       origin,
//       points,
//     );

//   return result?.index ?? -1;
// }

// /* -------------------------------------------------------------------------- */
// /* DISTANCE FORMATTING                                                        */
// /* -------------------------------------------------------------------------- */

// export function formatDistanceMeters(
//   meters: number,
// ): string {
//   if (
//     !Number.isFinite(
//       meters,
//     )
//   ) {
//     return "—";
//   }

//   if (meters < 1000) {
//     return `${Math.round(
//       meters,
//     )} m`;
//   }

//   return formatDistanceKilometers(
//     meters / 1000,
//   );
// }

// export function formatDistanceKilometers(
//   kilometers: number,
// ): string {
//   if (
//     !Number.isFinite(
//       kilometers,
//     )
//   ) {
//     return "—";
//   }

//   if (kilometers < 10) {
//     return `${kilometers.toFixed(
//       1,
//     )} km`;
//   }

//   return `${Math.round(
//     kilometers,
//   )} km`;
// }

// export function formatDistance(
//   meters: number,
// ): string {
//   return formatDistanceMeters(
//     meters,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* DIRECTION LABEL                                                             */
// /* -------------------------------------------------------------------------- */

// export function bearingToCompassDirection(
//   bearingDegrees: number,
// ): string {
//   const normalized =
//     normalizeBearing(
//       bearingDegrees,
//     );

//   const directions = [
//     "N",
//     "NE",
//     "E",
//     "SE",
//     "S",
//     "SW",
//     "W",
//     "NW",
//   ];

//   const index =
//     Math.round(
//       normalized / 45,
//     ) % 8;

//   return directions[index];
// }

// /* -------------------------------------------------------------------------- */
// /* DEFAULT EXPORT                                                             */
// /* -------------------------------------------------------------------------- */

// const haversineUtils = {
//   MSD_VERSION,

//   CONTRACT_VERSION,

//   APP_ID,

//   EARTH_RADIUS_METERS,

//   EARTH_RADIUS_KILOMETERS,

//   JURIDE_PICKUP_RADIUS_METERS,

//   JURIDE_PICKUP_RADIUS_KILOMETERS,

//   isValidLatitude,

//   isValidLongitude,

//   isValidCoordinates,

//   assertValidCoordinates,

//   degreesToRadians,

//   radiansToDegrees,

//   haversineDistanceMeters,

//   haversineDistanceKilometers,

//   calculateDistance,

//   isWithinJuridePickupRadius,

//   getJuridePickupDistanceMeters,

//   getJuridePickupDistanceKilometers,

//   calculateBearingDegrees,

//   normalizeBearing,

//   calculateDistanceWithBearing,

//   calculateMidpoint,

//   calculateDestinationPoint,

//   normalizeLongitude,

//   calculatePathDistanceMeters,

//   calculatePathDistanceKilometers,

//   findNearestPoint,

//   calculateDistancesToPoints,

//   findNearestPointIndex,

//   formatDistanceMeters,

//   formatDistanceKilometers,

//   formatDistance,

//   bearingToCompassDirection,
// };

// export default haversineUtils;



/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Haversine / Geographic Distance Utilities
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * MSD ALIGNMENT:
 * - Captain realtime location uses latitude / longitude.
 * - JURIDE dispatch uses a 10 km pickup radius.
 * - Geographic dispatch eligibility remains backend authoritative.
 * - This file provides mathematical/UI helper functions only.
 *
 * IMPORTANT:
 * This utility MUST NOT independently assign a Captain,
 * approve dispatch eligibility, or calculate authoritative fares.
 */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CONSTANTS                                                                  */
/* -------------------------------------------------------------------------- */

export const EARTH_RADIUS_METERS = 6_371_000;
export const EARTH_RADIUS_KILOMETERS = 6_371;

export const JURIDE_PICKUP_RADIUS_METERS = 10_000;
export const JURIDE_PICKUP_RADIUS_KILOMETERS = 10;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface DistanceResult {
  meters: number;
  kilometers: number;
}

export interface BearingResult {
  degrees: number;
}

export interface DistanceWithBearing extends DistanceResult {
  bearingDegrees: number;
}

export interface NearestPointResult {
  point: Coordinates;
  index: number;
  distanceMeters: number;
}

/* -------------------------------------------------------------------------- */
/* VALIDATION                                                                 */
/* -------------------------------------------------------------------------- */

export function isValidLatitude(latitude: number): boolean {
  return Number.isFinite(latitude) && latitude >= -90 && latitude <= 90;
}

export function isValidLongitude(longitude: number): boolean {
  return Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
}

export function isValidCoordinates(coordinates: Coordinates): boolean {
  return (
    coordinates !== null &&
    coordinates !== undefined &&
    isValidLatitude(coordinates.latitude) &&
    isValidLongitude(coordinates.longitude)
  );
}

export function assertValidCoordinates(
  coordinates: Coordinates,
  name = "coordinates",
): void {
  if (!isValidCoordinates(coordinates)) {
    throw new Error(
      `Invalid ${name}: latitude must be between -90 and 90 and longitude must be between -180 and 180.`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* DEGREE / RADIAN CONVERSION                                                 */
/* -------------------------------------------------------------------------- */

export function degreesToRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

export function radiansToDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

/* -------------------------------------------------------------------------- */
/* HAVERSINE DISTANCE                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Calculates the great-circle distance between two coordinates.
 * Returns distance in meters.
 */
export function haversineDistanceMeters(
  from: Coordinates,
  to: Coordinates,
): number {
  assertValidCoordinates(from, "from");
  assertValidCoordinates(to, "to");

  const latitude1 = degreesToRadians(from.latitude);
  const latitude2 = degreesToRadians(to.latitude);

  const latitudeDifference = degreesToRadians(to.latitude - from.latitude);
  const longitudeDifference = degreesToRadians(to.longitude - from.longitude);

  const sinLatitude = Math.sin(latitudeDifference / 2);
  const sinLongitude = Math.sin(longitudeDifference / 2);

  const a =
    sinLatitude * sinLatitude +
    Math.cos(latitude1) * Math.cos(latitude2) * sinLongitude * sinLongitude;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return EARTH_RADIUS_METERS * c;
}

/**
 * Calculates great-circle distance in kilometres.
 */
export function haversineDistanceKilometers(
  from: Coordinates,
  to: Coordinates,
): number {
  return haversineDistanceMeters(from, to) / 1000;
}

/**
 * Returns both meter and kilometre representations.
 */
export function calculateDistance(
  from: Coordinates,
  to: Coordinates,
): DistanceResult {
  const meters = haversineDistanceMeters(from, to);

  return {
    meters,
    kilometers: meters / 1000,
  };
}

/* -------------------------------------------------------------------------- */
/* JURIDE PICKUP RADIUS                                                       */
/* -------------------------------------------------------------------------- */

/**
 * MSD requirement:
 * JURIDE uses a 10 km pickup dispatch radius.
 *
 * This function is only a local/pre-check helper.
 * Backend dispatch remains authoritative.
 */
export function isWithinJuridePickupRadius(
  captainLocation: Coordinates,
  pickupLocation: Coordinates,
): boolean {
  const distance = haversineDistanceMeters(captainLocation, pickupLocation);
  return distance <= JURIDE_PICKUP_RADIUS_METERS;
}

export function getJuridePickupDistanceMeters(
  captainLocation: Coordinates,
  pickupLocation: Coordinates,
): number {
  return haversineDistanceMeters(captainLocation, pickupLocation);
}

export function getJuridePickupDistanceKilometers(
  captainLocation: Coordinates,
  pickupLocation: Coordinates,
): number {
  return haversineDistanceKilometers(captainLocation, pickupLocation);
}

/* -------------------------------------------------------------------------- */
/* BEARING                                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Calculates initial bearing from one coordinate to another.
 * Result is normalized to 0–360 degrees.
 *
 * 0   = North
 * 90  = East
 * 180 = South
 * 270 = West
 */
export function calculateBearingDegrees(
  from: Coordinates,
  to: Coordinates,
): number {
  assertValidCoordinates(from, "from");
  assertValidCoordinates(to, "to");

  const latitude1 = degreesToRadians(from.latitude);
  const latitude2 = degreesToRadians(to.latitude);
  const longitudeDifference = degreesToRadians(to.longitude - from.longitude);

  const y = Math.sin(longitudeDifference) * Math.cos(latitude2);
  const x =
    Math.cos(latitude1) * Math.sin(latitude2) -
    Math.sin(latitude1) * Math.cos(latitude2) * Math.cos(longitudeDifference);

  const bearing = radiansToDegrees(Math.atan2(y, x));
  return normalizeBearing(bearing);
}

export function normalizeBearing(degrees: number): number {
  const normalized = degrees % 360;
  return normalized < 0 ? normalized + 360 : normalized;
}

/* -------------------------------------------------------------------------- */
/* DISTANCE + BEARING                                                         */
/* -------------------------------------------------------------------------- */

export function calculateDistanceWithBearing(
  from: Coordinates,
  to: Coordinates,
): DistanceWithBearing {
  return {
    ...calculateDistance(from, to),
    bearingDegrees: calculateBearingDegrees(from, to),
  };
}

/* -------------------------------------------------------------------------- */
/* MIDPOINT                                                                   */
/* -------------------------------------------------------------------------- */

export function calculateMidpoint(
  from: Coordinates,
  to: Coordinates,
): Coordinates {
  assertValidCoordinates(from, "from");
  assertValidCoordinates(to, "to");

  const latitude1 = degreesToRadians(from.latitude);
  const longitude1 = degreesToRadians(from.longitude);
  const latitude2 = degreesToRadians(to.latitude);
  const longitude2 = degreesToRadians(to.longitude);

  const x = Math.cos(latitude2) * Math.cos(longitude2 - longitude1);
  const y = Math.cos(latitude2) * Math.sin(longitude2 - longitude1);

  const latitude = Math.atan2(
    Math.sin(latitude1) + Math.sin(latitude2),
    Math.sqrt((Math.cos(latitude1) + x) * (Math.cos(latitude1) + x) + y * y),
  );

  const longitude = longitude1 + Math.atan2(y, x);

  return {
    latitude: radiansToDegrees(latitude),
    longitude: radiansToDegrees(longitude),
  };
}

/* -------------------------------------------------------------------------- */
/* POINT ALONG ROUTE                                                          */
/* -------------------------------------------------------------------------- */

export function calculateDestinationPoint(
  start: Coordinates,
  distanceMeters: number,
  bearingDegrees: number,
): Coordinates {
  assertValidCoordinates(start, "start");

  if (!Number.isFinite(distanceMeters)) {
    throw new Error("distanceMeters must be a finite number.");
  }

  if (!Number.isFinite(bearingDegrees)) {
    throw new Error("bearingDegrees must be a finite number.");
  }

  const angularDistance = distanceMeters / EARTH_RADIUS_METERS;
  const bearing = degreesToRadians(bearingDegrees);

  const latitude1 = degreesToRadians(start.latitude);
  const longitude1 = degreesToRadians(start.longitude);

  const latitude2 = Math.asin(
    Math.sin(latitude1) * Math.cos(angularDistance) +
      Math.cos(latitude1) * Math.sin(angularDistance) * Math.cos(bearing),
  );

  const longitude2 =
    longitude1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angularDistance) * Math.cos(latitude1),
      Math.cos(angularDistance) - Math.sin(latitude1) * Math.sin(latitude2),
    );

  return {
    latitude: radiansToDegrees(latitude2),
    longitude: normalizeLongitude(radiansToDegrees(longitude2)),
  };
}

/* -------------------------------------------------------------------------- */
/* LONGITUDE NORMALIZATION                                                    */
/* -------------------------------------------------------------------------- */

export function normalizeLongitude(longitude: number): number {
  let result = ((longitude + 180) % 360) - 180;
  if (result === -180) {
    result = 180;
  }
  return result;
}

/* -------------------------------------------------------------------------- */
/* POLYLINE / PATH DISTANCE                                                   */
/* -------------------------------------------------------------------------- */

export function calculatePathDistanceMeters(points: Coordinates[]): number {
  if (points.length < 2) {
    return 0;
  }

  let totalDistance = 0;
  for (let index = 1; index < points.length; index += 1) {
    totalDistance += haversineDistanceMeters(points[index - 1], points[index]);
  }
  return totalDistance;
}

export function calculatePathDistanceKilometers(points: Coordinates[]): number {
  return calculatePathDistanceMeters(points) / 1000;
}

/* -------------------------------------------------------------------------- */
/* NEAREST POINT                                                              */
/* -------------------------------------------------------------------------- */

export function findNearestPoint(
  origin: Coordinates,
  points: Coordinates[],
): NearestPointResult | null {
  assertValidCoordinates(origin, "origin");

  if (points.length === 0) {
    return null;
  }

  let nearestIndex = 0;
  let nearestDistance = haversineDistanceMeters(origin, points[0]);

  for (let index = 1; index < points.length; index += 1) {
    const distance = haversineDistanceMeters(origin, points[index]);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestIndex = index;
    }
  }

  return {
    point: points[nearestIndex],
    index: nearestIndex,
    distanceMeters: nearestDistance,
  };
}

/* -------------------------------------------------------------------------- */
/* MULTIPLE DESTINATIONS                                                      */
/* -------------------------------------------------------------------------- */

export function calculateDistancesToPoints(
  origin: Coordinates,
  points: Coordinates[],
): number[] {
  assertValidCoordinates(origin, "origin");
  return points.map((point) => haversineDistanceMeters(origin, point));
}

export function findNearestPointIndex(
  origin: Coordinates,
  points: Coordinates[],
): number {
  const result = findNearestPoint(origin, points);
  return result?.index ?? -1;
}

/* -------------------------------------------------------------------------- */
/* DISTANCE FORMATTING                                                        */
/* -------------------------------------------------------------------------- */

export function formatDistanceMeters(meters: number): string {
  if (!Number.isFinite(meters)) {
    return "—";
  }
  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }
  return formatDistanceKilometers(meters / 1000);
}

export function formatDistanceKilometers(kilometers: number): string {
  if (!Number.isFinite(kilometers)) {
    return "—";
  }
  if (kilometers < 10) {
    return `${kilometers.toFixed(1)} km`;
  }
  return `${Math.round(kilometers)} km`;
}

export function formatDistance(meters: number): string {
  return formatDistanceMeters(meters);
}

/* -------------------------------------------------------------------------- */
/* DIRECTION LABEL                                                            */
/* -------------------------------------------------------------------------- */

export function bearingToCompassDirection(bearingDegrees: number): string {
  const normalized = normalizeBearing(bearingDegrees);
  const directions = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const index = Math.round(normalized / 45) % 8;
  return directions[index];
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const haversineUtils = {
  MSD_VERSION,
  CONTRACT_VERSION,
  APP_ID,
  EARTH_RADIUS_METERS,
  EARTH_RADIUS_KILOMETERS,
  JURIDE_PICKUP_RADIUS_METERS,
  JURIDE_PICKUP_RADIUS_KILOMETERS,
  isValidLatitude,
  isValidLongitude,
  isValidCoordinates,
  assertValidCoordinates,
  degreesToRadians,
  radiansToDegrees,
  haversineDistanceMeters,
  haversineDistanceKilometers,
  calculateDistance,
  isWithinJuridePickupRadius,
  getJuridePickupDistanceMeters,
  getJuridePickupDistanceKilometers,
  calculateBearingDegrees,
  normalizeBearing,
  calculateDistanceWithBearing,
  calculateMidpoint,
  calculateDestinationPoint,
  normalizeLongitude,
  calculatePathDistanceMeters,
  calculatePathDistanceKilometers,
  findNearestPoint,
  calculateDistancesToPoints,
  findNearestPointIndex,
  formatDistanceMeters,
  formatDistanceKilometers,
  formatDistance,
  bearingToCompassDirection,
};

export default haversineUtils;