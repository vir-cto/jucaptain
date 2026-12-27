// src/scripts/migrate-captain-fields.ts
/**
 * Migration Script: Firestore Captains Field Cleanup
 *
 * Removes obsolete / legacy fields from captains/{captainId} documents:
 * - state
 * - dateOfBirth
 * - pincode
 * - licenseNumber
 * - aadhaarNumber
 * - stateId
 * - districtId
 * - pincodeId
 *
 * Keeps:
 * - drivingLicenseNumber
 * - fullName / name
 * - email, mobile/phone
 * - gender, address
 * - vehicleType, vehicleModel, vehicleNumber, vehicleYear, vehicleColor
 * - documents (aadhaarUrl, drivingLicenseUrl, panUrl, rcBookUrl, captainPhotoUrl)
 * - allowedServices, selectedServices, primaryService, allowedVehicles
 */

import { collection, getDocs, updateDoc, doc, deleteField } from "firebase/firestore";
import { db } from "../lib/firebase";

export async function migrateCaptainCollection() {
  console.log("Starting captain fields cleanup migration...");

  const captainsSnap = await getDocs(collection(db, "captains"));
  console.log(`Found ${captainsSnap.docs.length} captain documents.`);

  let updatedCount = 0;

  for (const captainDoc of captainsSnap.docs) {
    const data = captainDoc.data();
    const updates: Record<string, any> = {};

    // Remove obsolete fields if present
    if (data.state !== undefined) updates.state = deleteField();
    if (data.dateOfBirth !== undefined) updates.dateOfBirth = deleteField();
    if (data.pincode !== undefined) updates.pincode = deleteField();
    if (data.licenseNumber !== undefined) updates.licenseNumber = deleteField();
    if (data.aadhaarNumber !== undefined) updates.aadhaarNumber = deleteField();
    if (data.stateId !== undefined) updates.stateId = deleteField();
    if (data.districtId !== undefined) updates.districtId = deleteField();
    if (data.pincodeId !== undefined) updates.pincodeId = deleteField();

    // Preserve drivingLicenseNumber if previously stored in licenseNumber
    if (!data.drivingLicenseNumber && data.licenseNumber) {
      updates.drivingLicenseNumber = data.licenseNumber;
    }

    if (Object.keys(updates).length > 0) {
      await updateDoc(doc(db, "captains", captainDoc.id), updates);
      updatedCount++;
      console.log(`Cleaned up captain: ${captainDoc.id}`);
    }
  }

  console.log(`Migration complete. Successfully updated ${updatedCount} documents.`);
  return { updatedCount, total: captainsSnap.docs.length };
}

