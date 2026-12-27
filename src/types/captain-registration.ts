// // src/types/captain-registration.ts

// export type ServiceType =
//   | "JURIDE"
//   | "JUCART"
//   | "JUPARCEL"
//   | "JURENTALS"
//   | "JUPACKERS"
//   | "JULOGISTICS";

// export interface LocationStepData {
//   serviceCity: string;
//   serviceDistrict: string;
// }

// export interface PersonalInfoStepData {
//   fullName: string;
//   mobile: string;
//   email?: string;
//   gender?: "MALE" | "FEMALE" | "OTHER";
//   address?: string;
// }

// export interface ServiceSetupStepData {
//   selectedServices: ServiceType[];
// }

// /* ---------- JuRide ---------- */
// export type JuRideVehicleType = "BIKE" | "AUTO" | "CAR" | "LUXURY_CAR";

// export type JuRideAvailableService =
//   | "RIDE"
//   | "JUCART"
//   | "JUPARCEL_BELOW_10KG"
//   | "JUPARCEL_BELOW_20KG";

// export interface JuRideServiceDetails {
//   vehicleType: JuRideVehicleType;
//   availableServices: JuRideAvailableService[];
// }

// /* ---------- Other services ---------- */
// export interface JuRentalsServiceDetails {
//   rentalMode: "SELF_DRIVE" | "WITH_DRIVER" | "BOTH";
//   rentalFuelPolicy?: "FULL_TO_FULL" | "AS_IS" | "INCLUDED";
//   preferredVehicleTypes?: ("HATCHBACK" | "SEDAN" | "SUV" | "LUXURY")[];
// }

// export interface JuPackersServiceDetails {
//   packersCapabilities: ("LOCAL" | "INTERCITY" | "PACKING" | "LOADING")[];
//   pickupDistrict?: string;
//   destinationDistrict?: string;
// }

// export interface JuLogisticsServiceDetails {
//   providerType: "INDIVIDUAL" | "FLEET_OWNER" | "COMPANY" | "PERSONAL" | "BUSINESS";
//   movementScope?: "LOCAL" | "STATE" | "INTERSTATE";
//   logisticsShipmentRange?: "LIGHT" | "MEDIUM" | "HEAVY";
//   businessName?: string;
//   pickupDistrict?: string;
//   destinationDistrict?: string;
// }

// export interface ServiceDetailsStepData {
//   juride?: JuRideServiceDetails;
//   jurentals?: JuRentalsServiceDetails;
//   jupackers?: JuPackersServiceDetails;
//   julogistics?: JuLogisticsServiceDetails;
// }

// export interface VehicleDetailsStepData {
//   registrationNumber: string;
//   vehicleType?: "BIKE" | "AUTO" | "CAR" | "TRUCK";
//   truckSubcategory?: "3_WHEELER" | "4_WHEELER" | "CONTAINER";
//   vehicleModel: string;
//   vehicleYear: string;
//   vehicleColor?: string;
//   drivingLicenseNumber?: string;
//   frontPhotoUrl?: string;
//   rearPhotoUrl?: string;
//   sidePhotoUrl?: string;
//   insuranceDocUrl?: string;
//   insuranceDocName?: string;
//   insurancePolicyNumber?: string;
//   insuranceProvider?: string;
//   insuranceExpiryDate?: string;
// }

// export interface CreateAccountStepData {
//   password: string;
//   confirmPassword: string;
//   referralCode?: string;
// }

// export interface DocumentsStepData {
//   aadhaarUrl?: string;
//   drivingLicenseUrl?: string;
//   panUrl?: string;
//   rcBookUrl?: string;
//   captainPhotoUrl?: string;
//   aadhaarNumber?: string;
//   panNumber?: string;
//   drivingLicenseNumber?: string;
// }

// export interface CaptainRegistrationDraft {
//   location: LocationStepData;
//   personalInfo: PersonalInfoStepData;
//   serviceSetup: ServiceSetupStepData;
//   serviceDetails: ServiceDetailsStepData;
//   vehicleDetails: VehicleDetailsStepData;
//   createAccount: CreateAccountStepData;
//   documents: DocumentsStepData;
//   currentStep: number;
// }















// import type { OnboardingMode, VehicleClass } from "@/lib/service-vehicle-map";
// export type { OnboardingMode, VehicleClass };

// export type TruckType = "3W" | "4W" | "CONTAINER";
// export type RentalMode = "WITH_DRIVER" | "SELF_DRIVE";
// export type PackersScope = "LOCAL" | "INTERCITY" | "BOTH";
// export type VerificationStatus = "DRAFT" | "SUBMITTED" | "PENDING" | "ACTIVE" | "REJECTED";
// export type DocKey = "dl" | "rc" | "aadhaar" | "pan" | "selfie" | "bankProof" | "businessProof" | "gstCertificate";

// export interface RentalFleetItem { vehicleClass: VehicleClass; registrationNumber: string; make: string; model: string }
// export interface PackersTruck { registrationNumber: string; capacityKg: number; rcUrl: string; driverName: string; dlNumber: string; dlUrl: string }

// export interface CaptainDraft {
//   fullName: string; email: string; mobile: string;
//   cityId: string; cityName: string; districtId: string; stateId: string; isMetro: boolean;
//   mode: OnboardingMode | null;
//   vehicleClass: VehicleClass | null;
//   vehicle: { registrationNumber: string; make: string; model: string; year: string; truckType: TruckType | "" };
//   rentals: { modes: RentalMode[]; fleet: RentalFleetItem[] };
//   packers: { scope: PackersScope | ""; gstin: string; crewSize: number; helperCount: number; skills: string[]; fleet: PackersTruck[] };
//   documents: Partial<Record<DocKey, string>>;
//   referralCode: string;
// }

// export const emptyDraft = (): CaptainDraft => ({
//   fullName: "", email: "", mobile: "",
//   cityId: "", cityName: "", districtId: "", stateId: "", isMetro: false,
//   mode: null, vehicleClass: null,
//   vehicle: { registrationNumber: "", make: "", model: "", year: "", truckType: "" },
//   rentals: { modes: [], fleet: [] },
//   packers: { scope: "", gstin: "", crewSize: 0, helperCount: 0, skills: [], fleet: [] },
//   documents: {}, referralCode: "",
// });

// export interface StepProps { draft: CaptainDraft; onChange: (patch: Partial<CaptainDraft>) => void }
// export type StepKey = "location" | "service" | "vehicle" | "details" | "documents";

// export function visibleSteps(d: CaptainDraft): StepKey[] {
//   const steps: StepKey[] = ["location", "service"];
//   if (d.mode === "VEHICLE") steps.push("vehicle");
//   if (d.mode === "RENTALS" || d.mode === "PACKERS_MOVERS") steps.push("details");
//   steps.push("documents");
//   return steps;
// }

// export interface DocRequirement { id: string; label: string; keys: DocKey[]; anyOf: boolean }
// const req = (id: string, label: string, keys: DocKey[] = [id as DocKey], anyOf = false): DocRequirement => ({ id, label, keys, anyOf });

// export function documentRequirements(d: CaptainDraft): DocRequirement[] {
//   const common = [req("selfie", "Selfie"), req("bankProof", "Bank passbook / UPI proof")];
//   if (d.mode === "VEHICLE") return [req("dl", "Driving licence"), req("rc", "Vehicle RC"), req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true), ...common];
//   if (d.mode === "RENTALS") return [req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true), req("businessProof", "Business proof"), ...common];
//   if (d.mode === "PACKERS_MOVERS") {
//     const list = [req("aadhaar", "Aadhaar"), req("pan", "PAN"), req("businessProof", "Business proof"), ...common];
//     if (d.packers.scope === "INTERCITY" || d.packers.scope === "BOTH") list.push(req("gstCertificate", "GST certificate"));
//     return list;
//   }
//   return common;
// }

// export function missingDocuments(d: CaptainDraft): DocRequirement[] {
//   return documentRequirements(d).filter((r) => {
//     const has = (k: DocKey) => !!d.documents[k];
//     return r.anyOf ? !r.keys.some(has) : !r.keys.every(has);
//   });
// }

// const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;

// export function validateStep(step: StepKey, d: CaptainDraft): string | null {
//   switch (step) {
//     case "location": return d.cityId ? null : "Pick your city";
//     case "service": return d.mode ? null : "Choose Vehicle, Rentals or Packers & Movers";
//     case "vehicle":
//       if (!d.vehicleClass) return "Choose Bike, Auto, Car or Truck";
//       if (d.vehicleClass === "TRUCK" && !d.vehicle.truckType) return "Choose the truck type";
//       if (!d.vehicle.registrationNumber.trim() || !d.vehicle.make.trim() || !d.vehicle.model.trim()) return "Fill in the vehicle number, make and model";
//       return null;
//     case "details":
//       if (d.mode === "RENTALS") {
//         if (!d.rentals.modes.length) return "Choose with-driver, self-drive or both";
//         if (!d.rentals.fleet.length) return "Add at least one fleet vehicle";
//         if (d.rentals.fleet.some((f) => !f.registrationNumber.trim())) return "Every fleet vehicle needs a number";
//         return null;
//       }
//       if (!d.packers.scope) return "Choose local, intercity or both";
//       if (d.packers.scope !== "LOCAL" && !GSTIN.test(d.packers.gstin.toUpperCase())) return "Enter a valid GSTIN (required for intercity)";
//       if (d.packers.crewSize < 1) return "Enter the crew size";
//       if (!d.packers.fleet.length) return "Add at least one truck";
//       if (d.packers.fleet.some((t) => !t.registrationNumber.trim() || !(t.capacityKg > 0) || !t.rcUrl || !t.driverName.trim() || !t.dlUrl)) return "Each truck needs capacity, RC, and a driver with a commercial DL";
//       return null;
//     case "documents": {
//       const m = missingDocuments(d);
//       return m.length ? `Upload: ${m.map((x) => x.label).join(", ")}` : null;
//     }
//   }
// }












// import type { OnboardingMode, VehicleClass, Service } from "@/lib/service-vehicle-map";

// export type { OnboardingMode, VehicleClass };

// /** Same six captain services as SERVICE_LABEL. Do not use ServiceType from src/types/order.ts. */
// export type ServiceType = Service;

// export type TruckType = "3W" | "4W" | "CONTAINER";
// export type RentalMode = "WITH_DRIVER" | "SELF_DRIVE";
// export type PackersScope = "LOCAL" | "INTERCITY" | "BOTH";
// export type VerificationStatus = "DRAFT" | "SUBMITTED" | "PENDING" | "ACTIVE" | "REJECTED";
// export type DocKey = "dl" | "rc" | "aadhaar" | "pan" | "selfie" | "bankProof" | "businessProof" | "gstCertificate";

// export interface CreateAccountStepData {
//   password: string;
//   confirmPassword: string;
//   referralCode?: string;
// }

// export interface PersonalInfoStepData {
//   fullName: string;
//   mobile: string;
//   email?: string;
//   gender?: "MALE" | "FEMALE" | "OTHER" | "";
//   address?: string;
// }

// export interface RentalFleetItem {
//   vehicleClass: VehicleClass;
//   registrationNumber: string;
//   make: string;
//   model: string;
// }

// export interface PackersTruck {
//   registrationNumber: string;
//   capacityKg: number;
//   rcUrl: string;
//   driverName: string;
//   dlNumber: string;
//   dlUrl: string;
// }

// export interface CaptainDraft {
//   fullName: string;
//   email: string;
//   mobile: string;
//   cityId: string;
//   cityName: string;
//   districtId: string;
//   stateId: string;
//   isMetro: boolean;
//   mode: OnboardingMode | null;
//   vehicleClass: VehicleClass | null;
//   vehicle: {
//     registrationNumber: string;
//     make: string;
//     model: string;
//     year: string;
//     truckType: TruckType | "";
//   };
//   rentals: { modes: RentalMode[]; fleet: RentalFleetItem[] };
//   packers: {
//     scope: PackersScope | "";
//     gstin: string;
//     crewSize: number;
//     helperCount: number;
//     skills: string[];
//     fleet: PackersTruck[];
//   };
//   documents: Partial<Record<DocKey, string>>;
//   referralCode: string;
// }

// export const emptyDraft = (): CaptainDraft => ({
//   fullName: "",
//   email: "",
//   mobile: "",
//   cityId: "",
//   cityName: "",
//   districtId: "",
//   stateId: "",
//   isMetro: false,
//   mode: null,
//   vehicleClass: null,
//   vehicle: { registrationNumber: "", make: "", model: "", year: "", truckType: "" },
//   rentals: { modes: [], fleet: [] },
//   packers: { scope: "", gstin: "", crewSize: 0, helperCount: 0, skills: [], fleet: [] },
//   documents: {},
//   referralCode: "",
// });

// export interface StepProps {
//   draft: CaptainDraft;
//   onChange: (patch: Partial<CaptainDraft>) => void;
// }

// export type StepKey = "location" | "service" | "vehicle" | "details" | "documents";

// export function visibleSteps(d: CaptainDraft): StepKey[] {
//   const steps: StepKey[] = ["location", "service"];
//   if (d.mode === "VEHICLE") steps.push("vehicle");
//   if (d.mode === "RENTALS" || d.mode === "PACKERS_MOVERS") steps.push("details");
//   steps.push("documents");
//   return steps;
// }

// export interface DocRequirement {
//   id: string;
//   label: string;
//   keys: DocKey[];
//   anyOf: boolean;
// }

// const req = (
//   id: string,
//   label: string,
//   keys: DocKey[] = [id as DocKey],
//   anyOf = false,
// ): DocRequirement => ({ id, label, keys, anyOf });

// export function documentRequirements(d: CaptainDraft): DocRequirement[] {
//   const common = [req("selfie", "Selfie"), req("bankProof", "Bank passbook / UPI proof")];
//   if (d.mode === "VEHICLE") {
//     return [
//       req("dl", "Driving licence"),
//       req("rc", "Vehicle RC"),
//       req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true),
//       ...common,
//     ];
//   }
//   if (d.mode === "RENTALS") {
//     return [
//       req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true),
//       req("businessProof", "Business proof"),
//       ...common,
//     ];
//   }
//   if (d.mode === "PACKERS_MOVERS") {
//     const list = [
//       req("aadhaar", "Aadhaar"),
//       req("pan", "PAN"),
//       req("businessProof", "Business proof"),
//       ...common,
//     ];
//     if (d.packers.scope === "INTERCITY" || d.packers.scope === "BOTH") {
//       list.push(req("gstCertificate", "GST certificate"));
//     }
//     return list;
//   }
//   return common;
// }

// export function missingDocuments(d: CaptainDraft): DocRequirement[] {
//   return documentRequirements(d).filter((r) => {
//     const has = (k: DocKey) => !!d.documents[k];
//     return r.anyOf ? !r.keys.some(has) : !r.keys.every(has);
//   });
// }

// const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;

// export function validateStep(step: StepKey, d: CaptainDraft): string | null {
//   switch (step) {
//     case "location":
//       return d.cityId ? null : "Pick your city";
//     case "service":
//       return d.mode ? null : "Choose Vehicle, Rentals or Packers & Movers";
//     case "vehicle":
//       if (!d.vehicleClass) return "Choose Bike, Auto, Car or Truck";
//       if (d.vehicleClass === "TRUCK" && !d.vehicle.truckType) return "Choose the truck type";
//       if (!d.vehicle.registrationNumber.trim() || !d.vehicle.make.trim() || !d.vehicle.model.trim()) {
//         return "Fill in the vehicle number, make and model";
//       }
//       return null;
//     case "details":
//       if (d.mode === "RENTALS") {
//         if (!d.rentals.modes.length) return "Choose with-driver, self-drive or both";
//         if (!d.rentals.fleet.length) return "Add at least one fleet vehicle";
//         if (d.rentals.fleet.some((f) => !f.registrationNumber.trim())) {
//           return "Every fleet vehicle needs a number";
//         }
//         return null;
//       }
//       if (!d.packers.scope) return "Choose local, intercity or both";
//       if (d.packers.scope !== "LOCAL" && !GSTIN.test(d.packers.gstin.toUpperCase())) {
//         return "Enter a valid GSTIN (required for intercity)";
//       }
//       if (d.packers.crewSize < 1) return "Enter the crew size";
//       if (!d.packers.fleet.length) return "Add at least one truck";
//       if (
//         d.packers.fleet.some(
//           (t) =>
//             !t.registrationNumber.trim() ||
//             !(t.capacityKg > 0) ||
//             !t.rcUrl ||
//             !t.driverName.trim() ||
//             !t.dlUrl,
//         )
//       ) {
//         return "Each truck needs capacity, RC, and a driver with a commercial DL";
//       }
//       return null;
//     case "documents": {
//       const m = missingDocuments(d);
//       return m.length ? `Upload: ${m.map((x) => x.label).join(", ")}` : null;
//     }
//   }
// }












// import type { OnboardingMode, VehicleClass, Service } from "@/lib/service-vehicle-map";

// export type { OnboardingMode, VehicleClass };

// /** Same six captain services as SERVICE_LABEL. Do not use ServiceType from src/types/order.ts. */
// export type ServiceType = Service;

// export type TruckType = "3W" | "4W" | "CONTAINER";
// export type RentalMode = "WITH_DRIVER" | "SELF_DRIVE";
// export type PackersScope = "LOCAL" | "INTERCITY" | "BOTH";
// export type VerificationStatus = "DRAFT" | "SUBMITTED" | "PENDING" | "ACTIVE" | "REJECTED";
// export type DocKey = "dl" | "rc" | "aadhaar" | "pan" | "selfie" | "bankProof" | "businessProof" | "gstCertificate";

// export interface CreateAccountStepData {
//   password: string;
//   confirmPassword: string;
//   referralCode?: string;
// }

// export interface PersonalInfoStepData {
//   fullName: string;
//   mobile: string;
//   email?: string;
//   gender?: "MALE" | "FEMALE" | "OTHER" | "";
//   address?: string;
// }

// export interface RentalFleetItem {
//   vehicleClass: VehicleClass;
//   registrationNumber: string;
//   make: string;
//   model: string;
// }

// export interface PackersTruck {
//   registrationNumber: string;
//   capacityKg: number;
//   rcUrl: string;
//   driverName: string;
//   dlNumber: string;
//   dlUrl: string;
// }

// export interface CaptainDraft {
//   fullName: string;
//   email: string;
//   mobile: string;
//   cityId: string;
//   cityName: string;
//   districtId: string;
//   stateId: string;
//   isMetro: boolean;
//   mode: OnboardingMode | null;
//   vehicleClass: VehicleClass | null;
//   vehicle: {
//     registrationNumber: string;
//     make: string;
//     model: string;
//     year: string;
//     truckType: TruckType | "";
//   };
//   rentals: { modes: RentalMode[]; fleet: RentalFleetItem[] };
//   packers: {
//     scope: PackersScope | "";
//     gstin: string;
//     crewSize: number;
//     helperCount: number;
//     skills: string[];
//     fleet: PackersTruck[];
//   };
//   documents: Partial<Record<DocKey, string>>;
//   referralCode: string;
// }

// export const emptyDraft = (): CaptainDraft => ({
//   fullName: "",
//   email: "",
//   mobile: "",
//   cityId: "",
//   cityName: "",
//   districtId: "",
//   stateId: "",
//   isMetro: false,
//   mode: null,
//   vehicleClass: null,
//   vehicle: { registrationNumber: "", make: "", model: "", year: "", truckType: "" },
//   rentals: { modes: [], fleet: [] },
//   packers: { scope: "", gstin: "", crewSize: 0, helperCount: 0, skills: [], fleet: [] },
//   documents: {},
//   referralCode: "",
// });

// export interface StepProps {
//   draft: CaptainDraft;
//   onChange: (patch: Partial<CaptainDraft>) => void;
// }

// export type StepKey = "location" | "service" | "vehicle" | "details" | "documents";

// export function visibleSteps(d: CaptainDraft): StepKey[] {
//   const steps: StepKey[] = ["location", "service"];
//   if (d.mode === "VEHICLE") steps.push("vehicle");
//   if (d.mode === "RENTALS" || d.mode === "PACKERS_MOVERS") steps.push("details");
//   steps.push("documents");
//   return steps;
// }

// export interface DocRequirement {
//   id: string;
//   label: string;
//   keys: DocKey[];
//   anyOf: boolean;
// }

// const req = (
//   id: string,
//   label: string,
//   keys: DocKey[] = [id as DocKey],
//   anyOf = false,
// ): DocRequirement => ({ id, label, keys, anyOf });

// export function documentRequirements(d: CaptainDraft): DocRequirement[] {
//   const common = [req("selfie", "Selfie"), req("bankProof", "Bank passbook / UPI proof")];
//   if (d.mode === "VEHICLE") {
//     return [
//       req("dl", "Driving licence"),
//       req("rc", "Vehicle RC"),
//       req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true),
//       ...common,
//     ];
//   }
//   if (d.mode === "RENTALS") {
//     return [
//       req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true),
//       req("businessProof", "Business proof"),
//       ...common,
//     ];
//   }
//   if (d.mode === "PACKERS_MOVERS") {
//     const list = [
//       req("aadhaar", "Aadhaar"),
//       req("pan", "PAN"),
//       req("businessProof", "Business proof"),
//       ...common,
//     ];
//     if (d.packers.scope === "INTERCITY" || d.packers.scope === "BOTH") {
//       list.push(req("gstCertificate", "GST certificate"));
//     }
//     return list;
//   }
//   return common;
// }

// export function missingDocuments(d: CaptainDraft): DocRequirement[] {
//   return documentRequirements(d).filter((r) => {
//     const has = (k: DocKey) => !!d.documents[k];
//     return r.anyOf ? !r.keys.some(has) : !r.keys.every(has);
//   });
// }

// const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;

// export function validateStep(step: StepKey, d: CaptainDraft): string | null {
//   switch (step) {
//     case "location":
//       return d.cityId ? null : "Pick your city";
//     case "service":
//       return d.mode ? null : "Choose Vehicle, Rentals or Packers & Movers";
//     case "vehicle":
//       if (!d.vehicleClass) return "Choose Bike, Auto, Car or Truck";
//       if (d.vehicleClass === "TRUCK" && !d.vehicle.truckType) return "Choose the truck type";
//       if (!d.vehicle.registrationNumber.trim() || !d.vehicle.make.trim() || !d.vehicle.model.trim()) {
//         return "Fill in the vehicle number, make and model";
//       }
//       return null;
//     case "details":
//       if (d.mode === "RENTALS") {
//         if (!d.rentals.modes.length) return "Choose with-driver, self-drive or both";
//         if (!d.rentals.fleet.length) return "Add at least one fleet vehicle";
//         if (d.rentals.fleet.some((f) => !f.registrationNumber.trim())) {
//           return "Every fleet vehicle needs a number";
//         }
//         return null;
//       }
//       if (!d.packers.scope) return "Choose local, intercity or both";
//       if (d.packers.scope !== "LOCAL" && !GSTIN.test(d.packers.gstin.toUpperCase())) {
//         return "Enter a valid GSTIN (required for intercity)";
//       }
//       if (d.packers.crewSize < 1) return "Enter the crew size";
//       if (!d.packers.fleet.length) return "Add at least one truck";
//       if (
//         d.packers.fleet.some(
//           (t) =>
//             !t.registrationNumber.trim() ||
//             !(t.capacityKg > 0) ||
//             !t.rcUrl ||
//             !t.driverName.trim() ||
//             !t.dlUrl,
//         )
//       ) {
//         return "Each truck needs capacity, RC, and a driver with a commercial DL";
//       }
//       return null;
//     case "documents": {
//       const m = missingDocuments(d);
//       return m.length ? `Upload: ${m.map((x) => x.label).join(", ")}` : null;
//     }
//   }
// }









import type { OnboardingMode, VehicleClass, Service } from "@/lib/service-vehicle-map";
import { servicesForVehicle } from "@/lib/service-vehicle-map";
export type { OnboardingMode, VehicleClass };
export type ServiceType = Service;
export type TruckType = "3W" | "4W" | "CONTAINER";
export type RentalMode = "WITH_DRIVER" | "SELF_DRIVE";
export type PackersScope = "LOCAL" | "INTERCITY" | "BOTH";
export type DocKey = "dl" | "rc" | "aadhaar" | "pan" | "selfie" | "bankProof" | "businessProof" | "gstCertificate";

export interface RentalFleetItem {
  vehicleClass: VehicleClass;
  registrationNumber: string;
  make: string;
  model: string;
  pricePerDayRupees: number;
  imageUrl: string;
}
export interface PackersTruck {
  registrationNumber: string;
  capacityKg: number;
  truckType: TruckType | "";
  baseRupees: number;
  perKmRupees: number;
  rcUrl: string;
  driverName: string;
  dlNumber: string;
  dlUrl: string;
}
export interface CaptainDraft {
  fullName: string;
  email: string;
  mobile: string;
  gender: "FEMALE" | "MALE" | "OTHER" | "";
  cityId: string;
  cityName: string;
  districtId: string;
  stateId: string;
  isMetro: boolean;
  businessName: string;
  yardAddress: string;
  yardLat: number | null;
  yardLng: number | null;
  mode: OnboardingMode | null;
  vehicleClass: VehicleClass | null;
  selectedServices: Service[];
  vehicle: { registrationNumber: string; make: string; model: string; year: string; truckType: TruckType | "" };
  rentals: { modes: RentalMode[]; fleet: RentalFleetItem[] };
  packers: { scope: PackersScope | ""; gstin: string; crewSize: number; helperCount: number; skills: string[]; fleet: PackersTruck[] };
  documents: Partial<Record<DocKey, string>>;
  referralCode: string;
}
export const emptyDraft = (): CaptainDraft => ({
  fullName: "", email: "", mobile: "", gender: "",
  cityId: "", cityName: "", districtId: "", stateId: "", isMetro: false,
  businessName: "", yardAddress: "", yardLat: null, yardLng: null,
  mode: null, vehicleClass: null, selectedServices: [],
  vehicle: { registrationNumber: "", make: "", model: "", year: "", truckType: "" },
  rentals: { modes: [], fleet: [] },
  packers: { scope: "", gstin: "", crewSize: 0, helperCount: 0, skills: [], fleet: [] },
  documents: {}, referralCode: "",
});
export interface StepProps { draft: CaptainDraft; onChange: (patch: Partial<CaptainDraft>) => void }
export type StepKey = "personal" | "service" | "location" | "vehicle" | "details" | "documents";
export function visibleSteps(d: CaptainDraft): StepKey[] {
  const steps: StepKey[] = ["personal", "location"];
  if (d.mode === "VEHICLE") steps.push("vehicle");
  if (d.mode === "RENTALS" || d.mode === "LOGISTICS" || d.mode === "PACKERS_MOVERS") steps.push("details");
  steps.push("documents");
  return steps;
}
export interface DocRequirement { id: string; label: string; keys: DocKey[]; anyOf: boolean }
const req = (id: string, label: string, keys: DocKey[] = [id as DocKey], anyOf = false): DocRequirement => ({ id, label, keys, anyOf });
export function documentRequirements(d: CaptainDraft): DocRequirement[] {
  const common = [req("selfie", "Selfie"), req("bankProof", "Bank proof")];
  if (d.mode === "VEHICLE") return [req("dl", "Driving licence"), req("rc", "Vehicle RC"), req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true), ...common];
  const shop = [req("identity", "Aadhaar or PAN", ["aadhaar", "pan"], true), req("businessProof", "Business proof"), ...common];
  if ((d.mode === "PACKERS_MOVERS" && d.packers.scope !== "LOCAL") || d.mode === "LOGISTICS") shop.push(req("gstCertificate", "GST certificate"));
  return shop;
}
export function missingDocuments(d: CaptainDraft): DocRequirement[] {
  return documentRequirements(d).filter((r) => (r.anyOf ? !r.keys.some((k) => !!d.documents[k]) : !r.keys.every((k) => !!d.documents[k])));
}
const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;
export function validateStep(step: StepKey, d: CaptainDraft): string | null {
  switch (step) {
    case "personal":
      if (d.fullName.trim().length < 3) return "Enter your name";
      if (!d.gender) return "Choose a gender";
      return null;
    case "service":
      return d.mode ? null : "Choose how you will work";
    case "location":
      return d.cityId ? null : "Pick your city";
    case "vehicle": {
      if (!d.vehicleClass) return "Choose a vehicle";
      if (!d.vehicle.registrationNumber.trim() || !d.vehicle.make.trim() || !d.vehicle.model.trim()) return "Enter the number, make and model";
      const allowed = servicesForVehicle(d.vehicleClass);
      const picked = (d.selectedServices ?? []).filter((s) => allowed.includes(s));
      if (!picked.length) return "Choose at least one service";
      return null;
    }
    case "details": {
      if (!d.businessName.trim()) return "Enter the business name";
      if (d.yardLat == null || d.yardLng == null) return "Use the yard location button";
      if (d.mode === "RENTALS") {
        if (!d.rentals.modes.length) return "Choose with-driver, self-drive, or both";
        if (!d.rentals.fleet.length || d.rentals.fleet.some((f) => !f.registrationNumber.trim() || !(f.pricePerDayRupees > 0))) return "Each vehicle needs a number and a daily price";
        return null;
      }
      if (d.mode === "LOGISTICS") {
        if (!d.packers.fleet.length || d.packers.fleet.some((t) => !t.registrationNumber.trim() || !t.truckType || !(t.baseRupees > 0))) return "Each vehicle needs a number, a type and a base price";
        return null;
      }
      if (!d.packers.scope) return "Choose local, intercity, or both";
      if (d.packers.scope !== "LOCAL" && !GSTIN.test(d.packers.gstin.toUpperCase())) return "Enter a valid GSTIN";
      if (d.packers.crewSize < 1 || !d.packers.fleet.length) return "Enter the crew and at least one truck";
      return null;
    }
    case "documents": {
      const missing = missingDocuments(d);
      return missing.length ? `Upload: ${missing.map((x) => x.label).join(", ")}` : null;
    }
  }
}

export type VerificationStatus = "DRAFT" | "SUBMITTED" | "PENDING" | "ACTIVE" | "REJECTED";

export interface PersonalInfoStepData {
  fullName: string;
  mobile: string;
  email: string;
  gender: "MALE" | "FEMALE" | "OTHER" | "";
  address: string;
}

export interface CreateAccountStepData {
  password: string;
  confirmPassword: string;
  referralCode: string;
}