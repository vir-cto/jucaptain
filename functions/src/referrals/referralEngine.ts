import { onCall, HttpsError } from "firebase-functions/v2/https";
import { FieldValue, getFirestore } from "firebase-admin/firestore";
import { COLLECTIONS, REGION } from "../config";
import { resolveCaptainId } from "../utils/captain";

const db = getFirestore();

async function riderProgramme() {
  const snap = await db.collection("system_config").doc("referral_program").get();
  const rider = (snap.data()?.rider ?? {}) as { enabled?: boolean; rewardPaise?: number; minTrips?: number; codePrefix?: string };
  return {
    enabled: rider.enabled === true,
    rewardPaise: Number(rider.rewardPaise ?? 0),
    minTrips: Number(rider.minTrips ?? 20),
    prefix: String(rider.codePrefix ?? "CAP").toUpperCase().slice(0, 4) || "CAP",
  };
}

export const getOrCreateReferralCode = onCall({ region: REGION }, async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign-in required");
  const captainId = await resolveCaptainId(request.auth.uid);
  const ref = db.collection(COLLECTIONS.captains).doc(captainId);
  const snap = await ref.get();
  if (!snap.exists) throw new HttpsError("not-found", "Captain record not found");
  if (snap.data()?.referralCode) return { referralCode: snap.data()?.referralCode, captainId };
  const programme = await riderProgramme();
  const referralCode = `${programme.prefix}${request.auth.uid.slice(0, 6).toUpperCase()}`;
  await ref.update({ referralCode, updatedAt: FieldValue.serverTimestamp() });
  return { referralCode, captainId };
});

export const applyReferralCode = onCall({ region: REGION }, async (request) => {
  if (!request.auth) throw new HttpsError("unauthenticated", "Sign-in required");
  const rawCode = String(request.data?.referralCode ?? "").trim().toUpperCase();
  if (!rawCode) throw new HttpsError("invalid-argument", "Referral code cannot be empty");
  const captainId = await resolveCaptainId(request.auth.uid);
  const captainRef = db.collection(COLLECTIONS.captains).doc(captainId);
  const captainSnap = await captainRef.get();
  if (!captainSnap.exists) throw new HttpsError("not-found", "Captain record not found");
  if (captainSnap.data()?.referredBy) throw new HttpsError("failed-precondition", "You have already applied a referral code.");
  const found = await db.collection(COLLECTIONS.captains).where("referralCode", "==", rawCode).limit(1).get();
  if (found.empty) throw new HttpsError("not-found", "Invalid referral code.");
  const referrerId = found.docs[0].id;
  if (referrerId === captainId) throw new HttpsError("invalid-argument", "You cannot refer yourself.");
  await captainRef.update({ referredBy: referrerId, referredByCode: rawCode, referredAt: FieldValue.serverTimestamp() });
  await found.docs[0].ref.update({ referralCount: FieldValue.increment(1) });
  return { success: true, referralCode: rawCode };
});

export async function processReferralRewardForOrder(referredCaptainId: string, orderId: string): Promise<{ rewardPaise: number; referrerId: string | null }> {
  const programme = await riderProgramme();
  if (!programme.enabled || programme.rewardPaise <= 0) return { rewardPaise: 0, referrerId: null };
  const captainRef = db.collection(COLLECTIONS.captains).doc(referredCaptainId);
  const captainSnap = await captainRef.get();
  const referrerId = String(captainSnap.data()?.referredBy ?? "");
  if (!referrerId || captainSnap.data()?.referralCredited === true) return { rewardPaise: 0, referrerId: null };
  const trips = Number(captainSnap.data()?.completedTrips ?? captainSnap.data()?.lifetimeTrips ?? 0);
  if (trips < programme.minTrips) return { rewardPaise: 0, referrerId };
  await db.runTransaction(async (tx) => {
    const fresh = await tx.get(captainRef);
    if (fresh.data()?.referralCredited === true) return;
    tx.update(captainRef, { referralCredited: true });
    tx.update(db.collection(COLLECTIONS.captains).doc(referrerId), { walletBalancePaise: FieldValue.increment(programme.rewardPaise) });
    tx.set(db.collection("captain_ledger").doc(), {
      captainId: referrerId, amountPaise: programme.rewardPaise, type: "REFERRAL_REWARD", orderId, status: "POSTED", createdAt: FieldValue.serverTimestamp(),
    });
  });
  return { rewardPaise: programme.rewardPaise, referrerId };
}