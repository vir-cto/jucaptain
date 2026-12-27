import { useCallback, useEffect, useRef, useState } from "react";

export interface GoogleMapsRoutePoint {
  latitude: number;
  longitude: number;
}

export interface GoogleMapsRouteRequest {
  origin: GoogleMapsRoutePoint;
  destination: GoogleMapsRoutePoint;
  waypoints?: GoogleMapsRoutePoint[];
  travelMode?: "DRIVING" | "WALKING" | "BICYCLING" | "TRANSIT";
}

export interface GoogleMapsRouteResult {
  distanceMeters: number;
  durationSeconds: number;
  distanceKm: number;
  durationMinutes: number;
  encodedPolyline?: string;
  startAddress?: string;
  endAddress?: string;
}

export interface UseGoogleMapsRouteOptions {
  enabled?: boolean;
  apiKey?: string;
  request?: GoogleMapsRouteRequest | null;
  autoFetch?: boolean;
}

export interface UseGoogleMapsRouteResult {
  route: GoogleMapsRouteResult | null;
  isLoading: boolean;
  error: string | null;

  fetchRoute: (
    routeRequest?: GoogleMapsRouteRequest
  ) => Promise<GoogleMapsRouteResult | null>;

  clearRoute: () => void;
}

const DEFAULT_TRAVEL_MODE = "DRIVING";

const isValidPoint = (
  point?: GoogleMapsRoutePoint
): boolean => {
  if (!point) {
    return false;
  }

  return (
    Number.isFinite(point.latitude) &&
    Number.isFinite(point.longitude) &&
    point.latitude >= -90 &&
    point.latitude <= 90 &&
    point.longitude >= -180 &&
    point.longitude <= 180
  );
};

const loadGoogleMapsScript = (
  apiKey: string
): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(
        new Error(
          "Google Maps can only be loaded in a browser."
        )
      );
      return;
    }

    if (
      window.google?.maps?.DirectionsService
    ) {
      resolve();
      return;
    }

    const existingScript =
      document.querySelector(
        'script[data-juone-google-maps="true"]'
      ) as HTMLScriptElement | null;

    if (existingScript) {
      existingScript.addEventListener(
        "load",
        () => resolve()
      );

      existingScript.addEventListener(
        "error",
        () =>
          reject(
            new Error(
              "Unable to load Google Maps."
            )
          )
      );

      return;
    }

    const script =
      document.createElement("script");

    script.src =
      `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
        apiKey
      )}&libraries=geometry`;

    script.async = true;
    script.defer = true;

    script.dataset.juoneGoogleMaps =
      "true";

    script.onload = () => resolve();

    script.onerror = () => {
      reject(
        new Error(
          "Unable to load Google Maps."
        )
      );
    };

    document.head.appendChild(script);
  });
};

const convertPoint = (
  point: GoogleMapsRoutePoint
): google.maps.LatLngLiteral => {
  return {
    lat: point.latitude,
    lng: point.longitude,
  };
};

const getRouteUsingGoogleMaps = (
  routeRequest: GoogleMapsRouteRequest
): Promise<GoogleMapsRouteResult> => {
  return new Promise((resolve, reject) => {
    if (
      typeof window === "undefined" ||
      !window.google?.maps
    ) {
      reject(
        new Error(
          "Google Maps is not available."
        )
      );
      return;
    }

    const directionsService =
      new window.google.maps.DirectionsService();

    const origin =
      convertPoint(routeRequest.origin);

    const destination =
      convertPoint(routeRequest.destination);

    const waypoints =
      routeRequest.waypoints?.filter(
        isValidPoint
      ).map((point) => ({
        location: convertPoint(point),
        stopover: true,
      })) || [];

    directionsService.route(
      {
        origin,
        destination,
        waypoints,
        travelMode:
          window.google.maps.TravelMode[
            routeRequest.travelMode ||
              DEFAULT_TRAVEL_MODE
          ],
        optimizeWaypoints: false,
      },
      (
        response,
        status
      ) => {
        if (
          status !==
            window.google.maps.DirectionsStatus.OK ||
          !response
        ) {
          reject(
            new Error(
              `Google Maps route request failed: ${status}`
            )
          );

          return;
        }

        const route =
          response.routes?.[0];

        if (!route) {
          reject(
            new Error(
              "No route was returned by Google Maps."
            )
          );

          return;
        }

        const legs = route.legs || [];

        const distanceMeters =
          legs.reduce(
            (total, leg) =>
              total +
              (leg.distance?.value || 0),
            0
          );

        const durationSeconds =
          legs.reduce(
            (total, leg) =>
              total +
              (leg.duration?.value || 0),
            0
          );

        const result: GoogleMapsRouteResult =
          {
            distanceMeters,
            durationSeconds,
            distanceKm:
              distanceMeters / 1000,
            durationMinutes:
              durationSeconds / 60,
            encodedPolyline:
              route.overview_polyline,
            startAddress:
              legs[0]?.start_address,
            endAddress:
              legs[legs.length - 1]
                ?.end_address,
          };

        resolve(result);
      }
    );
  });
};

const useGoogleMapsRoute = (
  options: UseGoogleMapsRouteOptions = {}
): UseGoogleMapsRouteResult => {
  const {
    enabled = true,
    apiKey,
    request = null,
    autoFetch = true,
  } = options;

  const [route, setRoute] =
    useState<GoogleMapsRouteResult | null>(
      null
    );

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const requestIdRef =
    useRef(0);

  const fetchRoute = useCallback(
    async (
      routeRequest?: GoogleMapsRouteRequest
    ): Promise<GoogleMapsRouteResult | null> => {
      const activeRequest =
        routeRequest || request;

      if (!enabled) {
        return null;
      }

      if (!activeRequest) {
        setError(
          "A route request is required."
        );

        return null;
      }

      if (
        !isValidPoint(
          activeRequest.origin
        )
      ) {
        setError(
          "Invalid route origin coordinates."
        );

        return null;
      }

      if (
        !isValidPoint(
          activeRequest.destination
        )
      ) {
        setError(
          "Invalid route destination coordinates."
        );

        return null;
      }

      if (
        activeRequest.waypoints?.some(
          (point) => !isValidPoint(point)
        )
      ) {
        setError(
          "One or more route waypoints are invalid."
        );

        return null;
      }

      if (!apiKey) {
        setError(
          "Google Maps API key is not configured."
        );

        return null;
      }

      const currentRequestId =
        ++requestIdRef.current;

      setIsLoading(true);
      setError(null);

      try {
        await loadGoogleMapsScript(
          apiKey
        );

        const result =
          await getRouteUsingGoogleMaps(
            activeRequest
          );

        if (
          currentRequestId !==
          requestIdRef.current
        ) {
          return null;
        }

        setRoute(result);

        return result;
      } catch (routeError) {
        if (
          currentRequestId !==
          requestIdRef.current
        ) {
          return null;
        }

        const message =
          routeError instanceof Error
            ? routeError.message
            : "Unable to calculate route.";

        setError(message);
        setRoute(null);

        return null;
      } finally {
        if (
          currentRequestId ===
          requestIdRef.current
        ) {
          setIsLoading(false);
        }
      }
    },
    [
      apiKey,
      enabled,
      request,
    ]
  );

  const clearRoute = useCallback(() => {
    requestIdRef.current += 1;

    setRoute(null);
    setError(null);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (
      !enabled ||
      !autoFetch ||
      !request
    ) {
      return;
    }

    void fetchRoute(request);
  }, [
    autoFetch,
    enabled,
    fetchRoute,
    request,
  ]);

  return {
    route,
    isLoading,
    error,
    fetchRoute,
    clearRoute,
  };
};

export default useGoogleMapsRoute;