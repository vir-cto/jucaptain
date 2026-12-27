// functions/src/dispatch/assignment.ts
import { onCall, HttpsError } from "firebase-functions/v2/https";
import { COL, REGION, db } from "../config";
import { acceptOffer, declineOffer } from "./offer";

export const respondToOffer = onCall({ region: REGION }, async (req) => {
  const uid = req.auth?.uid;
  if (!uid) throw new HttpsError("unauthenticated", "Sign-in required.");
  const offerId = String(req.data?.offerId ?? "");
  const action = String(req.data?.action ?? "").toUpperCase();
  if (!offerId || !["ACCEPT", "REJECT"].includes(action)) {
    throw new HttpsError("invalid-argument", "Provide offerId and action ACCEPT or REJECT.");
  }
  const offer = (await db.collection(COL.offers).doc(offerId).get()).data();
  if (!offer) throw new HttpsError("not-found", "Offer not found.");
  if (offer.captainId !== uid) {
    throw new HttpsError("permission-denied", "This offer belongs to another captain.");
  }
  const orderId = String(offer.orderId);
  const forwarded = { ...req, data: { orderId, assignment: req.data?.assignment } };
  if (action === "ACCEPT") {
    const r = await acceptOffer.run(forwarded as never);
    return { success: true, accepted: true, orderId, ...(r as object) };
  }
  await declineOffer.run(forwarded as never);
  return { success: true, accepted: false, reason: "REJECTED", orderId };
});