import {
  collection, deleteField, doc, getDoc, getDocs, limit, query, setDoc, where, writeBatch,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { servicesForMode, servicesForVehicle } from "@/lib/service-vehicle-map";
import type { CaptainDraft } from "@/types/captain-registration";

const GSTIN = /^\d{2}[A-Z]{5}\d{4}[A-Z][A-Z\d]Z[A-Z\d]$/;
const TRUCK_TYPES = ["3W", "4W", "CONTAINER"];

export type CaptainBank = { accountHolderName: string; accountNumber: string; ifsc: string; bankName: string };

export async function saveCaptainDraftDirect(uid: string, draft: CaptainDraft, currentStatus?: string | null) {
  if (currentStatus && !["DRAFT", "REJECTED"].includes(currentStatus)) {
    throw new Error("Application already submitted");
  }
  await setDoc(
    doc(db, "captains", uid),
    { draft, verificationStatus: currentStatus ?? "DRAFT", updatedAtMs: Date.now() },
    { merge: true },
  );
}

export async function submitCaptainApplication(
  uid: string,
  d: CaptainDraft,
  opts: { phone?: string; bank?: CaptainBank | null } = {},
): Promise<{ caseId: string; referralApplied: boolean }> {
  const mode = d.mode;
  if (!mode) throw new Error("Choose how you will work");

  const capRef = doc(db, "captains", uid);
  const existing = await getDoc(capRef);
  const prev = existing.data();
  if (prev?.verificationStatus && !["DRAFT", "REJECTED"].includes(prev.verificationStatus)) {
    throw new Error("Your application is already submitted");
  }

  const citySnap = await getDoc(doc(db, "geo_cities", d.cityId));
  const city = citySnap.data();
  if (!city || city.active === false) throw new Error("This city is not served yet");

  const allowed = d.vehicleClass ? servicesForVehicle(d.vehicleClass) : [];
  const services = mode === "VEHICLE"
    ? (d.selectedServices ?? []).filter((s) => allowed.includes(s))
    : servicesForMode(mode, d.vehicleClass);
  if (!services.length) throw new Error(mode === "VEHICLE" ? "Choose at least one service" : "Choose a vehicle");

  const docs = d.documents as Record<string, string | undefined>;
  const has = (k: string) => typeof docs[k] === "string" && docs[k]!.startsWith("https://");
  const missing: string[] = [];
  const need = (ok: boolean, label: string) => { if (!ok) missing.push(label); };
  need(has("selfie"), "selfie");
  need(has("bankProof"), "bank / UPI proof");

  const vehicles: Record<string, unknown>[] = [];
  if (mode === "VEHICLE") {
    need(has("dl"), "driving licence");
    need(has("rc"), "vehicle RC");
    need(has("aadhaar") || has("pan"), "Aadhaar or PAN");
    if (!d.vehicle.registrationNumber.trim()) throw new Error("Vehicle number is required");
    if (d.vehicleClass === "TRUCK" && !TRUCK_TYPES.includes(d.vehicle.truckType)) throw new Error("Choose the truck type");
    vehicles.push({
      ownerMode: "VEHICLE", vehicleClass: d.vehicleClass, truckType: d.vehicle.truckType || null,
      registrationNumber: d.vehicle.registrationNumber, make: d.vehicle.make, model: d.vehicle.model, year: d.vehicle.year,
    });
  } else if (mode === "RENTALS") {
    need(has("businessProof"), "business proof");
    need(has("aadhaar") || has("pan"), "Aadhaar or PAN");
    if (!d.rentals.modes.length) throw new Error("Choose with-driver, self-drive or both");
    if (!d.rentals.fleet.length) throw new Error("Add at least one fleet vehicle");
    for (const f of d.rentals.fleet) {
      if (!f.registrationNumber) throw new Error("Every fleet vehicle needs a class and a number");
      vehicles.push({
        ownerMode: "RENTALS", vehicleClass: f.vehicleClass, registrationNumber: f.registrationNumber,
        make: f.make, model: f.model,
        selfDrive: d.rentals.modes.includes("SELF_DRIVE"), withDriver: d.rentals.modes.includes("WITH_DRIVER"),
        pricePerDayPaise: Math.round(Number(f.pricePerDayRupees || 0) * 100), imageUrl: f.imageUrl || "",
      });
    }
  } else {
    need(has("businessProof"), "business proof");
    need(has("aadhaar") || has("pan"), "Aadhaar or PAN");
    if (mode === "PACKERS_MOVERS") {
      if (!["LOCAL", "INTERCITY", "BOTH"].includes(d.packers.scope)) throw new Error("Choose local, intercity or both");
      if (d.packers.scope !== "LOCAL") {
        if (!GSTIN.test(d.packers.gstin.toUpperCase())) throw new Error("A valid GSTIN is required for intercity");
        need(has("gstCertificate"), "GST certificate");
      }
    }
    if (!d.packers.fleet.length) throw new Error("Add at least one truck");
    for (const t of d.packers.fleet) {
      if (!t.registrationNumber || !(Number(t.capacityKg) > 0) || !t.rcUrl || !t.driverName || !t.dlUrl) {
        throw new Error("Every truck needs capacity, RC and a driver with a commercial DL");
      }
      vehicles.push({
        ownerMode: mode, vehicleClass: "TRUCK", registrationNumber: t.registrationNumber,
        capacityKg: Number(t.capacityKg), rcUrl: t.rcUrl, driverName: t.driverName,
        dlNumber: t.dlNumber ?? "", dlUrl: t.dlUrl,
        basePaise: Math.round(Number(t.baseRupees || 0) * 100), perKmPaise: Math.round(Number(t.perKmRupees || 0) * 100),
      });
    }
  }
  if (missing.length) throw new Error(`Missing: ${missing.join(", ")}`);

  let referredBy: string | null = null;
  const code = d.referralCode.trim().toUpperCase();
  if (code) {
    const byCode = await getDoc(doc(db, "referral_codes", code));
    if (byCode.exists() && byCode.data().ownerId !== uid) referredBy = String(byCode.data().ownerId);
    else {
      const q = await getDocs(query(collection(db, "captains"), where("referralCode", "==", code), limit(1)));
      if (!q.empty && q.docs[0].id !== uid) referredBy = q.docs[0].id;
    }
  }

  const now = Date.now();
  const caseId = `${uid}_${now}`;
  const suffix = uid.slice(0, 6).toUpperCase();
  const phone = d.mobile || opts.phone || "";
  const profile: Record<string, unknown> = {
    fullName: d.fullName, name: d.fullName, displayName: d.fullName,
    email: d.email, mobile: phone, phone,
    gender: d.gender ?? "",
    publicCode: prev?.publicCode || `CAP-${suffix}`,
    businessName: d.businessName ?? "", yardAddress: d.yardAddress ?? "",
    yardLat: d.yardLat ?? null, yardLng: d.yardLng ?? null,
    bank: opts.bank ?? prev?.bank ?? null,
    joiningFeeStatus: "PENDING",
    referralCode: prev?.referralCode || `CAP${suffix}`,
    onboardingMode: mode, vehicleClass: d.vehicleClass ?? null,
    vehicleType: d.vehicleClass ?? String(vehicles[0]?.vehicleClass ?? ""),
    homeCityId: d.cityId, homeDistrictId: city.districtId ?? null, homeStateId: city.stateId ?? null,
    cityId: d.cityId, districtId: city.districtId ?? null, stateId: city.stateId ?? null, isMetro: city.isMetro === true,
    enabledServices: services, approvedServices: [],
    verificationStatus: "SUBMITTED", onlineStatus: "OFFLINE",
    availabilityStatus: "BLOCKED", accountBlockStatus: "PENDING_VERIFICATION",
    rejection: deleteField(), draft: deleteField(),
    referredBy, referredByCode: referredBy ? code : null,
    submittedAtMs: now, kycIteration: Number(prev?.kycIteration ?? 0) + 1,
  };
  if (mode === "VEHICLE" && d.vehicleClass === "TRUCK") profile.truckType = d.vehicle.truckType;
  else profile.truckType = deleteField();
  if (mode === "RENTALS") profile.rental = { modes: d.rentals.modes, fleetClasses: [...new Set(vehicles.map((v) => v.vehicleClass))] };
  if (mode === "LOGISTICS") profile.logistics = { maxCapacityKg: Math.max(0, ...vehicles.map((v) => Number(v.capacityKg) || 0)) };
  if (mode === "PACKERS_MOVERS") {
    profile.packers = {
      scope: d.packers.scope, gstin: d.packers.gstin || null, crewSize: Number(d.packers.crewSize) || 0,
      helperCount: Number(d.packers.helperCount) || 0, skills: d.packers.skills ?? [],
      maxCapacityKg: Math.max(0, ...vehicles.map((v) => Number(v.capacityKg) || 0)),
    };
  }
  if (!existing.exists() || prev?.walletBalancePaise === undefined) {
    profile.walletBalancePaise = 0;
    profile.duePaise = 0;
  }
  if (opts.bank) {
    const last4 = opts.bank.accountNumber.slice(-4);
    profile.payoutAccountHolder = opts.bank.accountHolderName;
    profile.payoutAccountMasked = `${opts.bank.ifsc.slice(0, 4)} ••••${last4}`;
    profile.ifscCode = opts.bank.ifsc;
    profile.bankName = opts.bank.bankName;
  }

  const batch = writeBatch(db);
  batch.set(capRef, profile, { merge: true });
  if (opts.bank) {
    batch.set(doc(db, "payoutAccounts", uid), {
      captainId: uid, type: "BANK",
      holderName: opts.bank.accountHolderName,
      accountNumber: opts.bank.accountNumber,
      ifsc: opts.bank.ifsc,
      bankName: opts.bank.bankName,
      updatedAtMs: now,
    });
  }
  batch.set(doc(db, "captain_services", uid), { enabled: services, approved: [] }, { merge: true });
  vehicles.forEach((v, i) => batch.set(doc(db, "captain_vehicles", `${uid}_${i}`), {
    ...v, captainId: uid, cityId: d.cityId, reviewStatus: "SUBMITTED", availability: "AVAILABLE",
  }));
  Object.keys(docs).filter(has).forEach((key) =>
    batch.set(doc(db, "captain_documents", `${uid}_${key}`), {
      captainId: uid, key, url: docs[key], status: "SUBMITTED", caseId, uploadedAtMs: now,
    }));
  batch.set(doc(db, "captain_kyc_cases", caseId), { captainId: uid, mode, services, cityId: d.cityId, status: "SUBMITTED", createdAtMs: now });
  batch.set(doc(collection(db, "audit_logs")), { type: "KYC_SUBMITTED", captainId: uid, caseId, atMs: now });
  await batch.commit();
  return { caseId, referralApplied: !!referredBy };
}