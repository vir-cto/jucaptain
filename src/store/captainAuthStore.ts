// src/store/captainAuthStore.ts

/**
 * JuCaptain Authentication Store
 *
 * MSD_VERSION: 1.0.0
 * CONTRACT_VERSION: 1.0.0
 * APP_ID: JuCaptain
 *
 * Authentication foundation:
 * - Firebase Authentication
 * - Canonical role: CAPTAIN
 * - Canonical identity: captainId / uid
 *
 * Important:
 * - Authentication does NOT mean Captain verification is ACTIVE.
 * - ERP remains authoritative for KYC/verification.
 * - This store does not approve/reject Captains.
 * - This store does not modify Firebase custom claims.
 * - This store does not bypass Firestore Security Rules.
 */

import type {
  User,
  Unsubscribe,
} from "firebase/auth";

// import {
//   getCaptainAuthClaims,
//   getCaptainId,
//   getFirebaseIdToken,
//   hasCaptainRole,
//   onAuthStateChanged,
//   signOutCaptain,
// } from "@/services/firebase/auth";
import {
  auth,
  getCaptainAuthClaims,
  getCaptainId,
  getFirebaseIdToken,
  hasCaptainRole,
  onAuthStateChanged,
  signOutCaptain,
} from "@/services/firebase/auth";

/* -------------------------------------------------------------------------- */
/* CONTRACT CONSTANTS                                                         */
/* -------------------------------------------------------------------------- */

export const MSD_VERSION = "1.0.0" as const;

export const CONTRACT_VERSION = "1.0.0" as const;

export const APP_ID = "JuCaptain" as const;

/* -------------------------------------------------------------------------- */
/* CANONICAL ROLE                                                             */
/* -------------------------------------------------------------------------- */

export const CAPTAIN_ROLE =
  "CAPTAIN" as const;

/* -------------------------------------------------------------------------- */
/* AUTH STATUS                                                                */
/* -------------------------------------------------------------------------- */

export type CaptainAuthStatus =
  | "UNKNOWN"
  | "LOADING"
  | "AUTHENTICATED"
  | "UNAUTHENTICATED"
  | "ERROR";

/* -------------------------------------------------------------------------- */
/* VERIFICATION STATUS                                                        */
/* -------------------------------------------------------------------------- */

export type CaptainVerificationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PENDING"
  | "ACTIVE"
  | "REJECTED";

/* -------------------------------------------------------------------------- */
/* ACCOUNT STATUS                                                             */
/* -------------------------------------------------------------------------- */

export type CaptainAccountStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "BLOCKED"
  | "SUSPENDED";

/* -------------------------------------------------------------------------- */
/* CLAIMS                                                                     */
/* -------------------------------------------------------------------------- */

export interface CaptainAuthClaims {
  role?: string;

  captainId?: string;

  userId?: string;

  stateId?: string;

  districtId?: string;

  pincodeId?: string;

  accountStatus?:
    | CaptainAccountStatus;

  verificationStatus?:
    | CaptainVerificationStatus;

  [key: string]: unknown;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN AUTH USER                                                          */
/* -------------------------------------------------------------------------- */

export interface CaptainAuthUser {
  uid: string;

  captainId: string;

  email: string | null;

  displayName: string | null;

  phoneNumber: string | null;

  photoURL: string | null;

  emailVerified: boolean;

  role: "CAPTAIN";

  stateId?: string;

  districtId?: string;

  pincodeId?: string;

  accountStatus?:
    | CaptainAccountStatus;

  verificationStatus?:
    | CaptainVerificationStatus;
}

/* -------------------------------------------------------------------------- */
/* STORE STATE                                                                */
/* -------------------------------------------------------------------------- */

export interface CaptainAuthStoreState {
  status: CaptainAuthStatus;

  user: CaptainAuthUser | null;

  firebaseUser: User | null;

  claims: CaptainAuthClaims | null;

  idToken: string | null;

  loading: boolean;

  initialized: boolean;

  error: string | null;
}

/* -------------------------------------------------------------------------- */
/* INITIAL STATE                                                              */
/* -------------------------------------------------------------------------- */

const initialState:
  CaptainAuthStoreState = {
  status: "UNKNOWN",

  user: null,

  firebaseUser: null,

  claims: null,

  idToken: null,

  loading: true,

  initialized: false,

  error: null,
};

/* -------------------------------------------------------------------------- */
/* INTERNAL STATE                                                             */
/* -------------------------------------------------------------------------- */

let state:
  CaptainAuthStoreState = {
  ...initialState,
};

/* -------------------------------------------------------------------------- */
/* SUBSCRIBERS                                                                */
/* -------------------------------------------------------------------------- */

type CaptainAuthStoreListener =
  (
    state: CaptainAuthStoreState,
  ) => void;

const listeners =
  new Set<CaptainAuthStoreListener>();

function notify(): void {
  const snapshot =
    getCaptainAuthStoreState();

  listeners.forEach(
    (listener) => {
      try {
        listener(snapshot);
      } catch {
        /*
         * A listener must not break
         * authentication state propagation.
         */
      }
    },
  );
}

/* -------------------------------------------------------------------------- */
/* GET STATE                                                                  */
/* -------------------------------------------------------------------------- */

export function getCaptainAuthStoreState():
  CaptainAuthStoreState {
  return {
    ...state,
  };
}

/* -------------------------------------------------------------------------- */
/* SUBSCRIBE                                                                  */
/* -------------------------------------------------------------------------- */

export function subscribeToCaptainAuthStore(
  listener: CaptainAuthStoreListener,
): () => void {
  listeners.add(listener);

  listener(
    getCaptainAuthStoreState(),
  );

  return () => {
    listeners.delete(listener);
  };
}

/* -------------------------------------------------------------------------- */
/* ERROR NORMALIZATION                                                        */
/* -------------------------------------------------------------------------- */

function normalizeAuthError(
  error: unknown,
): string {
  if (
    error instanceof Error &&
    error.message
  ) {
    return error.message;
  }

  return "Captain authentication failed.";
}

/* -------------------------------------------------------------------------- */
/* BUILD CAPTAIN USER                                                         */
/* -------------------------------------------------------------------------- */

function buildCaptainAuthUser(
  firebaseUser: User,
  claims: CaptainAuthClaims,
): CaptainAuthUser {
  const captainId =
    getCaptainId();

  if (!captainId) {
    throw new Error(
      "Authenticated Captain does not have a valid captainId.",
    );
  }

  return {
    uid:
      firebaseUser.uid,

    captainId,

    email:
      firebaseUser.email,

    displayName:
      firebaseUser.displayName,

    phoneNumber:
      firebaseUser.phoneNumber,

    photoURL:
      firebaseUser.photoURL,

    emailVerified:
      firebaseUser.emailVerified,

    role:
      CAPTAIN_ROLE,

    ...(typeof claims.stateId ===
    "string"
      ? {
          stateId:
            claims.stateId,
        }
      : {}),

    ...(typeof claims.districtId ===
    "string"
      ? {
          districtId:
            claims.districtId,
        }
      : {}),

    ...(typeof claims.pincodeId ===
    "string"
      ? {
          pincodeId:
            claims.pincodeId,
        }
      : {}),

    ...(claims.accountStatus
      ? {
          accountStatus:
            claims.accountStatus,
        }
      : {}),

    ...(claims.verificationStatus
      ? {
          verificationStatus:
            claims.verificationStatus,
        }
      : {}),
  };
}

/* -------------------------------------------------------------------------- */
/* LOAD AUTHENTICATED CAPTAIN                                                 */
/* -------------------------------------------------------------------------- */
async function loadAuthenticatedCaptain(
  firebaseUser: User,
): Promise<void> {
  // Refresh the Firebase ID token before reading custom claims.
  const idToken = await getFirebaseIdToken(true);

  // Read claims after refreshing the token.
  const claims =
    (await getCaptainAuthClaims()) as CaptainAuthClaims;

  if (claims.role !== CAPTAIN_ROLE) {
    throw new Error(
      "Authenticated Firebase account does not have the CAPTAIN role.",
    );
  }

  const captainId = getCaptainId();

  if (!captainId) {
    throw new Error(
      "CAPTAIN authentication claims do not contain captainId.",
    );
  }

  const captainUser = buildCaptainAuthUser(
    firebaseUser,
    claims,
  );

  state = {
    ...state,
    status: "AUTHENTICATED",
    user: captainUser,
    firebaseUser,
    claims,
    idToken,
    loading: false,
    initialized: true,
    error: null,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* AUTH STATE HANDLER                                                         */
/* -------------------------------------------------------------------------- */

async function handleAuthStateChanged(
  firebaseUser: User | null,
): Promise<void> {
  if (!firebaseUser) {
    state = {
      ...state,

      status:
        "UNAUTHENTICATED",

      user: null,

      firebaseUser: null,

      claims: null,

      idToken: null,

      loading: false,

      initialized: true,

      error: null,
    };

    notify();

    return;
  }

  state = {
    ...state,

    status:
      "LOADING",

    loading: true,

    initialized: true,

    error: null,
  };

  notify();

  try {
    await loadAuthenticatedCaptain(
      firebaseUser,
    );
  } catch (error) {
    const message =
      normalizeAuthError(
        error,
      );

    state = {
      ...state,

      status:
        "ERROR",

      user: null,

      firebaseUser,

      claims: null,

      idToken: null,

      loading: false,

      initialized: true,

      error: message,
    };

    notify();
  }
}

/* -------------------------------------------------------------------------- */
/* INITIALIZE                                                                 */
/* -------------------------------------------------------------------------- */

let authUnsubscribe:
  | Unsubscribe
  | null = null;

let initializationPromise:
  | Promise<() => void>
  | null = null;

export function initializeCaptainAuthStore():
  Promise<() => void> {
  if (
    initializationPromise
  ) {
    return initializationPromise;
  }

  initializationPromise =
    new Promise(
      (resolve) => {
        authUnsubscribe = onAuthStateChanged(
  auth,
  (firebaseUser) => {
    void handleAuthStateChanged(firebaseUser);
  },
);

        resolve(() => {
          if (
            authUnsubscribe
          ) {
            authUnsubscribe();

            authUnsubscribe =
              null;
          }

          initializationPromise =
            null;
        });
      },
    );

  return initializationPromise;
}

/* -------------------------------------------------------------------------- */
/* REFRESH CLAIMS                                                             */
/* -------------------------------------------------------------------------- */

export async function refreshCaptainAuthState(): Promise<void> {
  // Capture the current user before any asynchronous work.
  // This ensures TypeScript knows the user is not null.
  const firebaseUser = state.firebaseUser;

  if (!firebaseUser) {
    return;
  }

  state = {
    ...state,
    loading: true,
    error: null,
  };

  notify();

  try {
    await loadAuthenticatedCaptain(firebaseUser);
  } catch (error: unknown) {
    const message = normalizeAuthError(error);

    state = {
      ...state,
      status: "ERROR",
      loading: false,
      initialized: true,
      error: message,
    };

    notify();
  }
}

/* -------------------------------------------------------------------------- */
/* AUTHENTICATED CHECK                                                        */
/* -------------------------------------------------------------------------- */

export function isCaptainAuthenticated(): boolean {
  return (
    state.status ===
      "AUTHENTICATED" &&
    state.user !== null
  );
}

/* -------------------------------------------------------------------------- */
/* INITIALIZED CHECK                                                          */
/* -------------------------------------------------------------------------- */

export function isCaptainAuthInitialized(): boolean {
  return state.initialized;
}

/* -------------------------------------------------------------------------- */
/* LOADING CHECK                                                              */
/* -------------------------------------------------------------------------- */

export function isCaptainAuthLoading(): boolean {
  return state.loading;
}

/* -------------------------------------------------------------------------- */
/* CAPTAIN ID                                                                 */
/* -------------------------------------------------------------------------- */

export function getAuthenticatedCaptainId():
  string | null {
  return (
    state.user?.captainId ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* FIREBASE UID                                                               */
/* -------------------------------------------------------------------------- */

export function getAuthenticatedUid():
  string | null {
  return (
    state.user?.uid ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* ROLE                                                                       */
/* -------------------------------------------------------------------------- */

export function getAuthenticatedRole():
  "CAPTAIN" | null {
  return isCaptainAuthenticated()
    ? CAPTAIN_ROLE
    : null;
}

/* -------------------------------------------------------------------------- */
/* CLAIMS                                                                     */
/* -------------------------------------------------------------------------- */

export function getCaptainClaims():
  CaptainAuthClaims | null {
  return state.claims
    ? {
        ...state.claims,
      }
    : null;
}

/* -------------------------------------------------------------------------- */
/* ACCOUNT STATUS                                                             */
/* -------------------------------------------------------------------------- */

export function getCaptainAccountStatus():
  CaptainAccountStatus | null {
  return (
    state.user?.accountStatus ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* VERIFICATION STATUS                                                        */
/* -------------------------------------------------------------------------- */

export function getCaptainVerificationStatus():
  CaptainVerificationStatus | null {
  return (
    state.user
      ?.verificationStatus ??
    null
  );
}

/* -------------------------------------------------------------------------- */
/* ACTIVE VERIFICATION CHECK                                                  */
/* -------------------------------------------------------------------------- */

export function isCaptainVerified(): boolean {
  return (
    state.user
      ?.verificationStatus ===
    "ACTIVE"
  );
}

/* -------------------------------------------------------------------------- */
/* ACCOUNT ACTIVE CHECK                                                       */
/* -------------------------------------------------------------------------- */

// export function isCaptainAccountActive(): boolean {
//   return (
//     state.user?.accountStatus ===
//       undefined ||
//     state.user?.accountStatus ===
//       "ACTIVE"
//   );
// }
export function isCaptainAccountActive(): boolean {
  const user = state.user;

  return (
    user !== null &&
    (
      user.accountStatus === undefined ||
      user.accountStatus === "ACTIVE"
    )
  );
}

/* -------------------------------------------------------------------------- */
/* OPERATIONAL ACCESS                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Authentication alone does not grant dispatch eligibility.
 *
 * A Captain must additionally satisfy the backend/ERP
 * operational rules before receiving work.
 */
export function canUseCaptainApplication(): boolean {
  return (
    isCaptainAuthenticated() &&
    isCaptainAccountActive()
  );
}

/**
 * This is intentionally NOT a dispatch eligibility function.
 *
 * Dispatch eligibility is backend-controlled and depends on
 * online status, availability, vehicle/service matching,
 * conflicting active jobs, account restrictions, etc.
 */
export function isCaptainIdentityReady(): boolean {
  return (
    isCaptainAuthenticated() &&
    getAuthenticatedCaptainId() !== null
  );
}

/* -------------------------------------------------------------------------- */
/* SIGN OUT                                                                   */
/* -------------------------------------------------------------------------- */

export async function signOutAuthenticatedCaptain(): Promise<void> {
  try {
    await signOutCaptain();
  } finally {
    state = {
      ...initialState,

      status:
        "UNAUTHENTICATED",

      loading: false,

      initialized: true,
    };

    notify();
  }
}

/* -------------------------------------------------------------------------- */
/* RESET                                                                      */
/* -------------------------------------------------------------------------- */

export function resetCaptainAuthStore(): void {
  state = {
    ...initialState,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* DISPOSE                                                                    */
/* -------------------------------------------------------------------------- */

export function disposeCaptainAuthStore(): void {
  if (
    authUnsubscribe
  ) {
    authUnsubscribe();

    authUnsubscribe =
      null;
  }

  initializationPromise =
    null;

  state = {
    ...initialState,
  };

  notify();
}

/* -------------------------------------------------------------------------- */
/* DEFAULT STORE                                                              */
/* -------------------------------------------------------------------------- */

const captainAuthStore = {
  getState:
    getCaptainAuthStoreState,

  subscribe:
    subscribeToCaptainAuthStore,

  initialize:
    initializeCaptainAuthStore,

  refresh:
    refreshCaptainAuthState,

  signOut:
    signOutAuthenticatedCaptain,

  reset:
    resetCaptainAuthStore,

  dispose:
    disposeCaptainAuthStore,

  isAuthenticated:
    isCaptainAuthenticated,

  isInitialized:
    isCaptainAuthInitialized,

  isLoading:
    isCaptainAuthLoading,

  getCaptainId:
    getAuthenticatedCaptainId,

  getUid:
    getAuthenticatedUid,

  getRole:
    getAuthenticatedRole,

  getClaims:
    getCaptainClaims,

  getAccountStatus:
    getCaptainAccountStatus,

  getVerificationStatus:
    getCaptainVerificationStatus,

  isVerified:
    isCaptainVerified,

  isAccountActive:
    isCaptainAccountActive,

  canUseApp:
    canUseCaptainApplication,

  isIdentityReady:
    isCaptainIdentityReady,
};

export default captainAuthStore;