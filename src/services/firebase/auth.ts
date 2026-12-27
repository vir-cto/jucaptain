


'use client';

import {
  getApps,
  initializeApp,
} from 'firebase/app';

// import {

import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  signOut,
  GoogleAuthProvider,
  OAuthProvider,
  signInWithPopup,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  getIdTokenResult,
  onAuthStateChanged,
} from "firebase/auth";

// import type {
//   ConfirmationResult,
//   User,
//   Unsubscribe,
// } from "firebase/auth";
import type {
  ConfirmationResult,
  User,
} from "firebase/auth";
import { firebaseConfig } from './config';

/* ============================================================================
 * FIREBASE INITIALIZATION
 * ========================================================================== */

export const firebaseApp =
  getApps().length > 0
    ? getApps()[0]!
    : initializeApp(firebaseConfig);

export const auth = getAuth(firebaseApp);

/* ============================================================================
 * LOCAL DEVELOPMENT / TEST MODE
 *
 * IMPORTANT:
 * Only use this with Firebase fictional test phone numbers.
 * Do NOT use a real phone number with app verification disabled.
 * ========================================================================== */

const isDemoMode =
  process.env.NEXT_PUBLIC_DEMO_MODE === 'true';

if (isDemoMode) {
  auth.settings.appVerificationDisabledForTesting = true;
}

/* ============================================================================
 * TYPES
 * ========================================================================== */

export interface CaptainAuthResult {
  success: boolean;
  message: string;
  user?: User;
}

/* ============================================================================
 * PHONE AUTH STATE
 * ========================================================================== */

let confirmationResult:
  | ConfirmationResult
  | null = null;

let phoneRecaptchaVerifier:
  | RecaptchaVerifier
  | null = null;

/* ============================================================================
 * PHONE NUMBER
 * ========================================================================== */

function normalizePhoneNumber(
  phoneNumber: string,
): string {
  const digits = phoneNumber.replace(/\D/g, '');

  if (digits.length === 10) {
    return `+91${digits}`;
  }

  if (
    digits.length === 12 &&
    digits.startsWith('91')
  ) {
    return `+${digits}`;
  }

  throw new Error(
    'Please enter a valid 10-digit mobile number.',
  );
}

/* ============================================================================
 * RECAPTCHA
 * ========================================================================== */

export function setupPhoneRecaptcha(
  containerId: string,
): RecaptchaVerifier {
  if (phoneRecaptchaVerifier) {
    try {
      phoneRecaptchaVerifier.clear();
    } catch (error) {
      console.warn(
        'Could not clear old reCAPTCHA:',
        error,
      );
    }

    phoneRecaptchaVerifier = null;
  }

  const container =
    document.getElementById(containerId);

  if (!container) {
    throw new Error(
      `reCAPTCHA container "${containerId}" was not found.`,
    );
  }

  container.innerHTML = '';

  phoneRecaptchaVerifier =
    new RecaptchaVerifier(
      auth,
      containerId,
      {
        size: 'normal',

        callback: () => {
          console.log(
            'Firebase reCAPTCHA completed.',
          );
        },

        'expired-callback': () => {
          console.warn(
            'Firebase reCAPTCHA expired.',
          );

          clearPhoneRecaptcha();
        },

        'error-callback': () => {
          console.error(
            'Firebase reCAPTCHA encountered an error.',
          );

          clearPhoneRecaptcha();
        },
      },
    );

  return phoneRecaptchaVerifier;
}

/* ============================================================================
 * CLEAR RECAPTCHA
 * ========================================================================== */

export function clearPhoneRecaptcha(): void {
  if (phoneRecaptchaVerifier) {
    try {
      phoneRecaptchaVerifier.clear();
    } catch (error) {
      console.warn(
        'Error clearing reCAPTCHA:',
        error,
      );
    }
  }

  phoneRecaptchaVerifier = null;

  const container =
    document.getElementById(
      'recaptcha-container',
    );

  if (container) {
    container.innerHTML = '';
  }
}

/* ============================================================================
 * SEND PHONE OTP
 * ========================================================================== */

export async function sendCaptainPhoneOtp(
  phoneNumber: string,
  verifier: RecaptchaVerifier,
): Promise<void> {
  const formattedNumber =
    normalizePhoneNumber(phoneNumber);

  if (!verifier) {
    throw new Error(
      'Security verification is not ready. Please try again.',
    );
  }

  try {
    console.log(
      'Sending Firebase OTP to:',
      formattedNumber,
    );

    confirmationResult =
      await signInWithPhoneNumber(
        auth,
        formattedNumber,
        verifier,
      );

    console.log(
      'Firebase OTP request successful.',
    );

    clearPhoneRecaptcha();
  } catch (error: unknown) {
    console.error(
      'Firebase Phone Authentication Error:',
      error,
    );

    clearPhoneRecaptcha();
    confirmationResult = null;

    const firebaseCode =
      error &&
      typeof error === 'object' &&
      'code' in error
        ? (error as { code: string }).code
        : '';

    switch (firebaseCode) {
      case 'auth/invalid-phone-number':
        throw new Error(
          'The mobile number is invalid.',
        );

      case 'auth/invalid-app-credential':
        throw new Error(
          'Firebase rejected the security verification. Please refresh the page and try again.',
        );

      case 'auth/captcha-check-failed':
        throw new Error(
          'reCAPTCHA verification failed. Please try again.',
        );

      case 'auth/too-many-requests':
        throw new Error(
          'Too many attempts. Please wait and try again later.',
        );

      case 'auth/quota-exceeded':
        throw new Error(
          'SMS quota exceeded. Please try again later.',
        );

      case 'auth/operation-not-allowed':
        throw new Error(
          'Phone authentication is not enabled in Firebase.',
        );

      case 'auth/unauthorized-domain':
        throw new Error(
          'This website domain is not authorized in Firebase Authentication.',
        );

      default:
        if (error instanceof Error) {
          throw error;
        }

        throw new Error(
          'Unable to send OTP. Please try again.',
        );
    }
  }
}

/* ============================================================================
 * VERIFY PHONE OTP
 * ========================================================================== */

export async function verifyCaptainPhoneOtp(
  otp: string,
): Promise<CaptainAuthResult> {
  if (!confirmationResult) {
    return {
      success: false,
      message:
        'Please request an OTP first.',
    };
  }

  const code = otp.replace(/\D/g, '');

  if (code.length !== 6) {
    return {
      success: false,
      message:
        'Please enter the 6-digit OTP.',
    };
  }

  try {
    console.log(
      'Verifying Firebase OTP...',
    );

    const result =
      await confirmationResult.confirm(code);

    const user = result.user;

    confirmationResult = null;

    console.log(
      'Firebase phone authentication successful.',
      user.uid,
    );

    return {
      success: true,
      message: 'Login successful.',
      user,
    };
  } catch (error: unknown) {
    console.error(
      'Firebase OTP verification error:',
      error,
    );

    const firebaseCode =
      error &&
      typeof error === 'object' &&
      'code' in error
        ? (error as { code: string }).code
        : '';

    switch (firebaseCode) {
      case 'auth/invalid-verification-code':
        return {
          success: false,
          message:
            'Invalid OTP. Please check the code and try again.',
        };

      case 'auth/code-expired':
        confirmationResult = null;

        return {
          success: false,
          message:
            'OTP expired. Please request a new OTP.',
        };

      case 'auth/session-expired':
        confirmationResult = null;

        return {
          success: false,
          message:
            'The verification session expired. Please request a new OTP.',
        };

      default:
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : 'OTP verification failed.',
        };
    }
  }
}

/* ============================================================================
 * EMAIL REGISTRATION
 * ========================================================================== */

export async function registerCaptainWithEmail(
  email: string,
  password: string,
  displayName?: string,
): Promise<CaptainAuthResult> {
  try {
    const cleanEmail =
      email.trim().toLowerCase();

    if (!cleanEmail) {
      return {
        success: false,
        message: 'Please enter your email address.',
      };
    }

    if (password.length < 6) {
      return {
        success: false,
        message:
          'Password must be at least 6 characters.',
      };
    }

    const credential =
      await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        password,
      );

    if (displayName?.trim()) {
      await updateProfile(
        credential.user,
        {
          displayName:
            displayName.trim(),
        },
      );
    }

    try {
      await sendEmailVerification(
        credential.user,
      );
    } catch (verificationError) {
      console.warn(
        'Email verification could not be sent:',
        verificationError,
      );
    }

    return {
      success: true,
      message:
        'Account created successfully.',
      user: credential.user,
    };
  } catch (error: unknown) {
    console.error(
      'Captain email registration error:',
      error,
    );

    const code =
      error &&
      typeof error === 'object' &&
      'code' in error
        ? (error as { code: string }).code
        : '';

    switch (code) {
      case 'auth/email-already-in-use':
        return {
          success: false,
          message:
            'An account already exists with this email.',
        };

      case 'auth/invalid-email':
        return {
          success: false,
          message:
            'Please enter a valid email address.',
        };

      case 'auth/weak-password':
        return {
          success: false,
          message:
            'Password is too weak. Use at least 6 characters.',
        };

      case 'auth/operation-not-allowed':
        return {
          success: false,
          message:
            'Email/password authentication is not enabled in Firebase.',
        };

      default:
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : 'Unable to create account.',
        };
    }
  }
}

/* ============================================================================
 * EMAIL LOGIN
 * ========================================================================== */

export async function signInCaptainWithEmail(
  email: string,
  password: string,
): Promise<CaptainAuthResult> {
  try {
    const cleanEmail =
      email.trim().toLowerCase();

    const credential =
      await signInWithEmailAndPassword(
        auth,
        cleanEmail,
        password,
      );

    return {
      success: true,
      message: 'Login successful.',
      user: credential.user,
    };
  } catch (error: unknown) {
    console.error(
      'Captain email login error:',
      error,
    );

    const code =
      error &&
      typeof error === 'object' &&
      'code' in error
        ? (error as { code: string }).code
        : '';

    switch (code) {
      case 'auth/invalid-email':
        return {
          success: false,
          message:
            'Please enter a valid email address.',
        };

      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return {
          success: false,
          message:
            'Incorrect email or password.',
        };

      case 'auth/user-disabled':
        return {
          success: false,
          message:
            'This account has been disabled.',
        };

      default:
        return {
          success: false,
          message:
            error instanceof Error
              ? error.message
              : 'Email login failed.',
        };
    }
  }
}

/* ============================================================================
 * PASSWORD RESET
 * ========================================================================== */

export async function resetCaptainPassword(
  email: string,
): Promise<CaptainAuthResult> {
  try {
    await sendPasswordResetEmail(
      auth,
      email.trim().toLowerCase(),
    );

    return {
      success: true,
      message:
        'Password reset email sent successfully.',
    };
  } catch (error: unknown) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Unable to send password reset email.',
    };
  }
}

/* ============================================================================
 * GOOGLE LOGIN
 * ========================================================================== */

export async function signInCaptainWithGoogle(): Promise<CaptainAuthResult> {
  try {
    const provider =
      new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: 'select_account',
    });

    const result =
      await signInWithPopup(
        auth,
        provider,
      );

    return {
      success: true,
      message:
        'Google login successful.',
      user: result.user,
    };
  } catch (error: unknown) {
    console.error(
      'Google sign-in error:',
      error,
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Google sign-in failed.',
    };
  }
}

/* ============================================================================
 * APPLE LOGIN
 * ========================================================================== */

export async function signInCaptainWithApple(): Promise<CaptainAuthResult> {
  try {
    const provider =
      new OAuthProvider('apple.com');

    provider.addScope('email');
    provider.addScope('name');

    const result =
      await signInWithPopup(
        auth,
        provider,
      );

    return {
      success: true,
      message:
        'Apple login successful.',
      user: result.user,
    };
  } catch (error: unknown) {
    console.error(
      'Apple sign-in error:',
      error,
    );

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : 'Apple sign-in failed.',
    };
  }
}

/* ============================================================================
 * CURRENT USER
 * ========================================================================== */

export function getCurrentCaptainUser():
  | User
  | null {
  return auth.currentUser;
}

/* ============================================================================
 * LOGOUT
 * ========================================================================== */

export async function logoutCaptain(): Promise<void> {
  await signOut(auth);
}

/**
 * Authentication helpers used by captainAuthStore.
 * These helpers read Firebase Authentication state and token claims.
 * They do not approve or verify a Captain in the ERP.
 */



let cachedCaptainClaims: Record<string, unknown> | null = null;

export async function getCaptainAuthClaims(): Promise<Record<string, unknown>> {
  const user = auth.currentUser;

  if (!user) {
    cachedCaptainClaims = null;
    throw new Error("No authenticated Firebase user.");
  }

  const tokenResult = await getIdTokenResult(user);
  cachedCaptainClaims = tokenResult.claims;

  return { ...tokenResult.claims };
}

export function getCaptainId(): string | null {
  const value = cachedCaptainClaims?.captainId;
  return typeof value === "string" && value.length > 0
    ? value
    : null;
}

export async function getFirebaseIdToken(
  forceRefresh = false,
): Promise<string> {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("No authenticated Firebase user.");
  }

  return user.getIdToken(forceRefresh);
}

export async function hasCaptainRole(): Promise<boolean> {
  const claims = await getCaptainAuthClaims();
  return claims.role === "CAPTAIN";
}

export { onAuthStateChanged };

export const signOutCaptain = logoutCaptain;
