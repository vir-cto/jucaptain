import {onDocumentUpdated} from "firebase-functions/v2/firestore";
import {getFirestore, FieldValue} from "firebase-admin/firestore";
import {COLLECTIONS} from "../config";

/**
 * When the last pending offer expires/rejects and order is still SEARCHING_CAPTAIN,
 * reset so the engine can run again (or escalate).
 */
export const onOfferTerminal = onDocumentUpdated(
  {
    document: `${COLLECTIONS.offers}/{offerId}`,
    region: "asia-south1",
  },
  async (event) => {
    const before = event.data?.before.data();
    const after = event.data?.after.data();
    if (!before || !after) return;

    if (
      before.status === after.status ||
      !["EXPIRED", "REJECTED", "CANCELLED"].includes(after.status)
    ) {
      return;
    }

    const orderId = after.orderId;
    const db = getFirestore();

    const pendingSnap = await db
      .collection(COLLECTIONS.offers)
      .where("orderId", "==", orderId)
      .where("status", "==", "OFFERED")
      .limit(1)
      .get();

    if (!pendingSnap.empty) return; // still have pending offers

    const orderRef = db.collection(COLLECTIONS.orders).doc(orderId);
    const orderSnap = await orderRef.get();
    if (!orderSnap.exists) return;

    const order = orderSnap.data()!;
    const status = order.orderStatus ?? order.status;

    if (status !== "SEARCHING_CAPTAIN" && status !== "OFFERED") return;
    if (order.assignedCaptainId || order.captainId) return;

    // Reset so engine can pick it up again (or mark for manual)
    await orderRef.update({
      dispatchStatus: "RETRY",
      offerIds: [],
      updatedAt: FieldValue.serverTimestamp(),
    });

    // Optional: force status flip to re-trigger engine
    // await orderRef.update({ orderStatus: "SEARCHING_CAPTAIN", status: "SEARCHING_CAPTAIN" });
  },
);
