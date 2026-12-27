// import { onCall, HttpsError } from "firebase-functions/v2/https";
// import { FieldValue, getFirestore } from "firebase-admin/firestore";
// import { COLLECTIONS } from "../config";
// import { resolveCaptainId } from "../utils/captain";

// const db = getFirestore();
// const REGION = "asia-south1";

// export const settleCaptainDue = onCall(
//   { region: REGION },
//   async (request) => {
//     if (!request.auth) {
//       throw new HttpsError("unauthenticated", "Sign-in required");
//     }

//     const amountPaise = Number(request.data?.amountPaise);
//     const method = String(request.data?.method || "UPI_QR");
//     const note = String(request.data?.note || "");

//     if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) {
//       throw new HttpsError("invalid-argument", "Valid amountPaise required");
//     }

//     const captainId = await resolveCaptainId(request.auth.uid);
//     const captainRef = db.collection(COLLECTIONS.captains).doc(captainId);
//     const ledgerRef = db.collection("ledger").doc();

//     await db.runTransaction(async (tx) => {
//       const captainSnap = await tx.get(captainRef);
//       if (!captainSnap.exists) {
//         throw new HttpsError("not-found", "Captain not found");
//       }

//       const current = captainSnap.data()!;
//       const currentDue = Number(current.duePaise ?? 0);
//       const currentBalance = Number(current.walletBalancePaise ?? 0);

//       // Reduce due (never go below zero)
//       const newDue = Math.max(0, currentDue - amountPaise);

//       // Optionally add excess to wallet balance if they over-pay
//       const excess = amountPaise > currentDue ? amountPaise - currentDue : 0;
//       const newBalance = currentBalance + excess;

//       tx.update(captainRef, {
//         duePaise: newDue,
//         walletBalancePaise: newBalance,
//         lastSettledAt: FieldValue.serverTimestamp(),
//         updatedAt: FieldValue.serverTimestamp(),
//       });

//       // Ledger entry
//       tx.set(ledgerRef, {
//         type: "DUE_SETTLEMENT",
//         captainId,
//         amountPaise,
//         method,
//         note,
//         previousDuePaise: currentDue,
//         newDuePaise: newDue,
//         createdAt: FieldValue.serverTimestamp(),
//         createdBy: request.auth!.uid,
//       });
//     });

//     // Also clear walletBlocked if due is now under threshold
//     const captainSnap = await captainRef.get();
//     const dueAfter = Number(captainSnap.data()?.duePaise ?? 0);
//     if (dueAfter < 200_000) { // ₹2000 threshold
//       await captainRef.update({
//         walletBlocked: false,
//         walletBlockReason: null,
//         updatedAt: FieldValue.serverTimestamp(),
//       });
//     }

//     return {
//       success: true,
//       message: `₹${(amountPaise / 100).toFixed(0)} recorded. Outstanding due updated.`,
//     };
//   },
// );









import { onCall, HttpsError } from "firebase-functions/v2/https";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { resolveCaptainId } from "../utils/captain";

const db = getFirestore();

export const settleCaptainDue = onCall({ region: "asia-south1" }, async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign-in required");
  const amountPaise = Number(request.data?.amountPaise);
  if (!Number.isSafeInteger(amountPaise) || amountPaise <= 0) {
    throw new HttpsError("invalid-argument", "Valid amountPaise required");
  }
  const captainId = await resolveCaptainId(request.auth.uid);
  const captainRef = db.collection("captains").doc(captainId);
  await db.runTransaction(async (tx) => {
    const snap = await tx.get(captainRef);
    const due = Number(snap.data()?.duePaise ?? 0);
    const balance = Number(snap.data()?.walletBalancePaise ?? 0);
    const newDue = Math.max(0, due - amountPaise);
    const excess = amountPaise > due ? amountPaise - due : 0;
    tx.set(captainRef, {
      duePaise: newDue,
      walletBalancePaise: balance + excess,
      lastSettledAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    }, { merge: true });
    tx.set(db.collection("captain_ledger").doc(), {
      type: "DUE_SETTLEMENT",
      captainId,
      amountPaise,
      method: String(request.data?.method || "UPI_QR"),
      note: String(request.data?.note || ""),
      previousDuePaise: due,
      newDuePaise: newDue,
      createdAt: FieldValue.serverTimestamp(),
    });
  });
  const after = await captainRef.get();
  if (Number(after.data()?.duePaise ?? 0) < 200000) {
    await captainRef.update({ walletBlocked: false, walletBlockReason: null, accountBlockStatus: "OK" });
  }
  return { success: true, message: `₹${(amountPaise / 100).toFixed(0)} recorded.` };
});