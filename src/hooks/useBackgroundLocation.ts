import { useCallback, useEffect, useRef, useState } from "react";

export type CaptainOnlineStatus = "ONLINE" | "OFFLINE";

export type CaptainAvailabilityStatus =
  | "AVAILABLE"
  | "BUSY"
  | "BLOCKED";

export interface CaptainLocation {
  captainId: string;
  latitude: number;
  longitude: number;
  accuracyMeters: number;
  heading?: number;
  speedKmh?: number;
  onlineStatus: CaptainOnlineStatus;
  availabilityStatus: CaptainAvailabilityStatus;
  updatedAt: number;
}

export interface UseBackgroundLocationOptions {
  captainId: string;
  enabled?: boolean;
  onlineStatus?: CaptainOnlineStatus;
  availabilityStatus?: CaptainAvailabilityStatus;
  heartbeatIntervalMs?: number;
  onLocationUpdate?: (
    location: CaptainLocation
  ) => void | Promise<void>;
  onError?: (error: Error) => void;
}

export interface UseBackgroundLocationResult {
  location: CaptainLocation | null;
  isTracking: boolean;
  isSupported: boolean;
  error: string | null;
  startTracking: () => void;
  stopTracking: () => void;
  requestPermission: () => Promise<GeolocationPosition | null>;
}

const DEFAULT_HEARTBEAT_INTERVAL_MS = 10000;

const isValidCoordinate = (
  latitude: number,
  longitude: number
): boolean => {
  return (
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180
  );
};

const convertSpeedToKmh = (
  speedMetersPerSecond: number | null
): number | undefined => {
  if (
    speedMetersPerSecond === null ||
    !Number.isFinite(speedMetersPerSecond) ||
    speedMetersPerSecond < 0
  ) {
    return undefined;
  }

  return Number(
    (speedMetersPerSecond * 3.6).toFixed(2)
  );
};

const getErrorMessage = (
  error: GeolocationPositionError
): string => {
  switch (error.code) {
    case error.PERMISSION_DENIED:
      return "Location permission was denied.";

    case error.POSITION_UNAVAILABLE:
      return "Captain location is currently unavailable.";

    case error.TIMEOUT:
      return "Location request timed out.";

    default:
      return "Unable to get Captain location.";
  }
};

const useBackgroundLocation = (
  options: UseBackgroundLocationOptions
): UseBackgroundLocationResult => {
  const {
    captainId,
    enabled = false,
    onlineStatus = "ONLINE",
    availabilityStatus = "AVAILABLE",
    heartbeatIntervalMs = DEFAULT_HEARTBEAT_INTERVAL_MS,
    onLocationUpdate,
    onError,
  } = options;

  const [location, setLocation] =
    useState<CaptainLocation | null>(null);

  const [isTracking, setIsTracking] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string | null>(null);

  const watchIdRef =
    useRef<number | null>(null);

  const heartbeatRef =
    useRef<ReturnType<typeof setInterval> | null>(null);

  const latestPositionRef =
    useRef<GeolocationPosition | null>(null);

  const isMountedRef =
    useRef<boolean>(true);

  const onLocationUpdateRef =
    useRef(onLocationUpdate);

  const onErrorRef =
    useRef(onError);

  useEffect(() => {
    onLocationUpdateRef.current =
      onLocationUpdate;
  }, [onLocationUpdate]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const isSupported =
    typeof window !== "undefined" &&
    "geolocation" in navigator;

  const reportError = useCallback(
    (message: string) => {
      const locationError = new Error(message);

      if (isMountedRef.current) {
        setError(message);
      }

      onErrorRef.current?.(locationError);
    },
    []
  );

  const buildLocation = useCallback(
    (
      position: GeolocationPosition
    ): CaptainLocation | null => {
      const {
        latitude,
        longitude,
        accuracy,
        heading,
        speed,
      } = position.coords;

      if (
        !isValidCoordinate(
          latitude,
          longitude
        )
      ) {
        return null;
      }

      if (
        !Number.isFinite(accuracy) ||
        accuracy < 0
      ) {
        return null;
      }

      return {
        captainId,
        latitude,
        longitude,
        accuracyMeters: Number(
          accuracy.toFixed(2)
        ),
        ...(heading !== null &&
        Number.isFinite(heading)
          ? {
              heading: Number(
                heading.toFixed(2)
              ),
            }
          : {}),
        ...(convertSpeedToKmh(speed)
          ? {
              speedKmh:
                convertSpeedToKmh(speed),
            }
          : {}),
        onlineStatus,
        availabilityStatus,
        updatedAt: Date.now(),
      };
    },
    [
      captainId,
      onlineStatus,
      availabilityStatus,
    ]
  );

  const publishLatestPosition =
    useCallback(() => {
      const latestPosition =
        latestPositionRef.current;

      if (!latestPosition) {
        return;
      }

      const captainLocation =
        buildLocation(latestPosition);

      if (!captainLocation) {
        reportError(
          "Received invalid Captain location."
        );
        return;
      }

      if (isMountedRef.current) {
        setLocation(captainLocation);
        setError(null);
      }

      /*
       * The MSD defines the location contract and
       * captain_locations/{captainId}, but does not
       * define a specific frontend service function.
       *
       * Pass the location to the service layer through
       * onLocationUpdate instead of inventing a Firebase
       * write implementation inside this hook.
       */
      void onLocationUpdateRef.current?.(
        captainLocation
      );
    }, [
      buildLocation,
      reportError,
    ]);

  const handlePosition =
    useCallback(
      (position: GeolocationPosition) => {
        latestPositionRef.current =
          position;

        publishLatestPosition();
      },
      [publishLatestPosition]
    );

  const handlePositionError =
    useCallback(
      (positionError: GeolocationPositionError) => {
        const message =
          getErrorMessage(positionError);

        reportError(message);
      },
      [reportError]
    );

  const startTracking = useCallback(() => {
    if (!isSupported) {
      reportError(
        "Geolocation is not supported by this device or browser."
      );
      return;
    }

    if (!captainId) {
      reportError(
        "Captain ID is required to start location tracking."
      );
      return;
    }

    if (watchIdRef.current !== null) {
      return;
    }

    setError(null);

    const watchId =
      navigator.geolocation.watchPosition(
        handlePosition,
        handlePositionError,
        {
          enableHighAccuracy: true,
          maximumAge: 5000,
          timeout: 15000,
        }
      );

    watchIdRef.current = watchId;

    if (isMountedRef.current) {
      setIsTracking(true);
    }

    if (heartbeatRef.current !== null) {
      clearInterval(
        heartbeatRef.current
      );
    }

    heartbeatRef.current =
      setInterval(() => {
        publishLatestPosition();
      }, heartbeatIntervalMs);
  }, [
    captainId,
    handlePosition,
    handlePositionError,
    heartbeatIntervalMs,
    isSupported,
    publishLatestPosition,
    reportError,
  ]);

  const stopTracking = useCallback(() => {
    if (
      typeof navigator !== "undefined" &&
      navigator.geolocation &&
      watchIdRef.current !== null
    ) {
      navigator.geolocation.clearWatch(
        watchIdRef.current
      );
    }

    watchIdRef.current = null;

    if (heartbeatRef.current !== null) {
      clearInterval(
        heartbeatRef.current
      );

      heartbeatRef.current = null;
    }

    latestPositionRef.current = null;

    if (isMountedRef.current) {
      setIsTracking(false);
    }
  }, []);

  const requestPermission =
    useCallback(async (): Promise<GeolocationPosition | null> => {
      if (!isSupported) {
        reportError(
          "Geolocation is not supported by this device or browser."
        );

        return null;
      }

      return new Promise(
        (resolve) => {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              latestPositionRef.current =
                position;

              const captainLocation =
                buildLocation(position);

              if (captainLocation) {
                if (isMountedRef.current) {
                  setLocation(
                    captainLocation
                  );
                  setError(null);
                }
              }

              resolve(position);
            },
            (positionError) => {
              reportError(
                getErrorMessage(
                  positionError
                )
              );

              resolve(null);
            },
            {
              enableHighAccuracy: true,
              maximumAge: 0,
              timeout: 15000,
            }
          );
        }
      );
    }, [
      buildLocation,
      isSupported,
      reportError,
    ]);

  useEffect(() => {
    if (!enabled) {
      stopTracking();
      return;
    }

    startTracking();

    return () => {
      stopTracking();
    };
  }, [
    enabled,
    startTracking,
    stopTracking,
  ]);

  useEffect(() => {
    return () => {
      if (
        watchIdRef.current !== null &&
        typeof navigator !== "undefined" &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(
          watchIdRef.current
        );
      }

      if (heartbeatRef.current !== null) {
        clearInterval(
          heartbeatRef.current
        );
      }
    };
  }, []);

  return {
    location,
    isTracking,
    isSupported,
    error,
    startTracking,
    stopTracking,
    requestPermission,
  };
};

export default useBackgroundLocation;