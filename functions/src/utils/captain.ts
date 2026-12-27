// functions/src/utils/captain.ts
import { getFirestore } from "firebase-admin/firestore";
import { HttpsError } from "firebase-functions/v2/https";
import { COLLECTIONS } from "../config";

const db = getFirestore();

export async function resolveCaptainId(authUid: string): Promise<string> {
  if (!authUid) {
    throw new HttpsError("unauthenticated", "Sign-in required.");
  }
  const direct = await db.collection(COLLECTIONS.captains).doc(authUid).get();
  if (direct.exists) {
    return direct.id;
  }
  throw new HttpsError("permission-denied", "Captain account not found.");
}

export function captainIdFromUid(uid: string): string {
  return uid;
}