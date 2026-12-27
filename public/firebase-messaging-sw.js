
// /* Firebase Messaging background service worker */

// importScripts(
//   "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
// );
// importScripts(
//   "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
// );

// firebase.initializeApp({
//   apiKey: "YOUR_FIREBASE_API_KEY",
//   authDomain: "YOUR_FIREBASE_AUTH_DOMAIN",
//   projectId: "YOUR_FIREBASE_PROJECT_ID",
//   storageBucket: "YOUR_FIREBASE_STORAGE_BUCKET",
//   messagingSenderId: "994732395541",
//   appId: "YOUR_FIREBASE_APP_ID",
// });

// const messaging = firebase.messaging();

// messaging.onBackgroundMessage((payload) => {
//   console.log("JuCaptain background message:", payload);

//   const title =
//     payload.notification?.title ||
//     payload.data?.title ||
//     "JuCaptain";

//   const options = {
//     body:
//       payload.notification?.body ||
//       payload.data?.body ||
//       "You have a new notification.",
//     data: {
//       route: payload.data?.route || "/profile/inbox",
//       notificationId: payload.data?.notificationId || "",
//     },
//     tag: payload.data?.notificationId || undefined,
//   };

//   // A notification payload may already be displayed by the browser.
//   // Only display one manually for data-only messages.
//   if (!payload.notification) {
//     return self.registration.showNotification(title, options);
//   }
// });

// self.addEventListener("notificationclick", (event) => {
//   event.notification.close();

//   const route = event.notification.data?.route || "/profile/inbox";
//   const targetUrl = new URL(route, self.location.origin).href;

//   event.waitUntil(
//     clients.matchAll({ type: "window", includeUncontrolled: true })
//       .then((windowClients) => {
//         for (const client of windowClients) {
//           if (client.url.startsWith(self.location.origin)) {
//             client.navigate(targetUrl);
//             return client.focus();
//           }
//         }

//         return clients.openWindow(targetUrl);
//       })
//   );
// });



importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
);
importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);

firebase.initializeApp({
  apiKey: "AIzaSyASwLwxRgGGHgosa6EOHrB0JwRtIWsH-wo",
  authDomain: "juone-final.firebaseapp.com",
  projectId: "juone-final",
  storageBucket: "juone-final.firebasestorage.app",
  messagingSenderId: "994732395541",
  appId: "1:994732395541:web:7e6f35d259964ba4ef921c",
  measurementId: "G-41SBQM4VGS",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  console.log("[JuCaptain] Background message:", payload);

  // Notification payloads are normally displayed automatically.
  if (payload.notification) return;

  const data = payload.data || {};
  const requestedRoute = data.route;
  const route =
    typeof requestedRoute === "string" &&
    requestedRoute.startsWith("/") &&
    !requestedRoute.startsWith("//")
      ? requestedRoute
      : "/dashboard/inbox";

  return self.registration.showNotification(
    data.title || "JuCaptain",
    {
      body: data.body || "You have a new notification.",
      data: { route },
      tag: data.notificationId || undefined,
    }
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const requestedRoute = event.notification.data?.route;
  const route =
    typeof requestedRoute === "string" &&
    requestedRoute.startsWith("/") &&
    !requestedRoute.startsWith("//")
      ? requestedRoute
      : "/dashboard/inbox";

  const target = new URL(route, self.location.origin).href;

  event.waitUntil(
    self.clients.matchAll({
      type: "window",
      includeUncontrolled: true,
    }).then(async (windows) => {
      for (const client of windows) {
        if (client.url.startsWith(self.location.origin)) {
          await client.navigate(target);
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});
