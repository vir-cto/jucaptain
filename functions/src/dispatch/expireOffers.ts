// import {onSchedule} from "firebase-functions/v2/scheduler";
// import {getFirestore} from "firebase-admin/firestore";
// import {COLLECTIONS} from "../config";
// import {expireOffer} from "./offer";

// export const expirePendingOffers = onSchedule("every 1 minutes", async () => {
//   const db = getFirestore();
//   const now = Date.now();

//   const snap = await db
//     .collection(COLLECTIONS.offers)
//     .where("status", "==", "OFFERED")
//     .where("expiresAt", "<=", new Date(now))
//     .limit(100)
//     .get();

//   for (const doc of snap.docs) {
//     await expireOffer(doc.id);
//   }
// });


import { onSchedule } from "firebase-functions/v2/scheduler";
import { REGION } from "../config";
import { expireStaleOffers } from "./offer";

export const expirePendingOffers = onSchedule({ schedule: "every 1 minutes", region: REGION }, async () => {
  await expireStaleOffers();
});