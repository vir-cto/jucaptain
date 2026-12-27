// src/services/google-maps/distance-matrix.ts

/**
 * JuCaptain Google Maps Distance Matrix Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Calculate travel distance and duration between locations.
 * - Support Captain dispatch/navigation previews.
 * - Support multiple origins/destinations.
 *
 * Important:
 * - This service is for map/travel information.
 * - It must NOT independently calculate authoritative fares.
 * - ERP/backend pricing rules remain authoritative.
 * - Google Maps API credentials must come from environment configuration.
 */

export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface DistanceMatrixLocation {
  coordinates?: Coordinates;
  address?: string;
  placeId?: string;
}

export interface DistanceMatrixRequest {
  origins: DistanceMatrixLocation[];

  destinations: DistanceMatrixLocation[];

  travelMode?: google.maps.TravelMode;

  avoidHighways?: boolean;

  avoidTolls?: boolean;
}

export interface DistanceMatrixElement {
  originIndex: number;

  destinationIndex: number;

  distanceMeters: number;

  durationSeconds: number;

  distanceText: string;

  durationText: string;

  status: google.maps.DistanceMatrixElementStatus;
}

export interface DistanceMatrixResult {
  success: boolean;

  elements: DistanceMatrixElement[];

  originCount: number;

  destinationCount: number;

  message?: string;
}

export interface NearestDestinationResult {
  success: boolean;

  destinationIndex: number | null;

  distanceMeters: number | null;

  durationSeconds: number | null;

  distanceText?: string;

  durationText?: string;

  message?: string;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT TRAVEL MODE                                                        */
/* -------------------------------------------------------------------------- */

export const DEFAULT_TRAVEL_MODE =
  "DRIVING" as google.maps.TravelMode;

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
/* VALIDATE LOCATION                                                          */
/* -------------------------------------------------------------------------- */

function validateLocation(
  location: DistanceMatrixLocation,
): void {
  if (
    location.coordinates
  ) {
    validateCoordinates(
      location.coordinates,
    );

    return;
  }

  if (
    location.address?.trim()
  ) {
    return;
  }

  if (
    location.placeId?.trim()
  ) {
    return;
  }

  throw new Error(
    "Each location must contain coordinates, address, or placeId.",
  );
}

/* -------------------------------------------------------------------------- */
/* VALIDATE REQUEST                                                           */
/* -------------------------------------------------------------------------- */

function validateRequest(
  request: DistanceMatrixRequest,
): void {
  if (
    !request.origins.length
  ) {
    throw new Error(
      "At least one origin is required.",
    );
  }

  if (
    !request.destinations.length
  ) {
    throw new Error(
      "At least one destination is required.",
    );
  }

  request.origins.forEach(
    validateLocation,
  );

  request.destinations.forEach(
    validateLocation,
  );
}

/* -------------------------------------------------------------------------- */
/* CONVERT LOCATION                                                           */
/* -------------------------------------------------------------------------- */

// function convertLocation(
//   location: DistanceMatrixLocation,
// ): google.maps.LatLngLiteral | string {
//   if (
//     location.coordinates
//   ) {
//     return {
//       lat:
//         location.coordinates.lat,

//       lng:
//         location.coordinates.lng,
//     };
//   }

//   if (
//     location.placeId?.trim()
//   ) {
//   //   return {
//   //     placeId:
//   //       location.placeId.trim(),
//   //   } as google.maps.Place;
//   // }
//   if (location.placeId?.trim()) {
//   return {
//     placeId: location.placeId.trim(),
//   } as google.maps.Place;
// }

//   if (
//     location.address?.trim()
//   ) {
//     return location.address.trim();
//   }

//   throw new Error(
//     "Invalid Google Maps location.",
//   );
// }

function convertLocation(
  location: DistanceMatrixLocation,
): google.maps.LatLngLiteral | string {
  if (location.coordinates) {
    return {
      lat: location.coordinates.lat,
      lng: location.coordinates.lng,
    };
  }

  if (location.address?.trim()) {
    return location.address.trim();
  }

  throw new Error(
    "Invalid Google Maps location. Provide coordinates or an address.",
  );
}


/* -------------------------------------------------------------------------- */
/* DISTANCE MATRIX                                                             */
/* -------------------------------------------------------------------------- */

export async function getDistanceMatrix(
  request: DistanceMatrixRequest,
): Promise<DistanceMatrixResult> {
  try {
    validateRequest(
      request,
    );

    const maps =
      await loadGoogleMaps();

    const service =
      new maps.DistanceMatrixService();

    const response =
      await new Promise<{
        result:
          google.maps.DistanceMatrixResponse | null;

        status:
          google.maps.DistanceMatrixStatus;
      }>((resolve) => {
        service.getDistanceMatrix(
          {
            origins:
              request.origins.map(
                convertLocation,
              ),

            destinations:
              request.destinations.map(
                convertLocation,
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
          },

          (
            result,
            status,
          ) => {
            resolve({
              result,
              status: status as google.maps.DistanceMatrixStatus,
            });
          },
        );
      });

    if (
      response.status !==
      "OK"
    ) {
      return {
        success: false,
        elements: [],
        originCount:
          request.origins.length,
        destinationCount:
          request.destinations.length,
        message:
          getDistanceMatrixStatusMessage(
            response.status,
          ),
      };
    }

    if (!response.result) {
      return {
        success: false,
        elements: [],
        originCount:
          request.origins.length,
        destinationCount:
          request.destinations.length,
        message:
          "Google Maps returned no distance matrix result.",
      };
    }

    const elements: DistanceMatrixElement[] =
      [];

    response.result.rows.forEach(
      (
        row,
        originIndex,
      ) => {
        row.elements.forEach(
          (
            element,
            destinationIndex,
          ) => {
            elements.push({
              originIndex,

              destinationIndex,

              distanceMeters:
                element.distance?.value ??
                0,

              durationSeconds:
                element.duration?.value ??
                0,

              distanceText:
                element.distance?.text ??
                "0 m",

              durationText:
                element.duration?.text ??
                "0 min",
              status: status as google.maps.DistanceMatrixElementStatus,
            });
          },
        );
      },
    );

    return {
      success: true,

      elements,

      originCount:
        request.origins.length,

      destinationCount:
        request.destinations.length,

      message:
        "Distance matrix calculated successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain distance matrix error:",
      error,
    );

    return {
      success: false,

      elements: [],

      originCount:
        request.origins.length,

      destinationCount:
        request.destinations.length,

      message:
        error instanceof Error
          ? error.message
          : "Unable to calculate distance matrix.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* SINGLE DISTANCE                                                             */
/* -------------------------------------------------------------------------- */

export async function getDistance(
  origin: DistanceMatrixLocation,
  destination: DistanceMatrixLocation,
): Promise<
  DistanceMatrixElement | null
> {
  const result =
    await getDistanceMatrix({
      origins: [origin],

      destinations: [destination],

      travelMode:
        DEFAULT_TRAVEL_MODE,
    });

  if (
    !result.success
  ) {
    return null;
  }

  return (
    result.elements[0] ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* DISTANCE IN METERS                                                          */
/* -------------------------------------------------------------------------- */

export async function getDistanceMeters(
  origin: DistanceMatrixLocation,
  destination: DistanceMatrixLocation,
): Promise<number | null> {
  const result =
    await getDistance(
      origin,
      destination,
    );

  if (
    !result ||
    result.status !== "OK"
  ) {
    return null;
  }

  return result.distanceMeters;
}

/* -------------------------------------------------------------------------- */
/* DISTANCE IN KM                                                              */
/* -------------------------------------------------------------------------- */

export async function getDistanceKm(
  origin: DistanceMatrixLocation,
  destination: DistanceMatrixLocation,
): Promise<number | null> {
  const meters =
    await getDistanceMeters(
      origin,
      destination,
    );

  if (
    meters === null
  ) {
    return null;
  }

  return meters / 1000;
}

/* -------------------------------------------------------------------------- */
/* DURATION IN SECONDS                                                         */
/* -------------------------------------------------------------------------- */

export async function getDurationSeconds(
  origin: DistanceMatrixLocation,
  destination: DistanceMatrixLocation,
): Promise<number | null> {
  const result =
    await getDistance(
      origin,
      destination,
    );

  if (
    !result ||
    result.status !== "OK"
  ) {
    return null;
  }

  return result.durationSeconds;
}

/* -------------------------------------------------------------------------- */
/* DURATION IN MINUTES                                                         */
/* -------------------------------------------------------------------------- */

export async function getDurationMinutes(
  origin: DistanceMatrixLocation,
  destination: DistanceMatrixLocation,
): Promise<number | null> {
  const seconds =
    await getDurationSeconds(
      origin,
      destination,
    );

  if (
    seconds === null
  ) {
    return null;
  }

  return Math.ceil(
    seconds / 60,
  );
}

/* -------------------------------------------------------------------------- */
/* NEAREST DESTINATION                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Finds the nearest destination from a given origin.
 *
 * This can be useful when displaying nearby operational points.
 *
 * It does NOT perform authoritative dispatch assignment.
 * Captain assignment remains controlled by the backend dispatch engine.
 */
export async function findNearestDestination(
  origin: DistanceMatrixLocation,
  destinations: DistanceMatrixLocation[],
): Promise<NearestDestinationResult> {
  if (
    !destinations.length
  ) {
    return {
      success: false,

      destinationIndex: null,

      distanceMeters: null,

      durationSeconds: null,

      message:
        "No destinations were supplied.",
    };
  }

  const result =
    await getDistanceMatrix({
      origins: [origin],

      destinations,

      travelMode:
        DEFAULT_TRAVEL_MODE,
    });

  if (
    !result.success
  ) {
    return {
      success: false,

      destinationIndex: null,

      distanceMeters: null,

      durationSeconds: null,

      message:
        result.message,
    };
  }

  const validElements =
    result.elements.filter(
      (element) =>
        element.status ===
        "OK",
    );

  if (
    !validElements.length
  ) {
    return {
      success: false,

      destinationIndex: null,

      distanceMeters: null,

      durationSeconds: null,

      message:
        "No reachable destination was found.",
    };
  }

  const nearest =
    validElements.reduce(
      (
        current,
        candidate,
      ) =>
        candidate.distanceMeters <
        current.distanceMeters
          ? candidate
          : current,
    );

  return {
    success: true,

    destinationIndex:
      nearest.destinationIndex,

    distanceMeters:
      nearest.distanceMeters,

    durationSeconds:
      nearest.durationSeconds,

    distanceText:
      nearest.distanceText,

    durationText:
      nearest.durationText,
  };
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN -> PICKUP                                                           */
/* -------------------------------------------------------------------------- */

export async function getCaptainToPickupDistance(
  captainLocation: Coordinates,
  pickupLocation: Coordinates,
): Promise<DistanceMatrixElement | null> {
  return getDistance(
    {
      coordinates:
        captainLocation,
    },

    {
      coordinates:
        pickupLocation,
    },
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN -> DESTINATION                                                      */
/* -------------------------------------------------------------------------- */

export async function getCaptainToDestinationDistance(
  captainLocation: Coordinates,
  destinationLocation: Coordinates,
): Promise<DistanceMatrixElement | null> {
  return getDistance(
    {
      coordinates:
        captainLocation,
    },

    {
      coordinates:
        destinationLocation,
    },
  );
}

/* -------------------------------------------------------------------------- */
/* MULTIPLE PICKUP DISTANCES                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Calculates distances from one Captain location to multiple pickup points.
 *
 * The result is informational. The actual dispatch decision must come from
 * the backend dispatch engine.
 */
export async function getDistancesToPickups(
  captainLocation: Coordinates,
  pickupLocations: Coordinates[],
): Promise<DistanceMatrixResult> {
  return getDistanceMatrix({
    origins: [
      {
        coordinates:
          captainLocation,
      },
    ],

    destinations:
      pickupLocations.map(
        (location) => ({
          coordinates:
            location,
        }),
      ),

    travelMode:
      DEFAULT_TRAVEL_MODE,
  });
}

/* -------------------------------------------------------------------------- */
/* MULTIPLE CAPTAINS -> ONE PICKUP                                             */
/* -------------------------------------------------------------------------- */

/**
 * Calculates travel distance from several Captain locations to one pickup.
 *
 * This is useful for displaying dispatch information.
 * It must not independently assign the Captain.
 */
export async function getCaptainDistancesToPickup(
  captainLocations: Coordinates[],
  pickupLocation: Coordinates,
): Promise<DistanceMatrixResult> {
  return getDistanceMatrix({
    origins:
      captainLocations.map(
        (location) => ({
          coordinates:
            location,
        }),
      ),

    destinations: [
      {
        coordinates:
          pickupLocation,
      },
    ],

    travelMode:
      DEFAULT_TRAVEL_MODE,
  });
}

/* -------------------------------------------------------------------------- */
/* GOOGLE MAPS STATUS                                                          */
/* -------------------------------------------------------------------------- */

function getDistanceMatrixStatusMessage(
  status: google.maps.DistanceMatrixStatus,
): string {
  switch (status) {
    case "INVALID_REQUEST":
      return "The distance matrix request is invalid.";

    case "MAX_ELEMENTS_EXCEEDED":
      return "The distance matrix contains too many elements.";

    case "MAX_DIMENSIONS_EXCEEDED":
      return "The distance matrix contains too many origins or destinations.";

    case "OVER_QUERY_LIMIT":
      return "Google Maps request limit has been exceeded.";

    case "REQUEST_DENIED":
      return "Google Maps denied the distance matrix request. Check the API key and Maps configuration.";

    case "UNKNOWN_ERROR":
      return "Google Maps returned a temporary unknown error.";

    default:
      return "Google Maps distance information is currently unavailable.";
  }
}

/* -------------------------------------------------------------------------- */
/* FORMATTING                                                                  */
/* -------------------------------------------------------------------------- */

export function formatDistance(
  meters: number,
): string {
  if (
    !Number.isFinite(meters)
  ) {
    return "0 m";
  }

  if (
    meters < 1000
  ) {
    return `${Math.round(meters)} m`;
  }

  return `${(
    meters / 1000
  ).toFixed(1)} km`;
}

export function formatDuration(
  seconds: number,
): string {
  if (
    !Number.isFinite(seconds)
  ) {
    return "0 min";
  }

  const minutes =
    Math.ceil(
      seconds / 60,
    );

  if (
    minutes < 60
  ) {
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
/* RESET GOOGLE MAPS LOADER                                                    */
/* -------------------------------------------------------------------------- */

export function resetGoogleMapsLoader(): void {
  mapsScriptPromise = null;
}

/* -------------------------------------------------------------------------- */
/* DEFAULT EXPORT                                                             */
/* -------------------------------------------------------------------------- */

const distanceMatrixService = {
  loadGoogleMaps,

  getDistanceMatrix,

  getDistance,

  getDistanceMeters,

  getDistanceKm,

  getDurationSeconds,

  getDurationMinutes,

  findNearestDestination,

  getCaptainToPickupDistance,

  getCaptainToDestinationDistance,

  getDistancesToPickups,

  getCaptainDistancesToPickup,

  formatDistance,

  formatDuration,

  resetGoogleMapsLoader,
};

export default distanceMatrixService;