// /**
//  * JUONE ECOSYSTEM
//  * JuCaptain
//  *
//  * Map Helpers
//  *
//  * MSD_VERSION: 1.0.0
//  * CONTRACT_VERSION: 1.0.0
//  *
//  * MSD ALIGNMENT:
//  * - Google Maps is the referenced map platform.
//  * - Captain realtime location is represented by latitude/longitude.
//  * - Live navigation and trip status are realtime.
//  * - Map assets may include bike/car/auto/truck/captain markers.
//  * - JURIDE has a 10 km pickup dispatch radius.
//  *
//  * IMPORTANT:
//  * This file provides presentation and geographic helpers only.
//  * It MUST NOT:
//  * - assign a Captain
//  * - approve dispatch eligibility
//  * - calculate authoritative fares
//  * - modify ERP pricing rules
//  * - modify financial snapshots
//  */

// export const MSD_VERSION = "1.0.0" as const;

// export const CONTRACT_VERSION = "1.0.0" as const;

// export const APP_ID = "JuCaptain" as const;

// /* -------------------------------------------------------------------------- */
// /* TYPES                                                                      */
// /* -------------------------------------------------------------------------- */

// export interface MapCoordinates {
//   latitude: number;
//   longitude: number;
// }

// export interface MapMarker {
//   id: string;
//   position: MapCoordinates;
//   title?: string;
//   label?: string;
//   iconUrl?: string;
//   rotation?: number;
//   visible?: boolean;
//   zIndex?: number;
// }

// export interface MapBounds {
//   north: number;
//   south: number;
//   east: number;
//   west: number;
// }

// export interface MapCenter {
//   latitude: number;
//   longitude: number;
// }

// export interface MapCamera {
//   center: MapCenter;
//   zoom: number;
//   heading?: number;
//   tilt?: number;
// }

// export interface MapViewport {
//   width: number;
//   height: number;
// }

// export interface MapRoutePoint
//   extends MapCoordinates {
//   sequence?: number;
// }

// export interface MapRoute {
//   points: MapRoutePoint[];
//   distanceMeters?: number;
//   durationSeconds?: number;
// }

// export interface CaptainMapMarker
//   extends MapMarker {
//   captainId: string;
//   onlineStatus?:
//     | "ONLINE"
//     | "OFFLINE";
//   availabilityStatus?:
//     | "AVAILABLE"
//     | "BUSY"
//     | "BLOCKED";
//   heading?: number;
// }

// export interface PickupDestinationMapData {
//   pickup: MapCoordinates;
//   destination: MapCoordinates;
// }

// export interface MultiStopMapData {
//   pickup: MapCoordinates;
//   stops: MapCoordinates[];
//   destination?: MapCoordinates;
// }

// /* -------------------------------------------------------------------------- */
// /* MAP DEFAULTS                                                               */
// /* -------------------------------------------------------------------------- */

// export const DEFAULT_MAP_ZOOM = 15;

// export const DEFAULT_FIT_PADDING = 64;

// export const MIN_MAP_ZOOM = 1;

// export const MAX_MAP_ZOOM = 21;

// /* -------------------------------------------------------------------------- */
// /* COORDINATE VALIDATION                                                      */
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

// export function isValidMapCoordinates(
//   coordinates: MapCoordinates,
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

// export function assertValidMapCoordinates(
//   coordinates: MapCoordinates,
//   name = "coordinates",
// ): void {
//   if (
//     !isValidMapCoordinates(
//       coordinates,
//     )
//   ) {
//     throw new Error(
//       `Invalid ${name}: latitude must be between -90 and 90 and longitude must be between -180 and 180.`,
//     );
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* COORDINATE CONVERSION                                                      */
// /* -------------------------------------------------------------------------- */

// export function toGoogleLatLngLiteral(
//   coordinates: MapCoordinates,
// ): google.maps.LatLngLiteral {
//   assertValidMapCoordinates(
//     coordinates,
//   );

//   return {
//     lat: coordinates.latitude,
//     lng: coordinates.longitude,
//   };
// }

// export function fromGoogleLatLngLiteral(
//   coordinates: google.maps.LatLngLiteral,
// ): MapCoordinates {
//   return {
//     latitude: coordinates.lat,
//     longitude: coordinates.lng,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* MAP CENTER                                                                  */
// /* -------------------------------------------------------------------------- */

// export function createMapCenter(
//   coordinates: MapCoordinates,
// ): MapCenter {
//   assertValidMapCoordinates(
//     coordinates,
//   );

//   return {
//     latitude: coordinates.latitude,
//     longitude: coordinates.longitude,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* CAMERA                                                                      */
// /* -------------------------------------------------------------------------- */

// export function createMapCamera(
//   center: MapCoordinates,
//   zoom = DEFAULT_MAP_ZOOM,
// ): MapCamera {
//   assertValidMapCoordinates(
//     center,
//     "center",
//   );

//   return {
//     center: {
//       latitude: center.latitude,
//       longitude: center.longitude,
//     },
//     zoom: clampMapZoom(
//       zoom,
//     ),
//   };
// }

// export function clampMapZoom(
//   zoom: number,
// ): number {
//   if (!Number.isFinite(zoom)) {
//     return DEFAULT_MAP_ZOOM;
//   }

//   return Math.min(
//     MAX_MAP_ZOOM,
//     Math.max(
//       MIN_MAP_ZOOM,
//       zoom,
//     ),
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* MARKERS                                                                     */
// /* -------------------------------------------------------------------------- */

// export function createMapMarker(
//   id: string,
//   position: MapCoordinates,
//   options: Partial<
//     Omit<MapMarker, "id" | "position">
//   > = {},
// ): MapMarker {
//   if (!id.trim()) {
//     throw new Error(
//       "Map marker id is required.",
//     );
//   }

//   assertValidMapCoordinates(
//     position,
//     "marker position",
//   );

//   return {
//     id,
//     position,
//     ...options,
//   };
// }

// export function createCaptainMapMarker(
//   captainId: string,
//   position: MapCoordinates,
//   options: Partial<
//     Omit<
//       CaptainMapMarker,
//       "id" |
//         "captainId" |
//         "position"
//     >
//   > = {},
// ): CaptainMapMarker {
//   if (!captainId.trim()) {
//     throw new Error(
//       "captainId is required.",
//     );
//   }

//   assertValidMapCoordinates(
//     position,
//     "captain position",
//   );

//   return {
//     id: captainId,
//     captainId,
//     position,
//     ...options,
//   };
// }

// export function updateMarkerPosition(
//   marker: MapMarker,
//   position: MapCoordinates,
// ): MapMarker {
//   assertValidMapCoordinates(
//     position,
//   );

//   return {
//     ...marker,
//     position,
//   };
// }

// export function updateCaptainMarkerPosition(
//   marker: CaptainMapMarker,
//   position: MapCoordinates,
//   heading?: number,
// ): CaptainMapMarker {
//   assertValidMapCoordinates(
//     position,
//   );

//   return {
//     ...marker,
//     position,
//     ...(heading !== undefined
//       ? {
//           heading:
//             normalizeHeading(
//               heading,
//             ),
//           rotation:
//             normalizeHeading(
//               heading,
//             ),
//         }
//       : {}),
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* HEADING                                                                     */
// /* -------------------------------------------------------------------------- */

// export function normalizeHeading(
//   heading: number,
// ): number {
//   if (!Number.isFinite(heading)) {
//     return 0;
//   }

//   const normalized =
//     heading % 360;

//   return normalized < 0
//     ? normalized + 360
//     : normalized;
// }

// /* -------------------------------------------------------------------------- */
// /* BOUNDS                                                                      */
// /* -------------------------------------------------------------------------- */

// export function createBoundsFromCoordinates(
//   coordinates: MapCoordinates[],
// ): MapBounds | null {
//   if (coordinates.length === 0) {
//     return null;
//   }

//   coordinates.forEach(
//     (coordinate) =>
//       assertValidMapCoordinates(
//         coordinate,
//       ),
//   );

//   let north =
//     coordinates[0].latitude;

//   let south =
//     coordinates[0].latitude;

//   let east =
//     coordinates[0].longitude;

//   let west =
//     coordinates[0].longitude;

//   for (
//     let index = 1;
//     index < coordinates.length;
//     index += 1
//   ) {
//     const coordinate =
//       coordinates[index];

//     north = Math.max(
//       north,
//       coordinate.latitude,
//     );

//     south = Math.min(
//       south,
//       coordinate.latitude,
//     );

//     east = Math.max(
//       east,
//       coordinate.longitude,
//     );

//     west = Math.min(
//       west,
//       coordinate.longitude,
//     );
//   }

//   return {
//     north,
//     south,
//     east,
//     west,
//   };
// }

// export function expandBounds(
//   bounds: MapBounds,
//   paddingDegrees: number,
// ): MapBounds {
//   return {
//     north:
//       bounds.north +
//       paddingDegrees,

//     south:
//       bounds.south -
//       paddingDegrees,

//     east:
//       bounds.east +
//       paddingDegrees,

//     west:
//       bounds.west -
//       paddingDegrees,
//   };
// }

// export function isPointInsideBounds(
//   point: MapCoordinates,
//   bounds: MapBounds,
// ): boolean {
//   assertValidMapCoordinates(
//     point,
//   );

//   return (
//     point.latitude <=
//       bounds.north &&
//     point.latitude >=
//       bounds.south &&
//     point.longitude <=
//       bounds.east &&
//     point.longitude >=
//       bounds.west
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* GOOGLE MAP BOUNDS                                                           */
// /* -------------------------------------------------------------------------- */

// export function toGoogleBounds(
//   bounds: MapBounds,
// ): google.maps.LatLngBoundsLiteral {
//   return {
//     north: bounds.north,
//     south: bounds.south,
//     east: bounds.east,
//     west: bounds.west,
//   };
// }

// export function createGoogleBounds(
//   coordinates: MapCoordinates[],
// ): google.maps.LatLngBounds | null {
//   const bounds =
//     createBoundsFromCoordinates(
//       coordinates,
//     );

//   if (!bounds) {
//     return null;
//   }

//   return new google.maps.LatLngBounds(
//     {
//       lat: bounds.south,
//       lng: bounds.west,
//     },
//     {
//       lat: bounds.north,
//       lng: bounds.east,
//     },
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* ROUTE HELPERS                                                               */
// /* -------------------------------------------------------------------------- */

// export function createRoutePoints(
//   points: MapCoordinates[],
// ): MapRoutePoint[] {
//   return points.map(
//     (point, index) => {
//       assertValidMapCoordinates(
//         point,
//       );

//       return {
//         ...point,
//         sequence: index,
//       };
//     },
//   );
// }

// export function getRouteStart(
//   route: MapRoute,
// ): MapRoutePoint | null {
//   return route.points.length > 0
//     ? route.points[0]
//     : null;
// }

// export function getRouteEnd(
//   route: MapRoute,
// ): MapRoutePoint | null {
//   if (
//     route.points.length === 0
//   ) {
//     return null;
//   }

//   return route.points[
//     route.points.length - 1
//   ];
// }

// export function getRouteBounds(
//   route: MapRoute,
// ): MapBounds | null {
//   return createBoundsFromCoordinates(
//     route.points,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* PICKUP / DESTINATION                                                        */
// /* -------------------------------------------------------------------------- */

// export function createPickupDestinationMarkers(
//   data: PickupDestinationMapData,
// ): MapMarker[] {
//   assertValidMapCoordinates(
//     data.pickup,
//     "pickup",
//   );

//   assertValidMapCoordinates(
//     data.destination,
//     "destination",
//   );

//   return [
//     {
//       id: "pickup",
//       position: data.pickup,
//       title: "Pickup",
//     },
//     {
//       id: "destination",
//       position: data.destination,
//       title: "Destination",
//     },
//   ];
// }

// export function getPickupDestinationBounds(
//   data: PickupDestinationMapData,
// ): MapBounds | null {
//   return createBoundsFromCoordinates([
//     data.pickup,
//     data.destination,
//   ]);
// }

// /* -------------------------------------------------------------------------- */
// /* MULTI-STOP MAP                                                              */
// /* -------------------------------------------------------------------------- */

// export function getMultiStopCoordinates(
//   data: MultiStopMapData,
// ): MapCoordinates[] {
//   const coordinates: MapCoordinates[] = [
//     data.pickup,
//     ...data.stops,
//   ];

//   if (data.destination) {
//     coordinates.push(
//       data.destination,
//     );
//   }

//   return coordinates;
// }

// export function getMultiStopBounds(
//   data: MultiStopMapData,
// ): MapBounds | null {
//   return createBoundsFromCoordinates(
//     getMultiStopCoordinates(data),
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* CAPTAIN TRACK                                                               */
// /* -------------------------------------------------------------------------- */

// export function createCaptainTrackMarkers(
//   locations: Array<{
//     captainId: string;
//     location: MapCoordinates;
//     heading?: number;
//     onlineStatus?:
//       | "ONLINE"
//       | "OFFLINE";
//     availabilityStatus?:
//       | "AVAILABLE"
//       | "BUSY"
//       | "BLOCKED";
//   }>,
// ): CaptainMapMarker[] {
//   return locations.map(
//     (item) =>
//       createCaptainMapMarker(
//         item.captainId,
//         item.location,
//         {
//           heading:
//             item.heading !==
//             undefined
//               ? normalizeHeading(
//                   item.heading,
//                 )
//               : undefined,

//           rotation:
//             item.heading !==
//             undefined
//               ? normalizeHeading(
//                   item.heading,
//                 )
//               : undefined,

//           onlineStatus:
//             item.onlineStatus,

//           availabilityStatus:
//             item.availabilityStatus,
//         },
//       ),
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* POLYLINE CONVERSION                                                         */
// /* -------------------------------------------------------------------------- */

// export function coordinatesToGooglePath(
//   coordinates: MapCoordinates[],
// ): google.maps.LatLngLiteral[] {
//   return coordinates.map(
//     toGoogleLatLngLiteral,
//   );
// }

// export function googlePathToCoordinates(
//   path: google.maps.LatLngLiteral[],
// ): MapCoordinates[] {
//   return path.map(
//     fromGoogleLatLngLiteral,
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* DISTANCE-BASED MAP ZOOM                                                     */
// /* -------------------------------------------------------------------------- */

// export function estimateZoomForDistanceKm(
//   kilometers: number,
// ): number {
//   if (
//     !Number.isFinite(
//       kilometers,
//     ) ||
//     kilometers <= 0
//   ) {
//     return DEFAULT_MAP_ZOOM;
//   }

//   if (kilometers <= 0.5) {
//     return 17;
//   }

//   if (kilometers <= 1) {
//     return 16;
//   }

//   if (kilometers <= 3) {
//     return 14;
//   }

//   if (kilometers <= 5) {
//     return 13;
//   }

//   if (kilometers <= 10) {
//     return 12;
//   }

//   if (kilometers <= 25) {
//     return 11;
//   }

//   if (kilometers <= 50) {
//     return 10;
//   }

//   if (kilometers <= 100) {
//     return 9;
//   }

//   return 8;
// }

// /* -------------------------------------------------------------------------- */
// /* MAP FIT HELPERS                                                             */
// /* -------------------------------------------------------------------------- */

// export function getBestMapCamera(
//   coordinates: MapCoordinates[],
// ): MapCamera | null {
//   if (coordinates.length === 0) {
//     return null;
//   }

//   const bounds =
//     createBoundsFromCoordinates(
//       coordinates,
//     );

//   if (!bounds) {
//     return null;
//   }

//   const center: MapCoordinates = {
//     latitude:
//       (bounds.north +
//         bounds.south) /
//       2,

//     longitude:
//       (bounds.east +
//         bounds.west) /
//       2,
//   };

//   let maximumDistanceDegrees = 0;

//   for (const point of coordinates) {
//     const latitudeDistance =
//       Math.abs(
//         point.latitude -
//           center.latitude,
//       );

//     const longitudeDistance =
//       Math.abs(
//         point.longitude -
//           center.longitude,
//       );

//     maximumDistanceDegrees =
//       Math.max(
//         maximumDistanceDegrees,
//         latitudeDistance,
//         longitudeDistance,
//       );
//   }

//   const approximateKilometers =
//     maximumDistanceDegrees *
//     111;

//   return createMapCamera(
//     center,
//     estimateZoomForDistanceKm(
//       approximateKilometers,
//     ),
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* MARKER VISIBILITY                                                           */
// /* -------------------------------------------------------------------------- */

// export function filterVisibleMarkers(
//   markers: MapMarker[],
// ): MapMarker[] {
//   return markers.filter(
//     (marker) =>
//       marker.visible !== false,
//   );
// }

// export function sortMarkersByZIndex(
//   markers: MapMarker[],
// ): MapMarker[] {
//   return [...markers].sort(
//     (first, second) =>
//       (first.zIndex ?? 0) -
//       (second.zIndex ?? 0),
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* COORDINATE EQUALITY                                                         */
// /* -------------------------------------------------------------------------- */

// export function areCoordinatesEqual(
//   first: MapCoordinates,
//   second: MapCoordinates,
//   precision = 6,
// ): boolean {
//   if (
//     !isValidMapCoordinates(
//       first,
//     ) ||
//     !isValidMapCoordinates(
//       second,
//     )
//   ) {
//     return false;
//   }

//   return (
//     Number(
//       first.latitude.toFixed(
//         precision,
//       ),
//     ) ===
//       Number(
//         second.latitude.toFixed(
//           precision,
//         ),
//       ) &&
//     Number(
//       first.longitude.toFixed(
//         precision,
//       ),
//     ) ===
//       Number(
//         second.longitude.toFixed(
//           precision,
//         ),
//       )
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* LOCATION LABEL                                                              */
// /* -------------------------------------------------------------------------- */

// export function formatCoordinates(
//   coordinates: MapCoordinates,
//   precision = 6,
// ): string {
//   assertValidMapCoordinates(
//     coordinates,
//   );

//   return `${coordinates.latitude.toFixed(
//     precision,
//   )}, ${coordinates.longitude.toFixed(
//     precision,
//   )}`;
// }

// /* -------------------------------------------------------------------------- */
// /* DEFAULT EXPORT                                                             */
// /* -------------------------------------------------------------------------- */

// const mapHelpers = {
//   MSD_VERSION,

//   CONTRACT_VERSION,

//   APP_ID,

//   DEFAULT_MAP_ZOOM,

//   DEFAULT_FIT_PADDING,

//   MIN_MAP_ZOOM,

//   MAX_MAP_ZOOM,

//   isValidLatitude,

//   isValidLongitude,

//   isValidMapCoordinates,

//   assertValidMapCoordinates,

//   toGoogleLatLngLiteral,

//   fromGoogleLatLngLiteral,

//   createMapCenter,

//   createMapCamera,

//   clampMapZoom,

//   createMapMarker,

//   createCaptainMapMarker,

//   updateMarkerPosition,

//   updateCaptainMarkerPosition,

//   normalizeHeading,

//   createBoundsFromCoordinates,

//   expandBounds,

//   isPointInsideBounds,

//   toGoogleBounds,

//   createGoogleBounds,

//   createRoutePoints,

//   getRouteStart,

//   getRouteEnd,

//   getRouteBounds,

//   createPickupDestinationMarkers,

//   getPickupDestinationBounds,

//   getMultiStopCoordinates,

//   getMultiStopBounds,

//   createCaptainTrackMarkers,

//   coordinatesToGooglePath,

//   googlePathToCoordinates,

//   estimateZoomForDistanceKm,

//   getBestMapCamera,

//   filterVisibleMarkers,

//   sortMarkersByZIndex,

//   areCoordinatesEqual,

//   formatCoordinates,
// };

// export default mapHelpers;




/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Map Helpers
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * MSD ALIGNMENT:
 * - Google Maps is the referenced map platform.
 * - Captain realtime location is represented by latitude/longitude.
 * - Live navigation and trip status are realtime.
 * - Map assets may include bike/car/auto/truck/captain markers.
 * - JURIDE has a 10 km pickup dispatch radius.
 *
 * IMPORTANT:
 * This file provides presentation and geographic helpers only.
 * It MUST NOT:
 * - assign a Captain
 * - approve dispatch eligibility
 * - calculate authoritative fares
 * - modify ERP pricing rules
 * - modify financial snapshots
 */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* TYPES                                                                      */
/* -------------------------------------------------------------------------- */

export interface MapCoordinates {
  latitude: number;
  longitude: number;
}

export interface MapMarker {
  id: string;
  position: MapCoordinates;
  title?: string;
  label?: string;
  iconUrl?: string;
  rotation?: number;
  visible?: boolean;
  zIndex?: number;
}

export interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

export interface MapCenter {
  latitude: number;
  longitude: number;
}

export interface MapCamera {
  center: MapCenter;
  zoom: number;
  heading?: number;
  tilt?: number;
}

export interface MapViewport {
  width: number;
  height: number;
}

export interface MapRoutePoint extends MapCoordinates {
  sequence?: number;
}

export interface MapRoute {
  points: MapRoutePoint[];
  distanceMeters?: number;
  durationSeconds?: number;
}

export interface CaptainMapMarker extends MapMarker {
  captainId: string;
  onlineStatus?: "ONLINE" | "OFFLINE";
  availabilityStatus?: "AVAILABLE" | "BUSY" | "BLOCKED";
  heading?: number;
}

export interface PickupDestinationMapData {
  pickup: MapCoordinates;
  destination: MapCoordinates;
}

export interface MultiStopMapData {
  pickup: MapCoordinates;
  stops: MapCoordinates[];
  destination?: MapCoordinates;
}

/* -------------------------------------------------------------------------- */
/* MAP DEFAULTS                                                               */
/* -------------------------------------------------------------------------- */

export const DEFAULT_MAP_ZOOM = 15;
export const DEFAULT_FIT_PADDING = 64;
export const MIN_MAP_ZOOM = 1;
export const MAX_MAP_ZOOM = 21;

/* -------------------------------------------------------------------------- */
/* COORDINATE VALIDATION                                                      */
/* -------------------------------------------------------------------------- */

export function isValidLatitude(latitude: number): boolean {
  return Number.isFinite(latitude) && latitude >= -90 && latitude <= 90;
}

export function isValidLongitude(longitude: number): boolean {
  return Number.isFinite(longitude) && longitude >= -180 && longitude <= 180;
}

export function isValidMapCoordinates(coordinates: MapCoordinates): boolean {
  return (
    coordinates !== null &&
    coordinates !== undefined &&
    isValidLatitude(coordinates.latitude) &&
    isValidLongitude(coordinates.longitude)
  );
}

export function assertValidMapCoordinates(
  coordinates: MapCoordinates,
  name = "coordinates",
): void {
  if (!isValidMapCoordinates(coordinates)) {
    throw new Error(
      `Invalid ${name}: latitude must be between -90 and 90 and longitude must be between -180 and 180.`,
    );
  }
}

/* -------------------------------------------------------------------------- */
/* COORDINATE CONVERSION                                                      */
/* -------------------------------------------------------------------------- */

export function toGoogleLatLngLiteral(
  coordinates: MapCoordinates,
): google.maps.LatLngLiteral {
  assertValidMapCoordinates(coordinates);
  return {
    lat: coordinates.latitude,
    lng: coordinates.longitude,
  };
}

export function fromGoogleLatLngLiteral(
  coordinates: google.maps.LatLngLiteral,
): MapCoordinates {
  return {
    latitude: coordinates.lat,
    longitude: coordinates.lng,
  };
}

/* -------------------------------------------------------------------------- */
/* MAP CENTER                                                                 */
/* -------------------------------------------------------------------------- */

export function createMapCenter(coordinates: MapCoordinates): MapCenter {
  assertValidMapCoordinates(coordinates);
  return {
    latitude: coordinates.latitude,
    longitude: coordinates.longitude,
  };
}

/* -------------------------------------------------------------------------- */
/* CAMERA                                                                     */
/* -------------------------------------------------------------------------- */

export function createMapCamera(
  center: MapCoordinates,
  zoom = DEFAULT_MAP_ZOOM,
): MapCamera {
  assertValidMapCoordinates(center, "center");
  return {
    center: {
      latitude: center.latitude,
      longitude: center.longitude,
    },
    zoom: clampMapZoom(zoom),
  };
}

export function clampMapZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) {
    return DEFAULT_MAP_ZOOM;
  }
  return Math.min(MAX_MAP_ZOOM, Math.max(MIN_MAP_ZOOM, zoom));
}

/* -------------------------------------------------------------------------- */
/* MARKERS                                                                    */
/* -------------------------------------------------------------------------- */

export function createMapMarker(
  id: string,
  position: MapCoordinates,
  options: Partial<Omit<MapMarker, "id" | "position">> = {},
): MapMarker {
  if (!id.trim()) {
    throw new Error("Map marker id is required.");
  }
  assertValidMapCoordinates(position, "marker position");
  return {
    id,
    position,
    ...options,
  };
}

export function createCaptainMapMarker(
  captainId: string,
  position: MapCoordinates,
  options: Partial<
    Omit<CaptainMapMarker, "id" | "captainId" | "position">
  > = {},
): CaptainMapMarker {
  if (!captainId.trim()) {
    throw new Error("captainId is required.");
  }
  assertValidMapCoordinates(position, "captain position");
  return {
    id: captainId,
    captainId,
    position,
    ...options,
  };
}

export function updateMarkerPosition(
  marker: MapMarker,
  position: MapCoordinates,
): MapMarker {
  assertValidMapCoordinates(position);
  return {
    ...marker,
    position,
  };
}

export function updateCaptainMarkerPosition(
  marker: CaptainMapMarker,
  position: MapCoordinates,
  heading?: number,
): CaptainMapMarker {
  assertValidMapCoordinates(position);
  return {
    ...marker,
    position,
    ...(heading !== undefined
      ? {
          heading: normalizeHeading(heading),
          rotation: normalizeHeading(heading),
        }
      : {}),
  };
}

/* -------------------------------------------------------------------------- */
/* HEADING                                                                    */
/* -------------------------------------------------------------------------- */

export function normalizeHeading(heading: number): number {
  if (!Number.isFinite(heading)) {
    return 0;
  }
  const normalized = heading % 360;
  return normalized < 0 ? normalized + 360 : normalized;
}

/* -------------------------------------------------------------------------- */
/* BOUNDS                                                                     */
/* -------------------------------------------------------------------------- */

export function createBoundsFromCoordinates(
  coordinates: MapCoordinates[],
): MapBounds | null {
  if (coordinates.length === 0) {
    return null;
  }

  coordinates.forEach((coordinate) => assertValidMapCoordinates(coordinate));

  let north = coordinates[0].latitude;
  let south = coordinates[0].latitude;
  let east = coordinates[0].longitude;
  let west = coordinates[0].longitude;

  for (let index = 1; index < coordinates.length; index += 1) {
    const coordinate = coordinates[index];
    north = Math.max(north, coordinate.latitude);
    south = Math.min(south, coordinate.latitude);
    east = Math.max(east, coordinate.longitude);
    west = Math.min(west, coordinate.longitude);
  }

  return { north, south, east, west };
}

export function expandBounds(
  bounds: MapBounds,
  paddingDegrees: number,
): MapBounds {
  return {
    north: bounds.north + paddingDegrees,
    south: bounds.south - paddingDegrees,
    east: bounds.east + paddingDegrees,
    west: bounds.west - paddingDegrees,
  };
}

export function isPointInsideBounds(
  point: MapCoordinates,
  bounds: MapBounds,
): boolean {
  assertValidMapCoordinates(point);
  return (
    point.latitude <= bounds.north &&
    point.latitude >= bounds.south &&
    point.longitude <= bounds.east &&
    point.longitude >= bounds.west
  );
}

/* -------------------------------------------------------------------------- */
/* GOOGLE MAP BOUNDS                                                          */
/* -------------------------------------------------------------------------- */

export function toGoogleBounds(
  bounds: MapBounds,
): google.maps.LatLngBoundsLiteral {
  return {
    north: bounds.north,
    south: bounds.south,
    east: bounds.east,
    west: bounds.west,
  };
}

export function createGoogleBounds(
  coordinates: MapCoordinates[],
): google.maps.LatLngBounds | null {
  const bounds = createBoundsFromCoordinates(coordinates);
  if (!bounds) {
    return null;
  }
  return new google.maps.LatLngBounds(
    { lat: bounds.south, lng: bounds.west },
    { lat: bounds.north, lng: bounds.east },
  );
}

/* -------------------------------------------------------------------------- */
/* ROUTE HELPERS                                                              */
/* -------------------------------------------------------------------------- */

export function createRoutePoints(
  points: MapCoordinates[],
): MapRoutePoint[] {
  return points.map((point, index) => {
    assertValidMapCoordinates(point);
    return {
      ...point,
      sequence: index,
    };
  });
}

export function getRouteStart(route: MapRoute): MapRoutePoint | null {
  return route.points.length > 0 ? route.points[0] : null;
}

export function getRouteEnd(route: MapRoute): MapRoutePoint | null {
  if (route.points.length === 0) {
    return null;
  }
  return route.points[route.points.length - 1];
}

export function getRouteBounds(route: MapRoute): MapBounds | null {
  return createBoundsFromCoordinates(route.points);
}

/* -------------------------------------------------------------------------- */
/* PICKUP / DESTINATION                                                       */
/* -------------------------------------------------------------------------- */

export function createPickupDestinationMarkers(
  data: PickupDestinationMapData,
): MapMarker[] {
  assertValidMapCoordinates(data.pickup, "pickup");
  assertValidMapCoordinates(data.destination, "destination");
  return [
    {
      id: "pickup",
      position: data.pickup,
      title: "Pickup",
    },
    {
      id: "destination",
      position: data.destination,
      title: "Destination",
    },
  ];
}

export function getPickupDestinationBounds(
  data: PickupDestinationMapData,
): MapBounds | null {
  return createBoundsFromCoordinates([data.pickup, data.destination]);
}

/* -------------------------------------------------------------------------- */
/* MULTI-STOP MAP                                                             */
/* -------------------------------------------------------------------------- */

export function getMultiStopCoordinates(
  data: MultiStopMapData,
): MapCoordinates[] {
  const coordinates: MapCoordinates[] = [data.pickup, ...data.stops];
  if (data.destination) {
    coordinates.push(data.destination);
  }
  return coordinates;
}

export function getMultiStopBounds(
  data: MultiStopMapData,
): MapBounds | null {
  return createBoundsFromCoordinates(getMultiStopCoordinates(data));
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN TRACK                                                              */
/* -------------------------------------------------------------------------- */

export function createCaptainTrackMarkers(
  locations: Array<{
    captainId: string;
    location: MapCoordinates;
    heading?: number;
    onlineStatus?: "ONLINE" | "OFFLINE";
    availabilityStatus?: "AVAILABLE" | "BUSY" | "BLOCKED";
  }>,
): CaptainMapMarker[] {
  return locations.map((item) =>
    createCaptainMapMarker(item.captainId, item.location, {
      heading:
        item.heading !== undefined
          ? normalizeHeading(item.heading)
          : undefined,
      rotation:
        item.heading !== undefined
          ? normalizeHeading(item.heading)
          : undefined,
      onlineStatus: item.onlineStatus,
      availabilityStatus: item.availabilityStatus,
    }),
  );
}

/* -------------------------------------------------------------------------- */
/* POLYLINE CONVERSION                                                        */
/* -------------------------------------------------------------------------- */

export function coordinatesToGooglePath(
  coordinates: MapCoordinates[],
): google.maps.LatLngLiteral[] {
  return coordinates.map(toGoogleLatLngLiteral);
}

export function googlePathToCoordinates(
  path: google.maps.LatLngLiteral[],
): MapCoordinates[] {
  return path.map(fromGoogleLatLngLiteral);
}

/* -------------------------------------------------------------------------- */
/* DISTANCE-BASED MAP ZOOM                                                    */
/* -------------------------------------------------------------------------- */

export function estimateZoomForDistanceKm(kilometers: number): number {
  if (!Number.isFinite(kilometers) || kilometers <= 0) {
    return DEFAULT_MAP_ZOOM;
  }
  if (kilometers <= 0.5) return 17;
  if (kilometers <= 1) return 16;
  if (kilometers <= 3) return 14;
  if (kilometers <= 5) return 13;
  if (kilometers <= 10) return 12;
  if (kilometers <= 25) return 11;
  if (kilometers <= 50) return 10;
  if (kilometers <= 100) return 9;
  return 8;
}

/* -------------------------------------------------------------------------- */
/* MAP FIT HELPERS                                                            */
/* -------------------------------------------------------------------------- */

export function getBestMapCamera(
  coordinates: MapCoordinates[],
): MapCamera | null {
  if (coordinates.length === 0) {
    return null;
  }

  const bounds = createBoundsFromCoordinates(coordinates);
  if (!bounds) {
    return null;
  }

  const center: MapCoordinates = {
    latitude: (bounds.north + bounds.south) / 2,
    longitude: (bounds.east + bounds.west) / 2,
  };

  let maximumDistanceDegrees = 0;
  for (const point of coordinates) {
    const latitudeDistance = Math.abs(point.latitude - center.latitude);
    const longitudeDistance = Math.abs(point.longitude - center.longitude);
    maximumDistanceDegrees = Math.max(
      maximumDistanceDegrees,
      latitudeDistance,
      longitudeDistance,
    );
  }

  const approximateKilometers = maximumDistanceDegrees * 111;

  return createMapCamera(
    center,
    estimateZoomForDistanceKm(approximateKilometers),
  );
}

/* -------------------------------------------------------------------------- */
/* MARKER VISIBILITY                                                          */
/* -------------------------------------------------------------------------- */

export function filterVisibleMarkers(markers: MapMarker[]): MapMarker[] {
  return markers.filter((marker) => marker.visible !== false);
}

export function sortMarkersByZIndex(markers: MapMarker[]): MapMarker[] {
  return [...markers].sort(
    (first, second) => (first.zIndex ?? 0) - (second.zIndex ?? 0),
  );
}

/* -------------------------------------------------------------------------- */
/* COORDINATE EQUALITY                                                        */
/* -------------------------------------------------------------------------- */

export function areCoordinatesEqual(
  first: MapCoordinates,
  second: MapCoordinates,
  precision = 6,
): boolean {
  if (!isValidMapCoordinates(first) || !isValidMapCoordinates(second)) {
    return false;
  }
  return (
    Number(first.latitude.toFixed(precision)) ===
      Number(second.latitude.toFixed(precision)) &&
    Number(first.longitude.toFixed(precision)) ===
      Number(second.longitude.toFixed(precision))
  );
}

/* -------------------------------------------------------------------------- */
/* LOCATION LABEL                                                             */
/* -------------------------------------------------------------------------- */

export function formatCoordinates(
  coordinates: MapCoordinates,
  precision = 6,
): string {
  assertValidMapCoordinates(coordinates);
  return `${coordinates.latitude.toFixed(precision)}, ${coordinates.longitude.toFixed(precision)}`;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const mapHelpers = {
  MSD_VERSION,
  CONTRACT_VERSION,
  APP_ID,
  DEFAULT_MAP_ZOOM,
  DEFAULT_FIT_PADDING,
  MIN_MAP_ZOOM,
  MAX_MAP_ZOOM,
  isValidLatitude,
  isValidLongitude,
  isValidMapCoordinates,
  assertValidMapCoordinates,
  toGoogleLatLngLiteral,
  fromGoogleLatLngLiteral,
  createMapCenter,
  createMapCamera,
  clampMapZoom,
  createMapMarker,
  createCaptainMapMarker,
  updateMarkerPosition,
  updateCaptainMarkerPosition,
  normalizeHeading,
  createBoundsFromCoordinates,
  expandBounds,
  isPointInsideBounds,
  toGoogleBounds,
  createGoogleBounds,
  createRoutePoints,
  getRouteStart,
  getRouteEnd,
  getRouteBounds,
  createPickupDestinationMarkers,
  getPickupDestinationBounds,
  getMultiStopCoordinates,
  getMultiStopBounds,
  createCaptainTrackMarkers,
  coordinatesToGooglePath,
  googlePathToCoordinates,
  estimateZoomForDistanceKm,
  getBestMapCamera,
  filterVisibleMarkers,
  sortMarkersByZIndex,
  areCoordinatesEqual,
  formatCoordinates,
};

export default mapHelpers