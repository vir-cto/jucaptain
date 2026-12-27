

// // export const sendNotification = /* similar helper for other types */;


// import {getMessaging} from "firebase-admin/messaging";
// import {getFirestore} from "firebase-admin/firestore";
// import {COLLECTIONS} from "../config";

// export async function sendPushToCaptain(
//   captainId: string,
//   title: string,
//   body: string,
//   data: Record<string, string> = {},
// ) {
//   const db = getFirestore();
//   const cap = await db.collection(COLLECTIONS.captains).doc(captainId).get();
//   const token = cap.data()?.fcmToken;
//   if (!token) return;

//   await getMessaging().send({
//     token,
//     notification: {title, body},
//     data,
//     android: {priority: "high"},
//     apns: {payload: {aps: {sound: "default", contentAvailable: true}}},
//   });
// }


import {getMessaging} from "firebase-admin/messaging";
import {getFirestore} from "firebase-admin/firestore";
import {COLLECTIONS} from "../config";

/**
 * Sends a high-priority FCM notification to a captain.
 * Supports a single fcmToken or an fcmTokens array on the captain document.
 *
 * @param {string} captainId - ID of the captain receiving the notification.
 * @param {string} title - Notification title.
 * @param {string} body - Notification message body.
 * @param {Record<string, string>} data - Additional string-valued FCM data.
 * @return {Promise<void>} Resolves after notification delivery attempts finish.
 */
export async function sendPushToCaptain(
  captainId: string,
  title: string,
  body: string,
  data: Record<string, string> = {},
): Promise<void> {
  const db = getFirestore();
  const cap = await db.collection(COLLECTIONS.captains).doc(captainId).get();
  if (!cap.exists) return;

  const capData = cap.data() ?? {};
  const tokens: string[] = [];

  if (typeof capData.fcmToken === "string" && capData.fcmToken.trim()) {
    tokens.push(capData.fcmToken.trim());
  }
  if (Array.isArray(capData.fcmTokens)) {
    for (const t of capData.fcmTokens) {
      if (typeof t === "string" && t.trim() && !tokens.includes(t.trim())) {
        tokens.push(t.trim());
      }
    }
  }

  if (tokens.length === 0) {
    console.warn("No FCM token for captain", captainId);
    return;
  }

  // FCM data values must be strings
  const stringData: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    stringData[k] = v == null ? "" : String(v);
  }

  const messaging = getMessaging();

  await Promise.all(
    tokens.map(async (token) => {
      try {
        await messaging.send({
          token,
          notification: {title, body},
          data: stringData,
          android: {
            priority: "high",
            notification: {
              channelId: "offers",
              sound: "default",
            },
          },
          apns: {
            payload: {
              aps: {
                sound: "default",
                contentAvailable: true,
              },
            },
          },
        });
      } catch (err) {
        console.error("FCM send failed", {captainId, token: token.slice(0, 12), err});
      }
    }),
  );
}
