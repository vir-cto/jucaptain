// src/services/google-maps/geocoding-service.ts

/**
 * JuCaptain Google Maps Geocoding Service
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Purpose:
 * - Convert addresses into geographic coordinates.
 * - Convert geographic coordinates into readable addresses.
 * - Resolve pickup and destination locations for navigation.
 * - Provide place/address information to the JuCaptain UI.
 *
 * Important:
 * - Google Maps is an external map integration.
 * - This service does not decide authoritative pricing.
 * - This service does not assign Captains.
 * - This service does not modify Firestore business state.
 * - Dispatch remains controlled by the backend/dispatch engine.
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

export interface AddressComponents {
  formattedAddress: string;

  placeId?: string;

  streetNumber?: string;

  route?: string;

  neighborhood?: string;

  locality?: string;

  sublocality?: string;

  administrativeAreaLevel1?: string;

  administrativeAreaLevel2?: string;

  postalCode?: string;

  country?: string;

  countryCode?: string;
}

export interface GeocodingResult {
  success: boolean;

  coordinates?: Coordinates;

  address?: AddressComponents;

  rawFormattedAddress?: string;

  placeId?: string;

  locationType?: string;

  message?: string;
}

export interface GeocodingSearchResult {
  success: boolean;

  results: AddressComponents[];

  message?: string;
}

export interface ReverseGeocodingResult {
  success: boolean;

  coordinates?: Coordinates;

  address?: AddressComponents;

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
/* COORDINATE VALIDATION                                                       */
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
/* ADDRESS COMPONENT PARSER                                                    */
/* -------------------------------------------------------------------------- */

function parseAddressComponents(
  result: google.maps.GeocoderResult,
): AddressComponents {
  const address: AddressComponents = {
    formattedAddress:
      result.formatted_address,

    placeId:
      result.place_id,
  };

  result.address_components.forEach(
    (component) => {
      const types =
        component.types;

      if (
        types.includes(
          "street_number",
        )
      ) {
        address.streetNumber =
          component.long_name;
      }

      if (
        types.includes("route")
      ) {
        address.route =
          component.long_name;
      }

      if (
        types.includes(
          "neighborhood",
        )
      ) {
        address.neighborhood =
          component.long_name;
      }

      if (
        types.includes(
          "locality",
        )
      ) {
        address.locality =
          component.long_name;
      }

      if (
        types.includes(
          "sublocality",
        ) ||
        types.includes(
          "sublocality_level_1",
        )
      ) {
        address.sublocality =
          component.long_name;
      }

      if (
        types.includes(
          "administrative_area_level_1",
        )
      ) {
        address.administrativeAreaLevel1 =
          component.long_name;
      }

      if (
        types.includes(
          "administrative_area_level_2",
        )
      ) {
        address.administrativeAreaLevel2 =
          component.long_name;
      }

      if (
        types.includes(
          "postal_code",
        )
      ) {
        address.postalCode =
          component.long_name;
      }

      if (
        types.includes("country")
      ) {
        address.country =
          component.long_name;

        address.countryCode =
          component.short_name;
      }
    },
  );

  return address;
}

/* -------------------------------------------------------------------------- */
/* GEOCODE STATUS MESSAGE                                                      */
/* -------------------------------------------------------------------------- */

function getGeocodingStatusMessage(
  status: google.maps.GeocoderStatus,
): string {
  switch (status) {
    case "ZERO_RESULTS":
      return "No location could be found for the supplied address.";

    case "OVER_QUERY_LIMIT":
      return "Google Maps geocoding request limit has been exceeded.";

    case "REQUEST_DENIED":
      return "Google Maps denied the geocoding request. Check the API key and API configuration.";

    case "INVALID_REQUEST":
      return "The geocoding request is invalid.";

    case "UNKNOWN_ERROR":
      return "Google Maps returned a temporary unknown error.";

    default:
      return "Google Maps geocoding is currently unavailable.";
  }
}

/* -------------------------------------------------------------------------- */
/* ADDRESS -> COORDINATES                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Converts an address into coordinates.
 *
 * Example:
 * "Guntur, Andhra Pradesh"
 * -> { lat: ..., lng: ... }
 */
export async function geocodeAddress(
  address: string,
): Promise<GeocodingResult> {
  try {
    const trimmedAddress =
      address.trim();

    if (!trimmedAddress) {
      return {
        success: false,
        message:
          "Address is required.",
      };
    }

    const maps =
      await loadGoogleMaps();

    const geocoder =
      new maps.Geocoder();

    const response =
      await new Promise<{
        results: google.maps.GeocoderResult[];

        status: google.maps.GeocoderStatus;
      }>((resolve) => {
        geocoder.geocode(
          {
            address:
              trimmedAddress,
          },

          (
            results,
            status,
          ) => {
            resolve({
              results:
                results ?? [],

              status: status as google.maps.GeocoderStatus,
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
        message:
          getGeocodingStatusMessage(
            response.status,
          ),
      };
    }

    const result =
      response.results[0];

    if (!result) {
      return {
        success: false,
        message:
          "No geocoding result was returned.",
      };
    }

    const location =
      result.geometry.location;

    return {
      success: true,

      coordinates: {
        lat: location.lat(),
        lng: location.lng(),
      },

      address:
        parseAddressComponents(
          result,
        ),

      rawFormattedAddress:
        result.formatted_address,

      placeId:
        result.place_id,

      locationType:
        result.geometry
          .location_type,

      message:
        "Address geocoded successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain geocoding error:",
      error,
    );

    return {
      success: false,

      message:
        error instanceof Error
          ? error.message
          : "Unable to geocode address.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* COORDINATES -> ADDRESS                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Converts coordinates into a readable address.
 *
 * Useful for displaying:
 * - Captain current location
 * - Pickup location
 * - Destination
 * - Trip locations
 */
export async function reverseGeocode(
  coordinates: Coordinates,
): Promise<ReverseGeocodingResult> {
  try {
    validateCoordinates(
      coordinates,
    );

    const maps =
      await loadGoogleMaps();

    const geocoder =
      new maps.Geocoder();

    const response =
      await new Promise<{
        results: google.maps.GeocoderResult[];

        status: google.maps.GeocoderStatus;
      }>((resolve) => {
        geocoder.geocode(
          {
            location: {
              lat:
                coordinates.lat,

              lng:
                coordinates.lng,
            },
          },

          (
            results,
            status,
          ) => {
            resolve({
              results:
                results ?? [],

              status: status as google.maps.GeocoderStatus,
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

        coordinates,

        message:
          getGeocodingStatusMessage(
            response.status,
          ),
      };
    }

    const result =
      response.results[0];

    if (!result) {
      return {
        success: false,

        coordinates,

        message:
          "No address was found for the supplied coordinates.",
      };
    }

    return {
      success: true,

      coordinates,

      address:
        parseAddressComponents(
          result,
        ),

      message:
        "Coordinates reverse geocoded successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain reverse geocoding error:",
      error,
    );

    return {
      success: false,

      coordinates,

      message:
        error instanceof Error
          ? error.message
          : "Unable to reverse geocode coordinates.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* ADDRESS SEARCH                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Returns multiple address candidates for a search string.
 *
 * Useful for pickup/destination search UI.
 */
export async function searchAddresses(
  query: string,
): Promise<GeocodingSearchResult> {
  try {
    const trimmedQuery =
      query.trim();

    if (!trimmedQuery) {
      return {
        success: false,

        results: [],

        message:
          "Search query is required.",
      };
    }

    const maps =
      await loadGoogleMaps();

    const geocoder =
      new maps.Geocoder();

    const response =
      await new Promise<{
        results: google.maps.GeocoderResult[];

        status: google.maps.GeocoderStatus;
      }>((resolve) => {
        geocoder.geocode(
          {
            address:
              trimmedQuery,
          },

          (
            results,
            status,
          ) => {
            resolve({
              results:
                results ?? [],

              status: status as google.maps.GeocoderStatus,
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

        results: [],

        message:
          getGeocodingStatusMessage(
            response.status,
          ),
      };
    }

    const results =
      response.results.map(
        parseAddressComponents,
      );

    return {
      success: true,

      results,

      message:
        "Address search completed successfully.",
    };
  } catch (error) {
    console.error(
      "JuCaptain address search error:",
      error,
    );

    return {
      success: false,

      results: [],

      message:
        error instanceof Error
          ? error.message
          : "Unable to search addresses.",
    };
  }
}

/* -------------------------------------------------------------------------- */
/* PICKUP LOCATION                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Resolves a pickup address into coordinates.
 */
export async function resolvePickupLocation(
  pickupAddress: string,
): Promise<GeocodingResult> {
  return geocodeAddress(
    pickupAddress,
  );
}

/* -------------------------------------------------------------------------- */
/* DESTINATION LOCATION                                                        */
/* -------------------------------------------------------------------------- */

/**
 * Resolves a destination address into coordinates.
 */
export async function resolveDestinationLocation(
  destinationAddress: string,
): Promise<GeocodingResult> {
  return geocodeAddress(
    destinationAddress,
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN CURRENT LOCATION                                                    */
/* -------------------------------------------------------------------------- */

/**
 * Converts Captain's current coordinates into a readable address.
 *
 * This is presentation/location information only.
 * The realtime Captain location contract remains:
 *
 * captain_locations/{captainId}
 */
export async function resolveCaptainCurrentAddress(
  coordinates: Coordinates,
): Promise<ReverseGeocodingResult> {
  return reverseGeocode(
    coordinates,
  );
}

/* -------------------------------------------------------------------------- */
/* ADDRESS DISPLAY                                                             */
/* -------------------------------------------------------------------------- */

export function getShortAddress(
  address?: AddressComponents,
): string {
  if (!address) {
    return "";
  }

  const parts: string[] =
    [];

  if (
    address.streetNumber
  ) {
    parts.push(
      address.streetNumber,
    );
  }

  if (
    address.route
  ) {
    parts.push(
      address.route,
    );
  }

  if (
    address.locality
  ) {
    parts.push(
      address.locality,
    );
  }

  if (
    address.administrativeAreaLevel1
  ) {
    parts.push(
      address.administrativeAreaLevel1,
    );
  }

  return parts.join(", ");
}

/* -------------------------------------------------------------------------- */
/* CITY                                                                         */
/* -------------------------------------------------------------------------- */

export function getCity(
  address?: AddressComponents,
): string {
  if (!address) {
    return "";
  }

  return (
    address.locality ??
    address.sublocality ??
    address.administrativeAreaLevel2 ??
    ""
  );
}

/* -------------------------------------------------------------------------- */
/* STATE                                                                        */
/* -------------------------------------------------------------------------- */

export function getState(
  address?: AddressComponents,
): string {
  return (
    address?.administrativeAreaLevel1 ??
    ""
  );
}

/* -------------------------------------------------------------------------- */
/* PINCODE                                                                      */
/* -------------------------------------------------------------------------- */

export function getPincode(
  address?: AddressComponents,
): string {
  return (
    address?.postalCode ??
    ""
  );
}

/* -------------------------------------------------------------------------- */
/* COUNTRY                                                                     */
/* -------------------------------------------------------------------------- */

export function getCountry(
  address?: AddressComponents,
): string {
  return (
    address?.country ??
    ""
  );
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

const geocodingService = {
  loadGoogleMaps,

  validateCoordinates,

  geocodeAddress,

  reverseGeocode,

  searchAddresses,

  resolvePickupLocation,

  resolveDestinationLocation,

  resolveCaptainCurrentAddress,

  getShortAddress,

  getCity,

  getState,

  getPincode,

  getCountry,

  resetGoogleMapsLoader,
};

export default geocodingService;