// src/store/dutyStore.ts

/**
 * JuCaptain Duty Store
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Canonical Captain states:
 *   onlineStatus:
 *     ONLINE | OFFLINE
 *
 *   availabilityStatus:
 *     AVAILABLE | BUSY | BLOCKED
 *
 * Important:
 * - This is a client-side duty/availability state store.
 * - Backend/Cloud Functions remain authoritative for operational
 *   eligibility and state-changing business operations.
 * - This store does not assign rides/orders.
 * - This store does not calculate fares.
 * - This store does not bypass Firestore Security Rules.
 */

import {
  updateCaptainAvailability,
  updateCaptainOnlineStatus,
} from "@/services/firebase/firestore";

/* -------------------------------------------------------------------------- */
/* CONTRACT CONSTANTS                                                         */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CANONICAL ONLINE STATUS                                                    */
/* -------------------------------------------------------------------------- */

export const CAPTAIN_ONLINE_STATUSES = [
  "ONLINE",
  "OFFLINE",
] as const;

export type CaptainOnlineStatus =
  (typeof CAPTAIN_ONLINE_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* CANONICAL AVAILABILITY STATUS                                              */
/* -------------------------------------------------------------------------- */

export const CAPTAIN_AVAILABILITY_STATUSES = [
  "AVAILABLE",
  "BUSY",
  "BLOCKED",
] as const;

export type CaptainAvailabilityStatus =
  (typeof CAPTAIN_AVAILABILITY_STATUSES)[number];

/* -------------------------------------------------------------------------- */
/* DUTY STATE                                                                 */
/* -------------------------------------------------------------------------- */

export interface DutyState {
  captainId: string | null;

  onlineStatus: CaptainOnlineStatus;

  availabilityStatus: CaptainAvailabilityStatus;

  /**
   * UI loading state while a backend/store operation is running.
   */
  isUpdating: boolean;

  /**
   * Indicates whether the duty store has completed initialization.
   */
  initialized: boolean;

  /**
   * Last known error.
   */
  error: string | null;

  /**
   * Last successful state synchronization time.
   */
  lastUpdatedAt: number | null;
}

/* -------------------------------------------------------------------------- */
/* INITIAL STATE                                                              */
/* -------------------------------------------------------------------------- */

const initialDutyState: DutyState = {
  captainId: null,

  onlineStatus: "OFFLINE",

  availabilityStatus: "AVAILABLE",

  isUpdating: false,

  initialized: false,

  error: null,

  lastUpdatedAt: null,
};

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let state: DutyState = {
  ...initialDutyState,
};

/* -------------------------------------------------------------------------- */
/* SUBSCRIBERS                                                                */
/* -------------------------------------------------------------------------- */

type DutyStoreListener =
  (state: DutyState) => void;

const listeners =
  new Set<DutyStoreListener>();

function notify(): void {
  const snapshot =
    getDutyStoreState();

  listeners.forEach(
    (listener) => {
      try {
        listener(snapshot);
      } catch {
        /*
         * A subscriber must not break the
         * duty-state update process.
         */
      }
    },
  );
}

/* -------------------------------------------------------------------------- */
/* STATE GETTER                                                               */
/* -------------------------------------------------------------------------- */

export function getDutyStoreState(): DutyState {
  return {
    ...state,
  };
}

/* -------------------------------------------------------------------------- */
/* SUBSCRIBE                                                                  */
/* -------------------------------------------------------------------------- */

export function subscribeToDutyStore(
  listener: DutyStoreListener,
): () => void {
  listeners.add(listener);

  listener(
    getDutyStoreState(),
  );

  return () => {
    listeners.delete(listener);
  };
}

/* -------------------------------------------------------------------------- */
/* VALIDATORS                                                                 */
/* -------------------------------------------------------------------------- */

export function isCaptainOnlineStatus(
  value: unknown,
): value is CaptainOnlineStatus {
  return (
    typeof value === "string" &&
    (
      CAPTAIN_ONLINE_STATUSES as readonly string[]
    ).includes(value)
  );
}

export function isCaptainAvailabilityStatus(
  value: unknown,
): value is CaptainAvailabilityStatus {
  return (
    typeof value === "string" &&
    (
      CAPTAIN_AVAILABILITY_STATUSES as readonly string[]
    ).includes(value)
  );
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN ID                                                                 */
/* -------------------------------------------------------------------------- */

export function setDutyCaptainId(
  captainId: string,
): void {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  state = {
    ...state,

    captainId:
      captainId.trim(),

    initialized: true,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET ONLINE STATUS LOCALLY                                                  */
/* -------------------------------------------------------------------------- */

/**
 * Local state update only.
 *
 * For a persistent backend update use setCaptainOnlineStatus().
 */
export function setOnlineStatusLocal(
  onlineStatus: CaptainOnlineStatus,
): void {
  if (
    !isCaptainOnlineStatus(
      onlineStatus,
    )
  ) {
    throw new Error(
      `Unsupported Captain online status: ${String(
        onlineStatus,
      )}`,
    );
  }

  state = {
    ...state,

    onlineStatus,

    error: null,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET AVAILABILITY LOCALLY                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Local state update only.
 *
 * For a persistent backend update use setCaptainAvailabilityStatus().
 */
export function setAvailabilityStatusLocal(
  availabilityStatus: CaptainAvailabilityStatus,
): void {
  if (
    !isCaptainAvailabilityStatus(
      availabilityStatus,
    )
  ) {
    throw new Error(
      `Unsupported Captain availability status: ${String(
        availabilityStatus,
      )}`,
    );
  }

  state = {
    ...state,

    availabilityStatus,

    error: null,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET DUTY STATE LOCALLY                                                     */
/* -------------------------------------------------------------------------- */

export function setDutyStateLocal(
  onlineStatus: CaptainOnlineStatus,
  availabilityStatus: CaptainAvailabilityStatus,
): void {
  if (
    !isCaptainOnlineStatus(
      onlineStatus,
    )
  ) {
    throw new Error(
      `Unsupported online status: ${String(
        onlineStatus,
      )}`,
    );
  }

  if (
    !isCaptainAvailabilityStatus(
      availabilityStatus,
    )
  ) {
    throw new Error(
      `Unsupported availability status: ${String(
        availabilityStatus,
      )}`,
    );
  }

  state = {
    ...state,

    onlineStatus,

    availabilityStatus,

    error: null,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* SET ONLINE STATUS - BACKEND                                                */
/* -------------------------------------------------------------------------- */

/**
 * Persists Captain online status through the existing
 * Firebase service.
 *
 * The caller must already be authenticated as the Captain.
 */
export async function setCaptainOnlineStatus(
  captainId: string,
  onlineStatus: CaptainOnlineStatus,
): Promise<void> {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  if (
    !isCaptainOnlineStatus(
      onlineStatus,
    )
  ) {
    throw new Error(
      `Unsupported Captain online status: ${String(
        onlineStatus,
      )}`,
    );
  }

  state = {
    ...state,

    captainId:
      captainId.trim(),

    isUpdating: true,

    error: null,
  };

  notify();

  try {
    await updateCaptainOnlineStatus(
      captainId.trim(),
      onlineStatus,
    );

    state = {
      ...state,

      captainId:
        captainId.trim(),

      onlineStatus,

      isUpdating: false,

      initialized: true,

      error: null,

      lastUpdatedAt:
        Date.now(),
    };

    notify();
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to update Captain online status.";

    state = {
      ...state,

      isUpdating: false,

      error: message,
    };

    notify();

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* SET AVAILABILITY - BACKEND                                                 */
/* -------------------------------------------------------------------------- */

/**
 * Persists Captain availability through the existing
 * Firebase service.
 */
export async function setCaptainAvailabilityStatus(
  captainId: string,
  availabilityStatus: CaptainAvailabilityStatus,
): Promise<void> {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  if (
    !isCaptainAvailabilityStatus(
      availabilityStatus,
    )
  ) {
    throw new Error(
      `Unsupported Captain availability status: ${String(
        availabilityStatus,
      )}`,
    );
  }

  state = {
    ...state,

    captainId:
      captainId.trim(),

    isUpdating: true,

    error: null,
  };

  notify();

  try {
    await updateCaptainAvailability(
      captainId.trim(),
      availabilityStatus,
    );

    state = {
      ...state,

      captainId:
        captainId.trim(),

      availabilityStatus,

      isUpdating: false,

      initialized: true,

      error: null,

      lastUpdatedAt:
        Date.now(),
    };

    notify();
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to update Captain availability.";

    state = {
      ...state,

      isUpdating: false,

      error: message,
    };

    notify();

    throw error;
  }
}

/* -------------------------------------------------------------------------- */
/* GO ONLINE                                                                  */
/* -------------------------------------------------------------------------- */

export async function goOnline(
  captainId: string,
): Promise<void> {
  await setCaptainOnlineStatus(
    captainId,
    "ONLINE",
  );

  /*
   * Only switch to AVAILABLE here when the Captain
   * is not already BUSY/BLOCKED.
   */
}
export async function goOffline(
  captainId: string,
): Promise<void> {
  await setCaptainOnlineStatus(
    captainId,
    "OFFLINE",
  );

  /*
   * We deliberately do not silently overwrite BUSY
   * with AVAILABLE. A conflicting active job must be
   * resolved by the operational workflow.
   */
}

/* -------------------------------------------------------------------------- */
/* SET AVAILABLE                                                              */
/* -------------------------------------------------------------------------- */

export async function setAvailable(
  captainId: string,
): Promise<void> {
  await setCaptainAvailabilityStatus(
    captainId,
    "AVAILABLE",
  );
}

/* -------------------------------------------------------------------------- */
/* SET BUSY                                                                   */
/* -------------------------------------------------------------------------- */

export async function setBusy(
  captainId: string,
): Promise<void> {
  await setCaptainAvailabilityStatus(
    captainId,
    "BUSY",
  );
}

/* -------------------------------------------------------------------------- */
/* SET BLOCKED                                                                */
/* -------------------------------------------------------------------------- */

export async function setBlocked(
  captainId: string,
): Promise<void> {
  await setCaptainAvailabilityStatus(
    captainId,
    "BLOCKED",
  );
}

/* -------------------------------------------------------------------------- */
/* ONLINE CHECK                                                               */
/* -------------------------------------------------------------------------- */

export function isCaptainOnline(): boolean {
  return (
    state.onlineStatus ===
    "ONLINE"
  );
}

/* -------------------------------------------------------------------------- */
/* OFFLINE CHECK                                                              */
/* -------------------------------------------------------------------------- */

export function isCaptainOffline(): boolean {
  return (
    state.onlineStatus ===
    "OFFLINE"
  );
}

/* -------------------------------------------------------------------------- */
/* AVAILABLE CHECK                                                            */
/* -------------------------------------------------------------------------- */

export function isCaptainAvailable(): boolean {
  return (
    state.availabilityStatus ===
    "AVAILABLE"
  );
}

/* -------------------------------------------------------------------------- */
/* BUSY CHECK                                                                 */
/* -------------------------------------------------------------------------- */

export function isCaptainBusy(): boolean {
  return (
    state.availabilityStatus ===
    "BUSY"
  );
}

/* -------------------------------------------------------------------------- */
/* BLOCKED CHECK                                                              */
/* -------------------------------------------------------------------------- */

export function isCaptainBlocked(): boolean {
  return (
    state.availabilityStatus ===
    "BLOCKED"
  );
}

/* -------------------------------------------------------------------------- */
/* BASIC DUTY CHECK                                                           */
/* -------------------------------------------------------------------------- */

/**
 * This is a UI-level indication only.
 *
 * It must not be used as the final dispatch eligibility
 * decision because the MSD requires backend operational
 * controls.
 */
export function isOnDuty(): boolean {
  return (
    state.onlineStatus ===
      "ONLINE" &&
    state.availabilityStatus ===
      "AVAILABLE"
  );
}

/* -------------------------------------------------------------------------- */
/* DISPATCH ELIGIBILITY                                                       */
/* -------------------------------------------------------------------------- */

/**
 * IMPORTANT:
 *
 * The MSD does not define client-side dispatch eligibility
 * as a stored boolean.
 *
 * For JURIDE, backend eligibility includes:
 * - ONLINE
 * - ACTIVE
 * - AVAILABLE
 * - matching vehicle class
 * - no conflicting active job
 *
 * Therefore this function is deliberately conservative.
 * It only reports whether the local duty state satisfies
 * the online/availability portion.
 */
export function satisfiesLocalDutyRequirements(): boolean {
  return (
    state.onlineStatus ===
      "ONLINE" &&
    state.availabilityStatus ===
      "AVAILABLE"
  );
}

/* -------------------------------------------------------------------------- */
/* INITIALIZE                                                                 */
/* -------------------------------------------------------------------------- */

export function initializeDutyStore(
  captainId: string,
  onlineStatus: CaptainOnlineStatus = "OFFLINE",
  availabilityStatus: CaptainAvailabilityStatus = "AVAILABLE",
): void {
  if (
    !captainId ||
    !captainId.trim()
  ) {
    throw new Error(
      "captainId is required.",
    );
  }

  if (
    !isCaptainOnlineStatus(
      onlineStatus,
    )
  ) {
    throw new Error(
      `Unsupported online status: ${String(
        onlineStatus,
      )}`,
    );
  }

  if (
    !isCaptainAvailabilityStatus(
      availabilityStatus,
    )
  ) {
    throw new Error(
      `Unsupported availability status: ${String(
        availabilityStatus,
      )}`,
    );
  }

  state = {
    ...state,

    captainId:
      captainId.trim(),

    onlineStatus,

    availabilityStatus,

    initialized: true,

    isUpdating: false,

    error: null,

    lastUpdatedAt:
      Date.now(),
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* ERROR                                                                     */
/* -------------------------------------------------------------------------- */

export function setDutyStoreError(
  error: unknown,
): void {
  const message =
    error instanceof Error
      ? error.message
      : String(error);

  state = {
    ...state,

    isUpdating: false,

    error:
      message ||
      "Duty operation failed.",
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* CLEAR ERROR                                                                */
/* -------------------------------------------------------------------------- */

export function clearDutyStoreError(): void {
  state = {
    ...state,

    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* RESET                                                                      */
/* -------------------------------------------------------------------------- */

export function resetDutyStore(): void {
  state = {
    ...initialDutyState,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT STORE                                                              */
/* -------------------------------------------------------------------------- */

const dutyStore = {
  getState:
    getDutyStoreState,

  subscribe:
    subscribeToDutyStore,

  initialize:
    initializeDutyStore,

  setCaptainId:
    setDutyCaptainId,

  setOnlineLocal:
    setOnlineStatusLocal,

  setAvailabilityLocal:
    setAvailabilityStatusLocal,

  setDutyLocal:
    setDutyStateLocal,

  setOnline:
    setCaptainOnlineStatus,

  setAvailability:
    setCaptainAvailabilityStatus,

  goOnline,

  goOffline,

  setAvailable,

  setBusy,

  setBlocked,

  isOnline:
    isCaptainOnline,

  isOffline:
    isCaptainOffline,

  isAvailable:
    isCaptainAvailable,

  isBusy:
    isCaptainBusy,

  isBlocked:
    isCaptainBlocked,

  isOnDuty,

  satisfiesLocalDutyRequirements,

  setError:
    setDutyStoreError,

  clearError:
    clearDutyStoreError,

  reset:
    resetDutyStore,
};

export default dutyStore;