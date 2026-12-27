// src/types/google-maps.ts

/**
 * JUONE ECOSYSTEM
 * JuCaptain
 *
 * Google Maps / Location Integration Types
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 *
 * IMPORTANT:
 * Google Maps is an external mapping integration.
 *
 * Mapping information is used for:
 * - Captain navigation
 * - Live location display
 * - Pickup / destination visualization
 * - Distance and route presentation
 *
 * Google Maps data must NOT become the authority for:
 * - Captain assignment
 * - Dispatch eligibility
 * - ERP pricing
 * - Commission
 * - Settlement
 * - Financial calculations
 */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* GOOGLE MAPS STATUS                                                         */
/* -------------------------------------------------------------------------- */

export const GOOGLE_MAPS_STATUSES = [
  "OK",
  "ZERO_RESULTS",
  "OVER_QUERY_LIMIT",
  "REQUEST_DENIED",
  "INVALID_REQUEST",
  "UNKNOWN_ERROR",
  "NOT_FOUND",
] as const;

export type GoogleMapsStatus =
  (typeof GOOGLE_MAPS_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* COORDINATES                                                                */
/* -------------------------------------------------------------------------- */

export interface Coordinates {
  latitude: number;

  longitude: number;
}

/**
 * Google Maps-compatible coordinate format.
 */
export interface LatLngLiteral {
  lat: number;

  lng: number;
}

/**
 * Coordinate with operational Captain location metadata.
 *
 * These fields correspond to the canonical Captain location contract.
 */
export interface CaptainMapLocation
  extends Coordinates {
  captainId: string;

  accuracyMeters: number;

  heading?: number;

  speedKmh?: number;

  onlineStatus:
    | "ONLINE"
    | "OFFLINE";

  availabilityStatus:
    | "AVAILABLE"
    | "BUSY"
    | "BLOCKED";

  updatedAt: unknown;
}

/* -------------------------------------------------------------------------- */
/* MAP LOCATION                                                               */
/* -------------------------------------------------------------------------- */

export type MapLocationType =
  | "CURRENT_LOCATION"
  | "PICKUP"
  | "DESTINATION"
  | "CAPTAIN"
  | "WAYPOINT";

export interface MapLocation {
  coordinates: Coordinates;

  type: MapLocationType;

  label?: string;

  address?: string;

  placeId?: string;
}

/* -------------------------------------------------------------------------- */
/* MARKER TYPES                                                               */
/* -------------------------------------------------------------------------- */

export const MAP_MARKER_TYPES = [
  "CAPTAIN",
  "PICKUP",
  "DESTINATION",
  "WAYPOINT",
  "CURRENT_LOCATION",
] as const;

export type MapMarkerType =
  (typeof MAP_MARKER_TYPES)[number];

export interface MapMarker {
  id: string;

  type: MapMarkerType;

  position: Coordinates;

  title?: string;

  snippet?: string;

  assetUrl?: string;

  rotation?: number;

  visible?: boolean;
}

/* -------------------------------------------------------------------------- */
/* MAP BOUNDS                                                                 */
/* -------------------------------------------------------------------------- */

export interface MapBounds {
  north: number;

  south: number;

  east: number;

  west: number;
}

/* -------------------------------------------------------------------------- */
/* MAP CAMERA                                                                 */
/* -------------------------------------------------------------------------- */

export interface MapCamera {
  center: Coordinates;

  zoom?: number;

  bearing?: number;

  tilt?: number;
}

/* -------------------------------------------------------------------------- */
/* DIRECTIONS                                                                 */
/* -------------------------------------------------------------------------- */

export interface DirectionsWaypoint {
  location: Coordinates;

  stopover?: boolean;

  label?: string;
}

export interface DirectionsRequest {
  origin: Coordinates;

  destination: Coordinates;

  waypoints?: DirectionsWaypoint[];

  travelMode?:
    | "DRIVING"
    | "WALKING"
    | "BICYCLING"
    | "TRANSIT";

  optimizeWaypoints?: boolean;

  avoidTolls?: boolean;

  avoidHighways?: boolean;
}

export interface DirectionsLeg {
  startLocation: Coordinates;

  endLocation: Coordinates;

  distanceMeters: number;

  durationSeconds: number;

  startAddress?: string;

  endAddress?: string;

  steps?: DirectionsStep[];
}

export interface DirectionsStep {
  startLocation: Coordinates;

  endLocation: Coordinates;

  distanceMeters: number;

  durationSeconds: number;

  instruction?: string;

  roadName?: string;
}

export interface DirectionsRoute {
  distanceMeters: number;

  durationSeconds: number;

  legs: DirectionsLeg[];

  overviewPolyline?: string;

  bounds?: MapBounds;

  summary?: string;
}

export interface DirectionsResult {
  status: GoogleMapsStatus;

  routes: DirectionsRoute[];

  requestedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* DISTANCE MATRIX                                                            */
/* -------------------------------------------------------------------------- */

export interface DistanceMatrixRequest {
  origins: Coordinates[];

  destinations: Coordinates[];

  travelMode?:
    | "DRIVING"
    | "WALKING"
    | "BICYCLING"
    | "TRANSIT";
}

export interface DistanceMatrixElement {
  status:
    | "OK"
    | "NOT_FOUND"
    | "ZERO_RESULTS";

  distanceMeters?: number;

  durationSeconds?: number;
}

export interface DistanceMatrixRow {
  elements: DistanceMatrixElement[];
}

export interface DistanceMatrixResult {
  status: GoogleMapsStatus;

  rows: DistanceMatrixRow[];
}

/* -------------------------------------------------------------------------- */
/* GEOCODING                                                                  */
/* -------------------------------------------------------------------------- */

export interface GeocodingRequest {
  address: string;
}

export interface ReverseGeocodingRequest {
  coordinates: Coordinates;
}

export interface AddressComponent {
  longName: string;

  shortName: string;

  types: string[];
}

export interface GeocodingResult {
  formattedAddress: string;

  coordinates: Coordinates;

  placeId?: string;

  addressComponents?: AddressComponent[];
}

/* -------------------------------------------------------------------------- */
/* NAVIGATION                                                                 */
/* -------------------------------------------------------------------------- */

export interface NavigationRoute {
  origin: Coordinates;

  destination: Coordinates;

  distanceMeters: number;

  durationSeconds: number;

  polyline?: string;

  legs: DirectionsLeg[];
}

export interface NavigationState {
  active: boolean;

  origin?: Coordinates;

  destination?: Coordinates;

  currentLocation?: Coordinates;

  route?: NavigationRoute;

  lastUpdatedAt?: unknown;

  error?: string | null;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN TRACK                                                              */
/* -------------------------------------------------------------------------- */

export interface CaptainTrackPoint {
  coordinates: Coordinates;

  accuracyMeters?: number;

  heading?: number;

  speedKmh?: number;

  timestamp: unknown;
}

export interface CaptainTrack {
  captainId: string;

  points: CaptainTrackPoint[];

  startedAt?: unknown;

  endedAt?: unknown;
}

/* -------------------------------------------------------------------------- */
/* ROUTE DISTANCE / DURATION                                                  */
/* -------------------------------------------------------------------------- */

export interface RouteMetrics {
  distanceMeters: number;

  durationSeconds: number;

  distanceKm: number;

  durationMinutes: number;
}

/* -------------------------------------------------------------------------- */
/* SNAP TO ROADS                                                              */
/* -------------------------------------------------------------------------- */

export interface RoadPoint {
  original: Coordinates;

  snapped: Coordinates;

  placeId?: string;
}

export interface SnapToRoadsResult {
  status: GoogleMapsStatus;

  points: RoadPoint[];

  snappedPolyline?: string;
}

/* -------------------------------------------------------------------------- */
/* MAP ASSET                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * MSD defines map_assets as the canonical collection for map marker/icon
 * assets.
 *
 * The exact production asset catalog is ERP-controlled.
 */
export interface MapAssetReference {
  assetId: string;

  assetType: string;

  vehicleType?: string;

  serviceId?: string;

  storagePath: string;

  status: string;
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
  | "MAP"
  | "MANUAL"
  | "UNKNOWN";

/* -------------------------------------------------------------------------- */
/* MAP ERROR                                                                  */
/* -------------------------------------------------------------------------- */

export interface GoogleMapsError {
  status: GoogleMapsStatus | string;

  message: string;

  code?: string;
}

/* -------------------------------------------------------------------------- */
/* VALIDATION                                                                 */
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

export function isGoogleMapsStatus(
  value: unknown,
): value is GoogleMapsStatus {
  return (
    typeof value === "string" &&
    (
      GOOGLE_MAPS_STATUSES as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* CONVERSION HELPERS                                                         */
/* -------------------------------------------------------------------------- */

export function toGoogleLatLng(
  coordinates: Coordinates,
): LatLngLiteral {
  return {
    lat: coordinates.latitude,
    lng: coordinates.longitude,
  };
}

export function fromGoogleLatLng(
  coordinates: LatLngLiteral,
): Coordinates {
  return {
    latitude: coordinates.lat,
    longitude: coordinates.lng,
  };
}

/* -------------------------------------------------------------------------- */
/* DISTANCE HELPERS                                                           */
/* -------------------------------------------------------------------------- */

/**
 * Haversine distance.
 *
 * This is a map/UI utility only.
 * It must not replace authoritative backend dispatch or pricing.
 */
export function calculateStraightLineDistanceMeters(
  first: Coordinates,
  second: Coordinates,
): number {
  const earthRadiusMeters =
    6_371_000;

  const latitude1 =
    (first.latitude * Math.PI) / 180;

  const latitude2 =
    (second.latitude * Math.PI) / 180;

  const deltaLatitude =
    ((second.latitude -
      first.latitude) *
      Math.PI) /
    180;

  const deltaLongitude =
    ((second.longitude -
      first.longitude) *
      Math.PI) /
    180;

  const a =
    Math.sin(deltaLatitude / 2) **
      2 +
    Math.cos(latitude1) *
      Math.cos(latitude2) *
      Math.sin(deltaLongitude / 2) **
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

export function metersToKilometers(
  meters: number,
): number {
  return meters / 1000;
}

export function secondsToMinutes(
  seconds: number,
): number {
  return seconds / 60;
}

/* -------------------------------------------------------------------------- */
/* DISPLAY HELPERS                                                            */
/* -------------------------------------------------------------------------- */

export function formatDistance(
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

export function formatDuration(
  seconds: number,
): string {
  if (!Number.isFinite(seconds)) {
    return "—";
  }

  const totalMinutes =
    Math.round(seconds / 60);

  if (totalMinutes < 60) {
    return `${totalMinutes} min`;
  }

  const hours =
    Math.floor(
      totalMinutes / 60,
    );

  const minutes =
    totalMinutes % 60;

  if (minutes === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${minutes} min`;
}

/* -------------------------------------------------------------------------- */
/* ROUTE HELPERS                                                              */
/* -------------------------------------------------------------------------- */

export function getBestRoute(
  result: DirectionsResult,
): DirectionsRoute | null {
  if (
    result.status !== "OK" ||
    result.routes.length === 0
  ) {
    return null;
  }

  return result.routes[0];
}

export function getRouteMetrics(
  route: DirectionsRoute,
): RouteMetrics {
  return {
    distanceMeters:
      route.distanceMeters,

    durationSeconds:
      route.durationSeconds,

    distanceKm:
      metersToKilometers(
        route.distanceMeters,
      ),

    durationMinutes:
      secondsToMinutes(
        route.durationSeconds,
      ),
  };
}

/* -------------------------------------------------------------------------- */
/* MARKER HELPERS                                                             */
/* -------------------------------------------------------------------------- */

export function createMapMarker(
  id: string,
  type: MapMarkerType,
  position: Coordinates,
  options?: {
    title?: string;

    snippet?: string;

    assetUrl?: string;

    rotation?: number;

    visible?: boolean;
  },
): MapMarker {
  return {
    id,

    type,

    position,

    title: options?.title,

    snippet: options?.snippet,

    assetUrl: options?.assetUrl,

    rotation: options?.rotation,

    visible:
      options?.visible ??
      true,
  };
}

/* -------------------------------------------------------------------------- */
/* BOUNDS                                                                     */
/* -------------------------------------------------------------------------- */

export function calculateBounds(
  locations: readonly Coordinates[],
): MapBounds | null {
  if (locations.length === 0) {
    return null;
  }

  let north =
    locations[0].latitude;

  let south =
    locations[0].latitude;

  let east =
    locations[0].longitude;

  let west =
    locations[0].longitude;

  for (const location of locations) {
    north = Math.max(
      north,
      location.latitude,
    );

    south = Math.min(
      south,
      location.latitude,
    );

    east = Math.max(
      east,
      location.longitude,
    );

    west = Math.min(
      west,
      location.longitude,
    );
  }

  return {
    north,
    south,
    east,
    west,
  };
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const googleMapsTypes = {
  MSD_VERSION,

  CONTRACT_VERSION,

  APP_ID,

  GOOGLE_MAPS_STATUSES,

  MAP_MARKER_TYPES,

  isValidLatitude,

  isValidLongitude,

  isValidCoordinates,

  isGoogleMapsStatus,

  toGoogleLatLng,

  fromGoogleLatLng,

  calculateStraightLineDistanceMeters,

  metersToKilometers,

  secondsToMinutes,

  formatDistance,

  formatDuration,

  getBestRoute,

  getRouteMetrics,

  createMapMarker,

  calculateBounds,
};

export default googleMapsTypes;