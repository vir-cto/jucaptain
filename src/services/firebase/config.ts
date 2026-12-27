// // // // src/services/firebase/config.ts

// // // /**
// // //  * JuCaptain Firebase Configuration
// // //  *
// // //  * MSD_VERSION: 1.0.0
// // //  * CONTRACT_VERSION: 1.0.0
// // //  *
// // //  * Firebase is the primary data platform for the JUONE ecosystem.
// // //  *
// // //  * IMPORTANT:
// // //  * - Firebase web configuration values are not treated as secrets.
// // //  * - Cashfree secrets MUST NOT be placed in this file.
// // //  * - Firebase Admin credentials/service-account keys MUST NOT be placed
// // //  *   in this client-side file.
// // //  * - Authorization is enforced by Firebase Authentication,
// // //  *   Firestore Security Rules, Storage Rules, and trusted backend logic.
// // //  */

// // // export const MSD_VERSION = "1.0.0" as const;

// // // export const CONTRACT_VERSION = "1.0.0" as const;

// // // export const APP_ID = "JuCaptain" as const;

// // // /* -------------------------------------------------------------------------- */
// // // /* FIREBASE CONFIG TYPE                                                        */
// // // /* -------------------------------------------------------------------------- */

// // // export interface FirebaseClientConfig {
// // //   apiKey: string;
// // //   authDomain: string;
// // //   projectId: string;
// // //   storageBucket: string;
// // //   messagingSenderId: string;
// // //   appId: string;
// // //   measurementId?: string;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* ENVIRONMENT HELPERS                                                         */
// // // /* -------------------------------------------------------------------------- */

// // // function getRequiredEnv(
// // //   name: string,
// // // ): string {
// // //   const value = process.env[name];

// // //   if (!value || !value.trim()) {
// // //     throw new Error(
// // //       `Missing required Firebase environment variable: ${name}`,
// // //     );
// // //   }

// // //   return value.trim();
// // // }

// // // function getOptionalEnv(
// // //   name: string,
// // // ): string | undefined {
// // //   const value = process.env[name];

// // //   if (!value || !value.trim()) {
// // //     return undefined;
// // //   }

// // //   return value.trim();
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* FIREBASE CLIENT CONFIG                                                      */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * Next.js exposes browser-side variables only when they use
// // //  * the NEXT_PUBLIC_ prefix.
// // //  */
// // // export const firebaseConfig: FirebaseClientConfig = {
// // //   apiKey: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_API_KEY",
// // //   ),

// // //   authDomain: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
// // //   ),

// // //   projectId: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
// // //   ),

// // //   storageBucket: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
// // //   ),

// // //   messagingSenderId: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
// // //   ),

// // //   appId: getRequiredEnv(
// // //     "NEXT_PUBLIC_FIREBASE_APP_ID",
// // //   ),

// // //   measurementId:
// // //     getOptionalEnv(
// // //       "NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID",
// // //     ),
// // // };

// // // /* -------------------------------------------------------------------------- */
// // // /* FIREBASE PROJECT INFORMATION                                                */
// // // /* -------------------------------------------------------------------------- */

// // // export const firebaseProjectId =
// // //   firebaseConfig.projectId;

// // // /* -------------------------------------------------------------------------- */
// // // /* APP INFORMATION                                                             */
// // // /* -------------------------------------------------------------------------- */

// // // export const firebaseAppId =
// // //   firebaseConfig.appId;

// // // /* -------------------------------------------------------------------------- */
// // // /* DEVELOPMENT CONFIG CHECK                                                    */
// // // /* -------------------------------------------------------------------------- */

// // // export function validateFirebaseConfig(): void {
// // //   const requiredKeys: Array<
// // //     keyof FirebaseClientConfig
// // //   > = [
// // //     "apiKey",
// // //     "authDomain",
// // //     "projectId",
// // //     "storageBucket",
// // //     "messagingSenderId",
// // //     "appId",
// // //   ];

// // //   for (const key of requiredKeys) {
// // //     const value = firebaseConfig[key];

// // //     if (
// // //       typeof value !== "string" ||
// // //       value.trim().length === 0
// // //     ) {
// // //       throw new Error(
// // //         `Invalid Firebase configuration value: ${key}`,
// // //       );
// // //     }
// // //   }
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* FIREBASE CONFIG SUMMARY                                                     */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * Safe configuration summary for diagnostics.
// // //  *
// // //  * Do not log complete authentication credentials,
// // //  * Cashfree secrets, service-account credentials,
// // //  * or private backend configuration.
// // //  */
// // // export function getFirebaseConfigSummary() {
// // //   return {
// // //     appId: APP_ID,
// // //     projectId: firebaseConfig.projectId,
// // //     authDomain: firebaseConfig.authDomain,
// // //     storageBucket: firebaseConfig.storageBucket,
// // //     messagingSenderId:
// // //       firebaseConfig.messagingSenderId,
// // //     hasMeasurementId:
// // //       Boolean(firebaseConfig.measurementId),
// // //     msdVersion: MSD_VERSION,
// // //     contractVersion: CONTRACT_VERSION,
// // //   };
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /* DEFAULT EXPORT                                                             */
// // // /* -------------------------------------------------------------------------- */

// // // const firebaseClientConfig = {
// // //   config: firebaseConfig,
// // //   projectId: firebaseProjectId,
// // //   appId: firebaseAppId,
// // //   validate: validateFirebaseConfig,
// // //   getSummary: getFirebaseConfigSummary,
// // // };

// // // export default firebaseClientConfig;
// // /**
// //  * JuCaptain Firebase Configuration
// //  *
// //  * Firebase web configuration is safe to expose to the browser.
// //  * Do NOT put Firebase Admin credentials or Cashfree secret keys here.
// //  */

// // export const MSD_VERSION = "1.0.0" as const;

// // export const CONTRACT_VERSION = "1.0.0" as const;

// // export const APP_ID = "JuCaptain" as const;

// // /* -------------------------------------------------------------------------- */
// // /* TYPES                                                                       */
// // /* -------------------------------------------------------------------------- */

// // export interface FirebaseClientConfig {
// //   apiKey: string;
// //   authDomain: string;
// //   projectId: string;
// //   storageBucket: string;
// //   messagingSenderId: string;
// //   appId: string;
// //   measurementId?: string;
// // }

// // /* -------------------------------------------------------------------------- */
// // /* ENVIRONMENT HELPERS                                                         */
// // /* -------------------------------------------------------------------------- */

// // /**
// //  * IMPORTANT:
// //  *
// //  * Do not use:
// //  *
// //  *   process.env[name]
// //  *
// //  * in browser/client Firebase configuration.
// //  *
// //  * Next.js replaces NEXT_PUBLIC_* variables at build time when they are
// //  * referenced directly.
// //  */
// // function requireValue(
// //   value: string | undefined,
// //   name: string,
// // ): string {
// //   if (!value || !value.trim()) {
// //     throw new Error(
// //       `Missing required Firebase environment variable: ${name}`,
// //     );
// //   }

// //   return value.trim();
// // }

// // function optionalValue(
// //   value: string | undefined,
// // ): string | undefined {
// //   if (!value || !value.trim()) {
// //     return undefined;
// //   }

// //   return value.trim();
// // }

// // /* -------------------------------------------------------------------------- */
// // /* FIREBASE CONFIG                                                             */
// // /* -------------------------------------------------------------------------- */

// // export const firebaseConfig: FirebaseClientConfig = {
// //   apiKey: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
// //     "NEXT_PUBLIC_FIREBASE_API_KEY",
// //   ),

// //   authDomain: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
// //     "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
// //   ),

// //   projectId: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
// //     "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
// //   ),

// //   storageBucket: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
// //     "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
// //   ),

// //   messagingSenderId: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
// //     "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
// //   ),

// //   appId: requireValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
// //     "NEXT_PUBLIC_FIREBASE_APP_ID",
// //   ),

// //   measurementId: optionalValue(
// //     process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
// //   ),
// // };

// // /* -------------------------------------------------------------------------- */
// // /* PROJECT INFORMATION                                                         */
// // /* -------------------------------------------------------------------------- */

// // export const firebaseProjectId =
// //   firebaseConfig.projectId;

// // export const firebaseAppId =
// //   firebaseConfig.appId;

// // /* -------------------------------------------------------------------------- */
// // /* VALIDATION                                                                  */
// // /* -------------------------------------------------------------------------- */

// // export function validateFirebaseConfig(): void {
// //   const requiredKeys: Array<
// //     keyof FirebaseClientConfig
// //   > = [
// //     "apiKey",
// //     "authDomain",
// //     "projectId",
// //     "storageBucket",
// //     "messagingSenderId",
// //     "appId",
// //   ];

// //   for (const key of requiredKeys) {
// //     const value = firebaseConfig[key];

// //     if (
// //       typeof value !== "string" ||
// //       value.trim().length === 0
// //     ) {
// //       throw new Error(
// //         `Invalid Firebase configuration value: ${key}`,
// //       );
// //     }
// //   }
// // }

// // /* -------------------------------------------------------------------------- */
// // /* SAFE SUMMARY                                                                */
// // /* -------------------------------------------------------------------------- */

// // export function getFirebaseConfigSummary() {
// //   return {
// //     appId: APP_ID,
// //     projectId: firebaseConfig.projectId,
// //     authDomain: firebaseConfig.authDomain,
// //     storageBucket: firebaseConfig.storageBucket,
// //     messagingSenderId:
// //       firebaseConfig.messagingSenderId,

// //     hasMeasurementId:
// //       Boolean(firebaseConfig.measurementId),

// //     msdVersion: MSD_VERSION,
// //     contractVersion: CONTRACT_VERSION,
// //   };
// // }

// // /* -------------------------------------------------------------------------- */
// // /* DEFAULT EXPORT                                                             */
// // /* -------------------------------------------------------------------------- */

// // const firebaseClientConfig = {
// //   config: firebaseConfig,
// //   projectId: firebaseProjectId,
// //   appId: firebaseAppId,
// //   validate: validateFirebaseConfig,
// //   getSummary: getFirebaseConfigSummary,
// // };

// // export default firebaseClientConfig;

// 'use client';

// export interface FirebaseClientConfig {
//   apiKey: string;
//   authDomain: string;
//   projectId: string;
//   storageBucket: string;
//   messagingSenderId: string;
//   appId: string;
//   measurementId?: string;
// }

// function requireValue(
//   value: string | undefined,
//   name: string,
// ): string {
//   if (!value || !value.trim()) {
//     throw new Error(
//       `Missing required Firebase environment variable: ${name}`,
//     );
//   }

//   return value.trim();
// }

// function optionalValue(
//   value: string | undefined,
// ): string | undefined {
//   if (!value || !value.trim()) {
//     return undefined;
//   }

//   return value.trim();
// }

// export const firebaseConfig: FirebaseClientConfig = {
//   apiKey: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
//     'NEXT_PUBLIC_FIREBASE_API_KEY',
//   ),

//   authDomain: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
//     'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
//   ),

//   projectId: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
//     'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
//   ),

//   storageBucket: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
//     'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
//   ),

//   messagingSenderId: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
//     'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
//   ),

//   appId: requireValue(
//     process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
//     'NEXT_PUBLIC_FIREBASE_APP_ID',
//   ),

//   measurementId: optionalValue(
//     process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
//   ),
// };

// export function validateFirebaseConfig(): void {
//   const required = [
//     'apiKey',
//     'authDomain',
//     'projectId',
//     'storageBucket',
//     'messagingSenderId',
//     'appId',
//   ] as const;

//   for (const key of required) {
//     if (!firebaseConfig[key]) {
//       throw new Error(
//         `Firebase configuration is missing: ${key}`,
//       );
//     }
//   }
// }


'use client';

export interface FirebaseClientConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  measurementId?: string;
}

function requireValue(
  value: string | undefined,
  name: string,
): string {
  if (!value || !value.trim()) {
    throw new Error(
      `Missing required Firebase environment variable: ${name}`,
    );
  }

  return value.trim();
}

function optionalValue(
  value: string | undefined,
): string | undefined {
  if (!value || !value.trim()) {
    return undefined;
  }

  return value.trim();
}

export const firebaseConfig: FirebaseClientConfig = {
  apiKey: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    'NEXT_PUBLIC_FIREBASE_API_KEY',
  ),

  authDomain: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    'NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN',
  ),

  projectId: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    'NEXT_PUBLIC_FIREBASE_PROJECT_ID',
  ),

  storageBucket: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    'NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET',
  ),

  messagingSenderId: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    'NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID',
  ),

  appId: requireValue(
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    'NEXT_PUBLIC_FIREBASE_APP_ID',
  ),

  measurementId: optionalValue(
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
  ),
};

export function validateFirebaseConfig(): void {
  const requiredKeys: Array<keyof FirebaseClientConfig> = [
    'apiKey',
    'authDomain',
    'projectId',
    'storageBucket',
    'messagingSenderId',
    'appId',
  ];

  for (const key of requiredKeys) {
    if (!firebaseConfig[key]) {
      throw new Error(
        `Firebase configuration is missing: ${key}`,
      );
    }
  }
}