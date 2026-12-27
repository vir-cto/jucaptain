// // src/services/firebase/fcm-handler.ts

// import {
//   getMessaging,
//   getToken,
//   isSupported,
//   onMessage,
//   type MessagePayload,
//   type Messaging,
// } from "firebase/messaging";

// // import { firebaseApp } from "@/lib/firebase";
// import firebaseApp from "@/lib/firebase";
// /**
//  * JuCaptain Firebase Cloud Messaging Handler
//  *
//  * MSD_VERSION: 1.0.0
//  * CONTRACT_VERSION: 1.0.0
//  * APP_ID: JuCaptain
//  *
//  * The JUONE MSD defines FCM as the infrastructure for:
//  * - operational notifications
//  * - dispatch alerts
//  *
//  * Important:
//  * - FCM is only the notification transport.
//  * - Business state remains authoritative in Firestore/backend.
//  * - Client notifications must not independently change business state.
//  * - Sensitive business operations must go through trusted backend logic.
//  */

// export const MSD_VERSION = "1.0.0" as const;
// export const CONTRACT_VERSION = "1.0.0" as const;
// export const APP_ID = "JuCaptain" as const;

// /* -------------------------------------------------------------------------- */
// /* TYPES                                                                      */
// /* -------------------------------------------------------------------------- */

// export interface CaptainNotificationPayload {
//   notificationId?: string;

//   captainId?: string;

//   userId?: string;

//   orderId?: string;

//   bookingId?: string;

//   rideId?: string;

//   deliveryId?: string;

//   settlementId?: string;

//   ticketId?: string;

//   correlationId?: string;

//   type?: string;

//   title?: string;

//   body?: string;

//   action?: string;

//   route?: string;

//   moduleId?: string;

//   serviceId?: string;

//   priority?: "normal" | "high";

//   [key: string]: unknown;
// }

// export interface FcmNotificationData {
//   notificationId?: string;
//   captainId?: string;
//   userId?: string;
//   orderId?: string;
//   bookingId?: string;
//   rideId?: string;
//   deliveryId?: string;
//   settlementId?: string;
//   ticketId?: string;
//   correlationId?: string;
//   type?: string;
//   title?: string;
//   body?: string;
//   action?: string;
//   route?: string;
//   moduleId?: string;
//   serviceId?: string;
//   [key: string]: unknown;
// }

// export interface FcmMessageResult {
//   messageId?: string;
//   notification?: {
//     title?: string;
//     body?: string;
//     imageUrl?: string;
//   };
//   data: FcmNotificationData;
//   raw: MessagePayload;
// }

// export interface FcmTokenResult {
//   success: boolean;
//   token: string | null;
//   message: string;
// }

// export type FcmMessageListener = (
//   message: FcmMessageResult,
// ) => void;

// /* -------------------------------------------------------------------------- */
// /* INTERNAL STATE                                                              */
// /* -------------------------------------------------------------------------- */

// let messagingInstance: Messaging | null = null;

// let unsubscribeForegroundListener:
//   | (() => void)
//   | null = null;

// /* -------------------------------------------------------------------------- */
// /* SERVICE WORKER PATH                                                         */
// /* -------------------------------------------------------------------------- */

// export const FCM_SERVICE_WORKER_PATH =
//   "/firebase-messaging-sw.js";

// /* -------------------------------------------------------------------------- */
// /* VAPID KEY                                                                   */
// /* -------------------------------------------------------------------------- */

// /**
//  * This is a Firebase Web Push public VAPID key.
//  *
//  * It is NOT a Cashfree secret and is safe to expose to the browser.
//  *
//  * Configure it through:
//  *
//  * NEXT_PUBLIC_FIREBASE_VAPID_KEY
//  */
// function getVapidKey(): string {
//   const vapidKey =
//     process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

//   if (!vapidKey?.trim()) {
//     throw new Error(
//       "Missing NEXT_PUBLIC_FIREBASE_VAPID_KEY.",
//     );
//   }

//   return vapidKey.trim();
// }

// /* -------------------------------------------------------------------------- */
// /* BROWSER CHECK                                                               */
// /* -------------------------------------------------------------------------- */

// function isBrowser(): boolean {
//   return (
//     typeof window !== "undefined" &&
//     typeof navigator !== "undefined"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* FCM SUPPORT CHECK                                                           */
// /* -------------------------------------------------------------------------- */

// export async function isFcmSupported(): Promise<boolean> {
//   if (!isBrowser()) {
//     return false;
//   }

//   try {
//     return await isSupported();
//   } catch {
//     return false;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* GET MESSAGING INSTANCE                                                      */
// /* -------------------------------------------------------------------------- */

// export async function getFcmMessaging(): Promise<Messaging | null> {
//   if (!isBrowser()) {
//     return null;
//   }

//   if (messagingInstance) {
//     return messagingInstance;
//   }

//   const supported = await isFcmSupported();

//   if (!supported) {
//     return null;
//   }

//   messagingInstance = getMessaging(firebaseApp);

//   return messagingInstance;
// }

// /* -------------------------------------------------------------------------- */
// /* NOTIFICATION PERMISSION                                                     */
// /* -------------------------------------------------------------------------- */

// export async function requestNotificationPermission(): Promise<
//   NotificationPermission
// > {
//   if (!isBrowser()) {
//     return "denied";
//   }

//   if (!("Notification" in window)) {
//     return "denied";
//   }

//   if (Notification.permission === "granted") {
//     return "granted";
//   }

//   if (Notification.permission === "denied") {
//     return "denied";
//   }

//   return Notification.requestPermission();
// }

// /* -------------------------------------------------------------------------- */
// /* SERVICE WORKER REGISTRATION                                                 */
// /* -------------------------------------------------------------------------- */

// export async function registerFcmServiceWorker(): Promise<
//   ServiceWorkerRegistration | null
// > {
//   if (!isBrowser()) {
//     return null;
//   }

//   if (!("serviceWorker" in navigator)) {
//     return null;
//   }

//   try {
//     return await navigator.serviceWorker.register(
//       FCM_SERVICE_WORKER_PATH,
//     );
//   } catch (error) {
//     console.error(
//       "JuCaptain FCM service worker registration failed:",
//       error,
//     );

//     return null;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* GET FCM TOKEN                                                               */
// /* -------------------------------------------------------------------------- */

// export async function getCaptainFcmToken(): Promise<FcmTokenResult> {
//   try {
//     const messaging = await getFcmMessaging();

//     if (!messaging) {
//       return {
//         success: false,
//         token: null,
//         message:
//           "Firebase Cloud Messaging is not supported in this browser.",
//       };
//     }

//     const permission =
//       await requestNotificationPermission();

//     if (permission !== "granted") {
//       return {
//         success: false,
//         token: null,
//         message:
//           "Notification permission was not granted.",
//       };
//     }

//     const registration =
//       await registerFcmServiceWorker();

//     if (!registration) {
//       return {
//         success: false,
//         token: null,
//         message:
//           "Unable to register Firebase messaging service worker.",
//       };
//     }

//     const token = await getToken(
//       messaging,
//       {
//         vapidKey: getVapidKey(),
//         serviceWorkerRegistration:
//           registration,
//       },
//     );

//     if (!token) {
//       return {
//         success: false,
//         token: null,
//         message:
//           "Firebase did not return an FCM registration token.",
//       };
//     }

//     return {
//       success: true,
//       token,
//       message:
//         "FCM registration token obtained successfully.",
//     };
//   } catch (error) {
//     console.error(
//       "Unable to obtain JuCaptain FCM token:",
//       error,
//     );

//     return {
//       success: false,
//       token: null,
//       message:
//         error instanceof Error
//           ? error.message
//           : "Unable to obtain FCM token.",
//     };
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* NORMALIZE DATA                                                              */
// /* -------------------------------------------------------------------------- */

// function normalizeMessageData(
//   payload: MessagePayload,
// ): FcmNotificationData {
//   const source =
//     payload.data ?? {};

//   return {
//     ...source,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* NORMALIZE MESSAGE                                                           */
// /* -------------------------------------------------------------------------- */

// function normalizeMessage(
//   payload: MessagePayload,
// ): FcmMessageResult {
//   return {
//     messageId:
//       typeof payload.messageId === "string"
//         ? payload.messageId
//         : undefined,

//     notification: payload.notification
//       ? {
//           title: payload.notification.title,
//           body: payload.notification.body,
//           imageUrl:
//             payload.notification.image,
//         }
//       : undefined,

//     data: normalizeMessageData(payload),

//     raw: payload,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* FOREGROUND MESSAGE LISTENER                                                 */
// /* -------------------------------------------------------------------------- */

// /**
//  * Listens for operational/dispatch notifications while JuCaptain
//  * is open in the foreground.
//  */
// export async function subscribeToForegroundMessages(
//   callback: FcmMessageListener,
// ): Promise<() => void> {
//   const messaging =
//     await getFcmMessaging();

//   if (!messaging) {
//     return () => undefined;
//   }

//   if (unsubscribeForegroundListener) {
//     unsubscribeForegroundListener();
//     unsubscribeForegroundListener = null;
//   }

//   unsubscribeForegroundListener =
//     onMessage(
//       messaging,
//       (payload) => {
//         const message =
//           normalizeMessage(payload);

//         callback(message);
//       },
//     );

//   return () => {
//     if (unsubscribeForegroundListener) {
//       unsubscribeForegroundListener();
//       unsubscribeForegroundListener = null;
//     }
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* STOP FOREGROUND LISTENER                                                    */
// /* -------------------------------------------------------------------------- */

// export function unsubscribeFromForegroundMessages(): void {
//   if (unsubscribeForegroundListener) {
//     unsubscribeForegroundListener();
//     unsubscribeForegroundListener = null;
//   }
// }

// /* -------------------------------------------------------------------------- */
// /* PARSE CAPTAIN NOTIFICATION                                                  */
// /* -------------------------------------------------------------------------- */

// export function parseCaptainNotification(
//   message: FcmMessageResult,
// ): CaptainNotificationPayload {
//   return {
//     ...message.data,

//     title:
//       message.notification?.title ??
//       message.data.title,

//     body:
//       message.notification?.body ??
//       message.data.body,
//   };
// }

// /* -------------------------------------------------------------------------- */
// /* NOTIFICATION TYPE HELPERS                                                   */
// /* -------------------------------------------------------------------------- */

// export function isDispatchNotification(
//   message: FcmMessageResult,
// ): boolean {
//   const type =
//     message.data.type?.toLowerCase();

//   return (
//     type === "dispatch" ||
//     type === "ride.assigned" ||
//     type === "captain.assigned" ||
//     type === "order.ready"
//   );
// }

// export function isRideNotification(
//   message: FcmMessageResult,
// ): boolean {
//   const type =
//     message.data.type?.toLowerCase();

//   return (
//     type === "ride.requested" ||
//     type === "ride.assigned" ||
//     type === "ride.started" ||
//     type === "ride.completed"
//   );
// }

// export function isOrderNotification(
//   message: FcmMessageResult,
// ): boolean {
//   const type =
//     message.data.type?.toLowerCase();

//   return (
//     type === "order.created" ||
//     type === "order.accepted" ||
//     type === "order.ready" ||
//     type === "order.picked_up" ||
//     type === "order.delivered"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* CANONICAL EVENT HELPERS                                                     */
// /* -------------------------------------------------------------------------- */

// export function isCaptainAssignedEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "captain.assigned"
//   );
// }

// export function isRideAssignedEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "ride.assigned"
//   );
// }

// export function isRideRequestedEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "ride.requested"
//   );
// }

// export function isOrderReadyEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "order.ready"
//   );
// }

// export function isPaymentPaidEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "payment.paid"
//   );
// }

// export function isSettlementPaidEvent(
//   message: FcmMessageResult,
// ): boolean {
//   return (
//     message.data.type ===
//     "settlement.paid"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* ENTITY ID EXTRACTION                                                        */
// /* -------------------------------------------------------------------------- */

// export function getNotificationId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.notificationId ??
//     null
//   );
// }

// export function getCorrelationId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.correlationId ??
//     null
//   );
// }

// export function getRideId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.rideId ??
//     null
//   );
// }

// export function getOrderId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.orderId ??
//     null
//   );
// }

// export function getBookingId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.bookingId ??
//     null
//   );
// }

// export function getDeliveryId(
//   message: FcmMessageResult,
// ): string | null {
//   return (
//     message.data.deliveryId ??
//     null
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* NOTIFICATION NAVIGATION                                                     */
// /* -------------------------------------------------------------------------- */

// /**
//  * Returns the application route carried by the trusted notification
//  * payload.
//  *
//  * The route is only a navigation hint. It must not be treated as
//  * authorization.
//  */
// export function getNotificationRoute(
//   message: FcmMessageResult,
// ): string | null {
//   const route =
//     message.data.route;

//   if (
//     typeof route !== "string" ||
//     !route.trim()
//   ) {
//     return null;
//   }

//   return route.trim();
// }

// /* -------------------------------------------------------------------------- */
// /* SAFE NOTIFICATION TITLE                                                     */
// /* -------------------------------------------------------------------------- */

// export function getNotificationTitle(
//   message: FcmMessageResult,
// ): string {
//   return (
//     message.notification?.title ??
//     message.data.title ??
//     "JuCaptain"
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* SAFE NOTIFICATION BODY                                                      */
// /* -------------------------------------------------------------------------- */

// export function getNotificationBody(
//   message: FcmMessageResult,
// ): string {
//   return (
//     message.notification?.body ??
//     message.data.body ??
//     "You have a new operational notification."
//   );
// }

// /* -------------------------------------------------------------------------- */
// /* CLEANUP                                                                     */
// /* -------------------------------------------------------------------------- */

// export function disposeFcmHandler(): void {
//   unsubscribeFromForegroundMessages();

//   messagingInstance = null;
// }

// /* -------------------------------------------------------------------------- */
// /* DEFAULT EXPORT                                                             */
// /* -------------------------------------------------------------------------- */

// const fcmHandler = {
//   isFcmSupported,

//   getFcmMessaging,

//   requestNotificationPermission,

//   registerFcmServiceWorker,

//   getCaptainFcmToken,

//   subscribeToForegroundMessages,

//   unsubscribeFromForegroundMessages,

//   parseCaptainNotification,

//   isDispatchNotification,

//   isRideNotification,

//   isOrderNotification,

//   isCaptainAssignedEvent,

//   isRideAssignedEvent,

//   isRideRequestedEvent,

//   isOrderReadyEvent,

//   isPaymentPaidEvent,

//   isSettlementPaidEvent,

//   getNotificationId,

//   getCorrelationId,

//   getRideId,

//   getOrderId,

//   getBookingId,

//   getDeliveryId,

//   getNotificationRoute,

//   getNotificationTitle,

//   getNotificationBody,

//   disposeFcmHandler,
// };

// export default fcmHandler;




// src/services/firebase/fcm-handler.ts

import {
  getMessaging,
  getToken,
  isSupported,
  onMessage,
  type MessagePayload,
  type Messaging,
} from "firebase/messaging";

import firebaseApp from "@/lib/firebase";


export const MSD_VERSION = "1.0.0" as const;
export const CONTRACT_VERSION = "1.0.0" as const;
export const APP_ID = "JuCaptain" as const;

export interface CaptainNotificationPayload {
  notificationId?: string;
  captainId?: string;
  userId?: string;
  orderId?: string;
  bookingId?: string;
  rideId?: string;
  deliveryId?: string;
  settlementId?: string;
  ticketId?: string;
  correlationId?: string;
  type?: string;
  title?: string;
  body?: string;
  action?: string;
  route?: string;
  moduleId?: string;
  serviceId?: string;
  priority?: "normal" | "high";
  [key: string]: unknown;
}

export interface FcmNotificationData {
  notificationId?: string;
  captainId?: string;
  userId?: string;
  orderId?: string;
  bookingId?: string;
  rideId?: string;
  deliveryId?: string;
  settlementId?: string;
  ticketId?: string;
  correlationId?: string;
  type?: string;
  title?: string;
  body?: string;
  action?: string;
  route?: string;
  moduleId?: string;
  serviceId?: string;
  [key: string]: unknown;
}

export interface FcmMessageResult {
  messageId?: string;
  notification?: {
    title?: string;
    body?: string;
    imageUrl?: string;
  };
  data: FcmNotificationData;
  raw: MessagePayload;
}

export interface FcmTokenResult {
  success: boolean;
  token: string | null;
  message: string;
}

export type FcmMessageListener = (message: FcmMessageResult) => void;

export const FCM_SERVICE_WORKER_PATH = "/firebase-messaging-sw.js";

let messagingInstance: Messaging | null = null;
const unsubscribeForegroundListener: (() => void) | null = null;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof navigator !== "undefined";
}

function getVapidKey(): string {
  const key = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;
  if (!key?.trim()) {
    throw new Error("Missing NEXT_PUBLIC_FIREBASE_VAPID_KEY in .env.local.");
  }
  return key.trim();
}

export async function isFcmSupported(): Promise<boolean> {
  if (!isBrowser()) return false;
  try {
    return await isSupported();
  } catch {
    return false;
  }
}

export async function getFcmMessaging(): Promise<Messaging | null> {
  if (!isBrowser()) return null;
  if (messagingInstance) return messagingInstance;
  if (!(await isFcmSupported())) return null;

  messagingInstance = getMessaging(firebaseApp);
  return messagingInstance;
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!isBrowser() || !("Notification" in window)) return "denied";
  if (Notification.permission === "granted") return "granted";
  if (Notification.permission === "denied") return "denied";
  return Notification.requestPermission();
}

export async function registerFcmServiceWorker(): Promise<ServiceWorkerRegistration | null> {
  if (!isBrowser() || !("serviceWorker" in navigator)) return null;

  try {
    // The worker file must exist at public/firebase-messaging-sw.js.
    const registration = await navigator.serviceWorker.register(
      FCM_SERVICE_WORKER_PATH,
      { scope: "/" },
    );
    await navigator.serviceWorker.ready;
    return registration;
  } catch (error) {
    console.error("JuCaptain FCM service worker registration failed:", error);
    return null;
  }
}

export async function getCaptainFcmToken(): Promise<FcmTokenResult> {
  try {
    const messaging = await getFcmMessaging();
    if (!messaging) {
      return {
        success: false,
        token: null,
        message: "Firebase Cloud Messaging is not supported in this browser.",
      };
    }

    const permission = await requestNotificationPermission();
    if (permission !== "granted") {
      return {
        success: false,
        token: null,
        message: "Notification permission was not granted.",
      };
    }

    const registration = await registerFcmServiceWorker();
    if (!registration) {
      return {
        success: false,
        token: null,
        message: "Unable to register /firebase-messaging-sw.js.",
      };
    }

    const token = await getToken(messaging, {
      vapidKey: getVapidKey(),
      serviceWorkerRegistration: registration,
    });

    if (!token) {
      return {
        success: false,
        token: null,
        message: "Firebase did not return an FCM registration token.",
      };
    }

    // Token retrieval is not token persistence. Save it through an
    // authenticated backend endpoint/callable before targeted pushes can work.
    return {
      success: true,
      token,
      message: "FCM registration token obtained successfully.",
    };
  } catch (error) {
    console.error("Unable to obtain JuCaptain FCM token:", error);
    return {
      success: false,
      token: null,
      message: error instanceof Error ? error.message : "Unable to obtain FCM token.",
    };
  }
}

function normalizeMessageData(payload: MessagePayload): FcmNotificationData {
  return { ...(payload.data ?? {}) };
}

let foregroundMessageUnsubscribe: (() => void) | null = null;

export async function subscribeToForegroundMessages(
  callback: (message: FcmMessageResult) => void,
): Promise<() => void> {
  const messaging = await getFcmMessaging();

  if (!messaging) {
    console.warn("Firebase Messaging is unavailable in this browser.");
    return () => undefined;
  }

  // Remove the previous listener to prevent duplicate notifications.
  
foregroundMessageUnsubscribe = onMessage(messaging, (payload) => {
  callback({
    data: normalizeMessageData(payload),
    notification: payload.notification
      ? {
          title: payload.notification.title,
          body: payload.notification.body,
          imageUrl: payload.notification.image,
        }
      : undefined,
    raw: payload,
  });
});


  return () => {
    foregroundMessageUnsubscribe?.();
    foregroundMessageUnsubscribe = null;
  };
}

export function unsubscribeFromForegroundMessages(): void {
  foregroundMessageUnsubscribe?.();
  foregroundMessageUnsubscribe = null;
}

export function parseCaptainNotification(
  message: FcmMessageResult,
): CaptainNotificationPayload {
  return {
    ...message.data,
    title: message.notification?.title ?? message.data.title,
    body: message.notification?.body ?? message.data.body,
  };
}

export function isDispatchNotification(message: FcmMessageResult): boolean {
  const t = (message.data.type ?? "").toLowerCase();
  return [
    "offer",
    "dispatch",
    "ride.assigned",
    "captain.assigned",
    "order.ready",
  ].includes(t);
}

export function isRideNotification(message: FcmMessageResult): boolean {
  return [
    "ride.requested",
    "ride.assigned",
    "ride.started",
    "ride.completed",
  ].includes(message.data.type?.toLowerCase() ?? "");
}

export function isOrderNotification(message: FcmMessageResult): boolean {
  return [
    "order.created",
    "order.accepted",
    "order.ready",
    "order.picked_up",
    "order.delivered",
  ].includes(message.data.type?.toLowerCase() ?? "");
}

export function isCaptainAssignedEvent(message: FcmMessageResult): boolean {
  return message.data.type === "captain.assigned";
}
export function isRideAssignedEvent(message: FcmMessageResult): boolean {
  return message.data.type === "ride.assigned";
}
export function isRideRequestedEvent(message: FcmMessageResult): boolean {
  return message.data.type === "ride.requested";
}
export function isOrderReadyEvent(message: FcmMessageResult): boolean {
  return message.data.type === "order.ready";
}
export function isPaymentPaidEvent(message: FcmMessageResult): boolean {
  return message.data.type === "payment.paid";
}
export function isSettlementPaidEvent(message: FcmMessageResult): boolean {
  return message.data.type === "settlement.paid";
}

export function getNotificationId(message: FcmMessageResult): string | null {
  return message.data.notificationId ?? null;
}
export function getCorrelationId(message: FcmMessageResult): string | null {
  return message.data.correlationId ?? null;
}
export function getRideId(message: FcmMessageResult): string | null {
  return message.data.rideId ?? null;
}
export function getOrderId(message: FcmMessageResult): string | null {
  return message.data.orderId ?? null;
}
export function getBookingId(message: FcmMessageResult): string | null {
  return message.data.bookingId ?? null;
}
export function getDeliveryId(message: FcmMessageResult): string | null {
  return message.data.deliveryId ?? null;
}

export function getNotificationRoute(message: FcmMessageResult): string | null {
  const route = message.data.route;
  if (typeof route !== "string" || !route.trim()) return null;

  // Only allow same-origin relative routes. Avoid open redirects.
  if (!route.startsWith("/") || route.startsWith("//")) return null;
  return route.trim();
}

export function getNotificationTitle(message: FcmMessageResult): string {
  return message.notification?.title ?? message.data.title ?? "JuCaptain";
}
export function getNotificationBody(message: FcmMessageResult): string {
  return (
    message.notification?.body ??
    message.data.body ??
    "You have a new operational notification."
  );
}

export function disposeFcmHandler(): void {
  unsubscribeFromForegroundMessages();
  messagingInstance = null;
}

const fcmHandler = {
  isFcmSupported,
  getFcmMessaging,
  requestNotificationPermission,
  registerFcmServiceWorker,
  getCaptainFcmToken,
  subscribeToForegroundMessages,
  unsubscribeFromForegroundMessages,
  parseCaptainNotification,
  isDispatchNotification,
  isRideNotification,
  isOrderNotification,
  isCaptainAssignedEvent,
  isRideAssignedEvent,
  isRideRequestedEvent,
  isOrderReadyEvent,
  isPaymentPaidEvent,
  isSettlementPaidEvent,
  getNotificationId,
  getCorrelationId,
  getRideId,
  getOrderId,
  getBookingId,
  getDeliveryId,
  getNotificationRoute,
  getNotificationTitle,
  getNotificationBody,
  disposeFcmHandler,
};

export default fcmHandler;

