import { useCallback, useEffect, useState } from "react";

export type DutyStatus =
  | "ONLINE"
  | "OFFLINE";

export interface UseDutyStatusOptions {
  initialStatus?: DutyStatus;
  enabled?: boolean;

  /**
   * Called whenever the Captain changes duty status.
   * Connect this to the actual backend/Firebase service.
   */
  onStatusChange?: (
    status: DutyStatus
  ) => void | Promise<void>;

  /**
   * Called when a backend/service error occurs.
   */
  onError?: (error: Error) => void;
}

export interface UseDutyStatusResult {
  dutyStatus: DutyStatus;

  isOnline: boolean;
  isOffline: boolean;

  isUpdating: boolean;
  error: string | null;

  setDutyStatus: (
    status: DutyStatus
  ) => Promise<void>;

  goOnline: () => Promise<void>;
  goOffline: () => Promise<void>;

  toggleDutyStatus: () => Promise<void>;

  clearError: () => void;
}

const DUTY_STATUS_STORAGE_KEY =
  "juone_captain_duty_status";

const DEFAULT_DUTY_STATUS: DutyStatus =
  "OFFLINE";

const getStoredDutyStatus = (): DutyStatus => {
  if (typeof window === "undefined") {
    return DEFAULT_DUTY_STATUS;
  }

  try {
    const storedStatus =
      window.localStorage.getItem(
        DUTY_STATUS_STORAGE_KEY
      );

    if (
      storedStatus === "ONLINE" ||
      storedStatus === "OFFLINE"
    ) {
      return storedStatus;
    }

    return DEFAULT_DUTY_STATUS;
  } catch {
    return DEFAULT_DUTY_STATUS;
  }
};

const saveDutyStatus = (
  status: DutyStatus
): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(
      DUTY_STATUS_STORAGE_KEY,
      status
    );
  } catch {
    // Local storage failure should not
    // break duty status handling.
  }
};

const useDutyStatus = (
  options: UseDutyStatusOptions = {}
): UseDutyStatusResult => {
  const {
    initialStatus,
    enabled = true,
    onStatusChange,
    onError,
  } = options;

  const [dutyStatus, setDutyStatusState] =
    useState<DutyStatus>(() => {
      if (initialStatus) {
        return initialStatus;
      }

      return getStoredDutyStatus();
    });

  const [isUpdating, setIsUpdating] =
    useState<boolean>(false);

  const [error, setError] =
    useState<string | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const setDutyStatus = useCallback(
    async (status: DutyStatus) => {
      if (!enabled) {
        return;
      }

      if (
        status !== "ONLINE" &&
        status !== "OFFLINE"
      ) {
        const invalidStatusError =
          new Error(
            "Invalid Captain duty status."
          );

        setError(
          invalidStatusError.message
        );

        onError?.(invalidStatusError);

        return;
      }

      if (status === dutyStatus) {
        return;
      }

      setIsUpdating(true);
      setError(null);

      try {
        /*
         * The MSD defines Captain online/offline
         * availability concepts, but it does not
         * specify a particular frontend service
         * function for changing duty status.
         *
         * Therefore the actual backend operation
         * is provided through onStatusChange.
         */
        if (onStatusChange) {
          await onStatusChange(status);
        }

        setDutyStatusState(status);

        saveDutyStatus(status);
      } catch (statusError) {
        const message =
          statusError instanceof Error
            ? statusError.message
            : "Unable to update duty status.";

        setError(message);

        const normalizedError =
          statusError instanceof Error
            ? statusError
            : new Error(message);

        onError?.(normalizedError);
      } finally {
        setIsUpdating(false);
      }
    },
    [
      dutyStatus,
      enabled,
      onError,
      onStatusChange,
    ]
  );

  const goOnline = useCallback(
    async () => {
      await setDutyStatus("ONLINE");
    },
    [setDutyStatus]
  );

  const goOffline = useCallback(
    async () => {
      await setDutyStatus("OFFLINE");
    },
    [setDutyStatus]
  );

  const toggleDutyStatus =
    useCallback(async () => {
      if (dutyStatus === "ONLINE") {
        await goOffline();
      } else {
        await goOnline();
      }
    }, [
      dutyStatus,
      goOffline,
      goOnline,
    ]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleStorageChange = (
      event: StorageEvent
    ) => {
      if (
        event.key !==
        DUTY_STATUS_STORAGE_KEY
      ) {
        return;
      }

      if (
        event.newValue === "ONLINE" ||
        event.newValue === "OFFLINE"
      ) {
        setDutyStatusState(
          event.newValue
        );
      }
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [enabled]);

  const isOnline =
    dutyStatus === "ONLINE";

  const isOffline =
    dutyStatus === "OFFLINE";

  return {
    dutyStatus,

    isOnline,
    isOffline,

    isUpdating,
    error,

    setDutyStatus,

    goOnline,
    goOffline,

    toggleDutyStatus,

    clearError,
  };
};

export default useDutyStatus;