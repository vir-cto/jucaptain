// src/services/google-maps/directions-service.ts

/**
 * JuCaptain Google Maps Directions Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Route calculation for Captain navigation.
 * - Pickup -> destination directions.
 * - Distance and duration information.
 * - Route geometry for map rendering.
 *
 * IMPORTANT:
 * - Google Maps is an external maps integration.
 * - API keys must come from environment configuration.
 * - Never put Cashfree secrets or Firebase Admin credentials here.
 * - Route/fare calculations that affect authoritative pricing must not
 *   be decided by this client service.
 * - ERP/backend pricing rules remain authoritative.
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

export interface DirectionsWaypoint {
  location: Coordinates;
  stopover?: boolean;
}

export interface DirectionsRequest {
  origin: Coordinates;
  destination: Coordinates;

  waypoints?: DirectionsWaypoint[];

  travelMode?: google.maps.TravelMode;

  avoidHighways?: boolean;

  avoidTolls?: boolean;

  optimizeWaypoints?: boolean;
}

export interface DirectionsLeg {
  distanceMeters: number;
  durationSeconds: number;

  startLocation: Coordinates;
  endLocation: Coordinates;

  startAddress?: string;
  endAddress?: string;
}

export interface DirectionsRoute {
  distanceMeters: number;
  durationSeconds: number;

  startLocation: Coordinates;
  endLocation: Coordinates;

  polyline: string;

  bounds?: {
    north: number;
    south: number;
    east: number;
    west: number;
  };

  legs: DirectionsLeg[];

  waypointOrder?: number[];
}

export interface DirectionsResult {
  success: boolean;

  routes: DirectionsRoute[];

  selectedRoute?: DirectionsRoute;

  message?: string;
}

export interface DirectionsError {
  code:
    | "INVALID_REQUEST"
    | "NOT_FOUND"
    | "ZERO_RESULTS"
    | "OVER_QUERY_LIMIT"
    | "REQUEST_DENIED"
    | "UNKNOWN_ERROR"
    | "NETWORK_ERROR"
    | "GOOGLE_MAPS_UNAVAILABLE";

  message: string;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT TRAVEL MODE                                                        */
/* -------------------------------------------------------------------------- */

export const DEFAULT_TRAVEL_MODE =
  "DRIVING" as google.maps.TravelMode;

/* -------------------------------------------------------------------------- */
/* GOOGLE MAPS API KEY                                                        */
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
/* BROWSER CHECK                                                              */
/* -------------------------------------------------------------------------- */

function isBrowser(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof document !== "undefined"
  );
}

/* -------------------------------------------------------------------------- */
/* VALIDATE COORDINATES                                                       */
/* -------------------------------------------------------------------------- */

function validateCoordinates(
  coordinates: Coordinates,
): void {
  if (
    !Number.isFinite(coordinates.lat) ||
    !Number.isFinite(coordinates.lng)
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
/* VALIDATE REQUEST                                                           */
/* -------------------------------------------------------------------------- */

function validateDirectionsRequest(
  request: DirectionsRequest,
): void {
  validateCoordinates(request.origin);

  validateCoordinates(
    request.destination,
  );

  request.waypoints?.forEach(
    (waypoint) => {
      validateCoordinates(
        waypoint.location,
      );
    },
  );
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

      const apiKey =
        getGoogleMapsApiKey();

      script.src =
        `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
          apiKey,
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
/* CONVERT LAT LNG                                                             */
/* -------------------------------------------------------------------------- */

function toLatLng(
  coordinates: Coordinates,
): google.maps.LatLngLiteral {
  return {
    lat: coordinates.lat,
    lng: coordinates.lng,
  };
}

/* -------------------------------------------------------------------------- */
/* CONVERT ROUTE LEG                                                           */
/* -------------------------------------------------------------------------- */

function convertRouteLeg(
  leg: google.maps.DirectionsLeg,
): DirectionsLeg {
  return {
    distanceMeters:
      leg.distance?.value ?? 0,

    durationSeconds:
      leg.duration?.value ?? 0,

    startLocation: {
      lat:
        leg.start_location.lat(),

      lng:
        leg.start_location.lng(),
    },

    endLocation: {
      lat:
        leg.end_location.lat(),

      lng:
        leg.end_location.lng(),
    },

    startAddress:
      leg.start_address,

    endAddress:
      leg.end_address,
  };
}

/* -------------------------------------------------------------------------- */
/* CONVERT ROUTE                                                              */
/* -------------------------------------------------------------------------- */

function convertRoute(
  route: google.maps.DirectionsRoute,
): DirectionsRoute {
  const legs =
    route.legs.map(
      convertRouteLeg,
    );

  const distanceMeters =
    legs.reduce(
      (
        total,
        leg,
      ) =>
        total +
        leg.distanceMeters,
      0,
    );

  const durationSeconds =
    legs.reduce(
      (
        total,
        leg,
      ) =>
        total +
        leg.durationSeconds,
      0,
    );

  const firstLeg =
    legs[0];

  const lastLeg =
    legs[legs.length - 1];

  const bounds =
    route.bounds
      ? {
          north:
            route.bounds
              .getNorthEast()
              .lat(),

          south:
            route.bounds
              .getSouthWest()
              .lat(),

          east:
            route.bounds
              .getNorthEast()
              .lng(),

          west:
            route.bounds
              .getSouthWest()
              .lng(),
        }
      : undefined;

  return {
    distanceMeters,

    durationSeconds,

    startLocation:
      firstLeg?.startLocation ?? {
        lat: 0,
        lng: 0,
      },

    endLocation:
      lastLeg?.endLocation ?? {
        lat: 0,
        lng: 0,
      },

    polyline:
      route.overview_polyline,

    bounds,

    legs,

    waypointOrder:
      route.waypoint_order,
  };
}

/* -------------------------------------------------------------------------- */
/* STATUS ERROR                                                                */
/* -------------------------------------------------------------------------- */

function getDirectionsError(
  status: google.maps.DirectionsStatus,
): DirectionsError {
  switch (status) {
    case "INVALID_REQUEST":
      return {
        code: "INVALID_REQUEST",
        message:
          "The directions request is invalid.",
      };

    case "NOT_FOUND":
      return {
        code: "NOT_FOUND",
        message:
          "One or more locations could not be found.",
      };

    case "ZERO_RESULTS":
      return {
        code: "ZERO_RESULTS",
        message:
          "No route could be found between the selected locations.",
      };

    case "OVER_QUERY_LIMIT":
      return {
        code: "OVER_QUERY_LIMIT",
        message:
          "Google Maps request limit has been exceeded.",
      };

    case "REQUEST_DENIED":
      return {
        code: "REQUEST_DENIED",
        message:
          "Google Maps denied the directions request. Check the API key and Maps configuration.",
      };

    case "UNKNOWN_ERROR":
      return {
        code: "UNKNOWN_ERROR",
        message:
          "Google Maps returned a temporary unknown error.",
      };

    default:
      return {
        code: "GOOGLE_MAPS_UNAVAILABLE",
        message:
          "Google Maps directions are currently unavailable.",
      };
  }
}

/* -------------------------------------------------------------------------- */
/* GET DIRECTIONS                                                              */
/* -------------------------------------------------------------------------- */

export async function getDirections(
  request: DirectionsRequest,
): Promise<DirectionsResult> {
  try {
    validateDirectionsRequest(
      request,
    );

    const maps =
      await loadGoogleMaps();

    const service =
      new maps.DirectionsService();

    const result =
      await new Promise<{
        result:
          google.maps.DirectionsResult | null;

        status:
          google.maps.DirectionsStatus;
      }>((resolve) => {
        service.route(
          {
            origin:
              toLatLng(
                request.origin,
              ),

            destination:
              toLatLng(
                request.destination,
              ),

            waypoints:
              request.waypoints?.map(
                (waypoint) => ({
                  location:
                    toLatLng(
                      waypoint.location,
                    ),

                  stopover:
                    waypoint.stopover ??
                    true,
                }),
              ),

            travelMode:
              request.travelMode ??
              DEFAULT_TRAVEL_MODE,

            avoidHighways:
              request.avoidHighways ??
              false,

            avoidTolls:
              request.avoidTolls ??
              false,

            optimizeWaypoints:
              request.optimizeWaypoints ??
              false,

            provideRouteAlternatives:
              true,
          },
          (
            directionsResult,
            status,
          ) => {
            resolve({
              result:
                directionsResult,

              // status
              status: status as google.maps.DirectionsStatus,
            });
          },
        );
      });

    if (
      result.status !==
      "OK"
    ) {
      const error =
        getDirectionsError(
          result.status,
        );

      return {
        success: false,
        routes: [],
        message:
          error.message,
      };
    }

    if (!result.result) {
      return {
        success: false,
        routes: [],
        message:
          "Google Maps returned no directions result.",
      };
    }

    const routes =
      result.result.routes.map(
        convertRoute,
      );

    return {
      success: true,
      routes,

      selectedRoute:
        routes[0],

      message:
        "Directions calculated successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain directions error:",
      error,
    );

    return {
      success: false,
      routes: [],
      message:
        error instanceof Error
          ? error.message
          : "Unable to calculate directions.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* GET BEST ROUTE                                                              */
/* -------------------------------------------------------------------------- */

export async function getBestRoute(
  request: DirectionsRequest,
): Promise<DirectionsRoute | null> {
  const result =
    await getDirections(
      request,
    );

  if (!result.success) {
    return null;
  }

  return (
    result.selectedRoute ??
    result.routes[0] ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* GET DISTANCE                                                                */
/* -------------------------------------------------------------------------- */

export async function getRouteDistanceMeters(
  request: DirectionsRequest,
): Promise<number | null> {
  const route =
    await getBestRoute(
      request,
    );

  return route?.distanceMeters ??
    null;
}

/* -------------------------------------------------------------------------- */
/* GET DISTANCE IN KILOMETERS                                                  */
/* -------------------------------------------------------------------------- */

export async function getRouteDistanceKm(
  request: DirectionsRequest,
): Promise<number | null> {
  const meters =
    await getRouteDistanceMeters(
      request,
    );

  if (meters === null) {
    return null;
  }

  return meters / 1000;
}

/* -------------------------------------------------------------------------- */
/* GET DURATION                                                                */
/* -------------------------------------------------------------------------- */

export async function getRouteDurationSeconds(
  request: DirectionsRequest,
): Promise<number | null> {
  const route =
    await getBestRoute(
      request,
    );

  return route?.durationSeconds ??
    null;
}

/* -------------------------------------------------------------------------- */
/* GET DURATION IN MINUTES                                                     */
/* -------------------------------------------------------------------------- */

export async function getRouteDurationMinutes(
  request: DirectionsRequest,
): Promise<number | null> {
  const seconds =
    await getRouteDurationSeconds(
      request,
    );

  if (seconds === null) {
    return null;
  }

  return Math.ceil(
    seconds / 60,
  );
}

/* -------------------------------------------------------------------------- */
/* GET ROUTE POLYLINE                                                          */
/* -------------------------------------------------------------------------- */

export async function getRoutePolyline(
  request: DirectionsRequest,
): Promise<string | null> {
  const route =
    await getBestRoute(
      request,
    );

  return route?.polyline ??
    null;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN NAVIGATION REQUEST                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Standard navigation helper for JuCaptain.
 *
 * Example:
 *
 * Captain current location
 *          ↓
 *      pickup point
 *          ↓
 *      destination
 *
 * For a multi-stop operational job, pass waypoints.
 */
export async function getCaptainNavigationRoute(
  currentLocation: Coordinates,
  destination: Coordinates,
  waypoints: DirectionsWaypoint[] = [],
): Promise<DirectionsResult> {
  return getDirections({
    origin: currentLocation,

    destination,

    waypoints,

    travelMode:
      DEFAULT_TRAVEL_MODE,

    avoidHighways: false,

    avoidTolls: false,

    optimizeWaypoints: false,
  });
}

/* -------------------------------------------------------------------------- */
/* MULTI-STOP NAVIGATION                                                       */
/* -------------------------------------------------------------------------- */

/**
 * Useful for JuCaptain's multi-vendor pickup flow.
 *
 * The backend/dispatch engine remains responsible for the authoritative
 * sequence of operational pickup stops.
 */
export async function getMultiStopRoute(
  origin: Coordinates,
  destination: Coordinates,
  stops: DirectionsWaypoint[],
): Promise<DirectionsResult> {
  return getDirections({
    origin,

    destination,

    waypoints: stops,

    travelMode:
      DEFAULT_TRAVEL_MODE,

    optimizeWaypoints: false,
  });
}

/* -------------------------------------------------------------------------- */
/* FORMAT DISTANCE                                                             */
/* -------------------------------------------------------------------------- */

export function formatDistance(
  meters: number,
): string {
  if (!Number.isFinite(meters)) {
    return "0 m";
  }

  if (meters < 1000) {
    return `${Math.round(meters)} m`;
  }

  return `${(meters / 1000).toFixed(1)} km`;
}

/* -------------------------------------------------------------------------- */
/* FORMAT DURATION                                                             */
/* -------------------------------------------------------------------------- */

export function formatDuration(
  seconds: number,
): string {
  if (!Number.isFinite(seconds)) {
    return "0 min";
  }

  const minutes =
    Math.ceil(
      seconds / 60,
    );

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours =
    Math.floor(
      minutes / 60,
    );

  const remainingMinutes =
    minutes % 60;

  if (
    remainingMinutes === 0
  ) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remainingMinutes} min`;
}

/* -------------------------------------------------------------------------- */
/* RESET SCRIPT CACHE                                                          */
/* -------------------------------------------------------------------------- */

export function resetGoogleMapsLoader(): void {
  mapsScriptPromise = null;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const directionsService = {
  loadGoogleMaps,

  isBrowser,

  getDirections,

  getBestRoute,

  getRouteDistanceMeters,

  getRouteDistanceKm,

  getRouteDurationSeconds,

  getRouteDurationMinutes,

  getRoutePolyline,

  getCaptainNavigationRoute,

  getMultiStopRoute,

  formatDistance,

  formatDuration,

  resetGoogleMapsLoader,
};

export default directionsService;