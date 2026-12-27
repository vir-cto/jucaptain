// // // src/app/register/captain/page.tsx
// // "use client";

// // import { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import Link from "next/link";
// // import {
// //   createUserWithEmailAndPassword,
// //   signInWithEmailAndPassword,
// //   updateProfile,
// //   onAuthStateChanged,
// // } from "firebase/auth";
// // import { doc, getDoc } from "firebase/firestore";
// // import { auth, db } from "@/lib/firebase";
// // import { createCaptainRegistration } from "@/services/firebase/firestore";

// // import { LocationStep } from "@/components/registration/LocationStep";
// // import { PersonalInfoStep } from "@/components/registration/PersonalInfoStep";
// // import { ServiceSetupStep } from "@/components/registration/ServiceSetupStep";
// // import { ServiceDetailsStep } from "@/components/registration/ServiceDetailsStep";
// // import { VehicleDetailsStep } from "@/components/registration/VehicleDetailsStep";
// // import { CreateAccountStep } from "@/components/registration/CreateAccountStep";
// // import { DocumentsStep } from "@/components/registration/DocumentsStep";
// // import { RegistrationComplete } from "@/components/registration/RegistrationComplete";

// // import type { CaptainRegistrationDraft } from "@/types/captain-registration";

// // const STEPS = [
// //   { id: 1, label: "Location", short: "City" },
// //   { id: 2, label: "Personal Information", short: "Profile" },
// //   { id: 3, label: "Service Setup", short: "Services" },
// //   { id: 4, label: "Service Details", short: "Details" },
// //   { id: 5, label: "Vehicle Information", short: "Vehicle" },
// //   { id: 6, label: "Account Credentials", short: "Security" },
// //   { id: 7, label: "Documents & Photos", short: "Docs" },
// // ];

// // /** Auth login id: real email if provided, else {mobile}@juone.captain */
// // function resolveAuthEmail(personalInfo: {
// //   email?: string;
// //   mobile: string;
// // }): string {
// //   const real = personalInfo.email?.trim().toLowerCase();
// //   if (real) return real;

// //   const digits = personalInfo.mobile.replace(/\D/g, "");
// //   return `${digits}@juone.captain`;
// // }

// // interface ExistingCaptainInfo {
// //   uid: string;
// //   email: string;
// //   allowedServices: string[];
// //   name?: string;
// // }

// // export default function CaptainRegistrationPage() {
// //   const router = useRouter();
// //   const [draft, setDraft] = useState<CaptainRegistrationDraft>({
// //     location: { serviceCity: "", serviceDistrict: "" },
// //     personalInfo: { fullName: "", mobile: "" },
// //     serviceSetup: { selectedServices: [] },
// //     serviceDetails: {},
// //     vehicleDetails: {
// //       registrationNumber: "",
// //       vehicleModel: "",
// //       vehicleYear: "",
// //     },
// //     createAccount: { password: "", confirmPassword: "" },
// //     documents: {},
// //     currentStep: 1,
// //   });

// //   const [isComplete, setIsComplete] = useState(false);
// //   const [loading, setLoading] = useState(false);
// //   const [error, setError] = useState("");
// //   const [existingAccountFound, setExistingAccountFound] = useState(false);
// //   const [existingAccountPassword, setExistingAccountPassword] = useState("");
// //   const [verifyingExisting, setVerifyingExisting] = useState(false);
// //   const [duplicateServiceAlert, setDuplicateServiceAlert] = useState<string | null>(null);

// //   // Authenticated Captain profile for multi-service additions
// //   const [existingCaptain, setExistingCaptain] = useState<ExistingCaptainInfo | null>(null);

// //   // 1. Capture referral code and addService query param if present
// //   useEffect(() => {
// //     if (typeof window !== "undefined") {
// //       const params = new URLSearchParams(window.location.search);
// //       const ref = params.get("ref");
// //       const addService = params.get("addService");

// //       setDraft((prev) => {
// //         let updated = { ...prev };
// //         if (ref) {
// //           updated = {
// //             ...updated,
// //             createAccount: {
// //               ...updated.createAccount,
// //               referralCode: ref.toUpperCase().trim(),
// //             },
// //           };
// //         }
// //         if (addService) {
// //           const norm = addService.toUpperCase().trim();
// //           // Normalize legacy services to JURIDE
// //           const resolvedService =
// //             norm === "JUCART" || norm === "JUPARCEL" || norm === "JUFOOD"
// //               ? "JURIDE"
// //               : norm;
// //           updated = {
// //             ...updated,
// //             serviceSetup: { selectedServices: [resolvedService as any] },
// //             currentStep: 3,
// //           };
// //         }
// //         return updated;
// //       });
// //     }
// //   }, []);

// //   // 2. Detect if Captain is already logged in (e.g. adding another service)
// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (user) => {
// //       if (user) {
// //         try {
// //           const captainId = user.uid;
// //           const snap = await getDoc(doc(db, "captains", captainId));
// //           if (snap.exists()) {
// //             const data = snap.data();
// //             const allowed = data.allowedServices || data.selectedServices || [];
// //             setExistingCaptain({
// //               uid: user.uid,
// //               email: user.email || "",
// //               allowedServices: allowed,
// //               name: data.name || data.fullName,
// //             });

// //             // Pre-populate personal details
// //             setDraft((prev) => ({
// //               ...prev,
// //               personalInfo: {
// //                 fullName: prev.personalInfo.fullName || data.name || data.fullName || "",
// //                 mobile: prev.personalInfo.mobile || data.phone || data.mobile || "",
// //                 email: prev.personalInfo.email || (data.email?.endsWith("@juone.captain") ? "" : data.email) || "",
// //                 address: prev.personalInfo.address || data.address || "",
// //                 gender: prev.personalInfo.gender || data.gender || "",
// //               },
// //             }));
// //           }
// //         } catch (err) {
// //           console.warn("Could not load existing captain details:", err);
// //         }
// //       }
// //     });

// //     return () => unsub();
// //   }, []);

// //   const goNext = () => {
// //     if (draft.currentStep < 7) {
// //       setDraft((prev) => ({ ...prev, currentStep: prev.currentStep + 1 }));
// //       window.scrollTo({ top: 0, behavior: "smooth" });
// //     }
// //   };

// //   const goBack = () => {
// //     if (draft.currentStep > 1) {
// //       setDraft((prev) => ({ ...prev, currentStep: prev.currentStep - 1 }));
// //       window.scrollTo({ top: 0, behavior: "smooth" });
// //     }
// //   };

// //   const authEmailPreview = resolveAuthEmail(draft.personalInfo);

// //   // Step 6 → Step 7 : Create or verify Firebase Auth account
// //   const goToDocuments = async () => {
// //     setLoading(true);
// //     setError("");
// //     setExistingAccountFound(false);
// //     setDuplicateServiceAlert(null);

// //     try {
// //       // If user is already authenticated with Firebase, proceed directly
// //       if (auth.currentUser) {
// //         setDraft((p) => ({ ...p, currentStep: 7 }));
// //         window.scrollTo({ top: 0, behavior: "smooth" });
// //         return;
// //       }

// //       const email = resolveAuthEmail(draft.personalInfo);
// //       const password = draft.createAccount.password;

// //       if (!password || password.length < 6) {
// //         throw new Error("Password must be at least 6 characters.");
// //       }

// //       // Try creating new account
// //       const cred = await createUserWithEmailAndPassword(auth, email, password);
// //       await updateProfile(cred.user, {
// //         displayName: draft.personalInfo.fullName.trim(),
// //       });

// //       setDraft((p) => ({ ...p, currentStep: 7 }));
// //       window.scrollTo({ top: 0, behavior: "smooth" });
// //     } catch (err: unknown) {
// //       console.error(err);
// //       const code =
// //         err && typeof err === "object" && "code" in err
// //           ? String((err as { code: string }).code)
// //           : "";

// //       // Multi-service trigger: Existing account recognized
// //       if (code === "auth/email-already-in-use") {
// //         setExistingAccountFound(true);
// //         // Pre-fill password if already typed in CreateAccount step
// //         if (draft.createAccount.password) {
// //           setExistingAccountPassword(draft.createAccount.password);
// //         }
// //       } else if (code === "auth/weak-password") {
// //         setError("Password is too weak. Please use at least 6 characters.");
// //       } else {
// //         setError(
// //           err instanceof Error ? err.message : "Could not create account",
// //         );
// //       }
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   // Sign In & Continue to link additional service to existing account
// //   const handleSignInAndContinue = async () => {
// //     if (!existingAccountPassword) {
// //       setError("Please enter your account password to sign in.");
// //       return;
// //     }

// //     setVerifyingExisting(true);
// //     setError("");

// //     try {
// //       const email = resolveAuthEmail(draft.personalInfo);
// //       const cred = await signInWithEmailAndPassword(auth, email, existingAccountPassword);

// //       // Verify captain record & existing services
// //       const captainId = cred.user.uid;
// //       const snap = await getDoc(doc(db, "captains", captainId));

// //       let existingServices: string[] = [];
// //       if (snap.exists()) {
// //         const data = snap.data();
// //         existingServices = data.allowedServices || data.selectedServices || [];
// //         setExistingCaptain({
// //           uid: cred.user.uid,
// //           email: cred.user.email || email,
// //           allowedServices: existingServices,
// //           name: data.name || data.fullName,
// //         });
// //       }

// //       // Check if all requested services in draft are already active on this account
// //       const selected = draft.serviceSetup.selectedServices;
// //       const allAlreadyRegistered =
// //         selected.length > 0 && selected.every((s) => existingServices.includes(s));

// //       if (allAlreadyRegistered) {
// //         setDuplicateServiceAlert(
// //           `You already have an active registration for ${selected.join(
// //             ", "
// //           )}. You cannot apply for the same service again. Please return to Step 3 to select a new service, or visit your Dashboard.`
// //         );
// //         return;
// //       }

// //       // Success: Account verified and linked!
// //       setExistingAccountFound(false);
// //       setDraft((p) => ({ ...p, currentStep: 7 }));
// //       window.scrollTo({ top: 0, behavior: "smooth" });
// //     } catch (err: any) {
// //       console.error(err);
// //       if (
// //         err.code === "auth/wrong-password" ||
// //         err.code === "auth/invalid-credential"
// //       ) {
// //         setError("Incorrect password. Please enter the password for your existing JUOne Captain account.");
// //       } else {
// //         setError(err.message || "Failed to sign in. Please verify your credentials.");
// //       }
// //     } finally {
// //       setVerifyingExisting(false);
// //     }
// //   };

// //   const submitRegistration = async () => {
// //     setLoading(true);
// //     setError("");

// //     try {
// //       const uid = auth.currentUser?.uid;
// //       if (!uid) {
// //         throw new Error(
// //           "You must be signed in. Go back and create or verify your account.",
// //         );
// //       }

// //       const authEmail = resolveAuthEmail(draft.personalInfo);

// //       await createCaptainRegistration({
// //         uid,
// //         name: draft.personalInfo.fullName.trim(),
// //         phone: draft.personalInfo.mobile.trim(),
// //         email: authEmail,

// //         serviceCity: draft.location.serviceCity,
// //         serviceDistrict: draft.location.serviceDistrict,

// //         serviceType: draft.serviceSetup.selectedServices[0] || "JURIDE",
// //         selectedServices: draft.serviceSetup.selectedServices as any,

// //         gender: draft.personalInfo.gender,
// //         address: draft.personalInfo.address,

// //         vehicleType:
// //           draft.vehicleDetails.vehicleType ||
// //           draft.serviceDetails.juride?.vehicleType ||
// //           (draft.serviceDetails.jurentals as any)?.vehicleType ||
// //           "BIKE",
// //         rideCapabilities: (draft.serviceDetails.juride as any)?.rideCapabilities,
// //         rentalMode: draft.serviceDetails.jurentals?.rentalMode,
// //         rentalFuelPolicy: draft.serviceDetails.jurentals?.rentalFuelPolicy,
// //         packersCapabilities:
// //           draft.serviceDetails.jupackers?.packersCapabilities,
// //         providerType: draft.serviceDetails.julogistics?.providerType,
// //         movementScope: draft.serviceDetails.julogistics?.movementScope,
// //         logisticsShipmentRange:
// //           draft.serviceDetails.julogistics?.logisticsShipmentRange,
// //         businessName: draft.serviceDetails.julogistics?.businessName,
// //         pickupDistrict:
// //           draft.serviceDetails.jupackers?.pickupDistrict ||
// //           draft.serviceDetails.julogistics?.pickupDistrict,
// //         destinationDistrict:
// //           draft.serviceDetails.jupackers?.destinationDistrict ||
// //           draft.serviceDetails.julogistics?.destinationDistrict,

// //         vehicleNumber: draft.vehicleDetails.registrationNumber,
// //         vehicleModel: draft.vehicleDetails.vehicleModel,
// //         vehicleYear: draft.vehicleDetails.vehicleYear,
// //         vehicleColor: draft.vehicleDetails.vehicleColor,
// //         frontPhotoUrl: draft.vehicleDetails.frontPhotoUrl,
// //         rearPhotoUrl: draft.vehicleDetails.rearPhotoUrl,
// //         sidePhotoUrl: draft.vehicleDetails.sidePhotoUrl,
// //         insuranceDocUrl: draft.vehicleDetails.insuranceDocUrl,
// //         insurancePolicyNumber: draft.vehicleDetails.insurancePolicyNumber,
// //         insuranceProvider: draft.vehicleDetails.insuranceProvider,
// //         insuranceExpiryDate: draft.vehicleDetails.insuranceExpiryDate,
// //         referralCode: draft.createAccount.referralCode,
// //         drivingLicenseNumber:
// //           draft.documents.drivingLicenseNumber ||
// //           draft.vehicleDetails.drivingLicenseNumber ||
// //           "",
// //         panNumber: draft.documents.panNumber || "",

// //         documents: {
// //           aadhaarUrl: draft.documents.aadhaarUrl,
// //           drivingLicenseUrl: draft.documents.drivingLicenseUrl,
// //           panUrl: draft.documents.panUrl,
// //           rcBookUrl: draft.documents.rcBookUrl,
// //           captainPhotoUrl: draft.documents.captainPhotoUrl,
// //           insuranceDocUrl: draft.vehicleDetails.insuranceDocUrl,
// //         },
// //       });

// //       setIsComplete(true);
// //     } catch (err: unknown) {
// //       console.error(err);
// //       setError(err instanceof Error ? err.message : "Registration failed. Please check and retry.");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   if (isComplete) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-100 flex flex-col justify-center items-center py-8 px-4">
// //         <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl shadow-blue-950/5 border border-slate-100 p-6 sm:p-8">
// //           <RegistrationComplete />
// //         </div>
// //       </div>
// //     );
// //   }

// //   const currentStepInfo = STEPS[draft.currentStep - 1];
// //   const percentComplete = Math.round((draft.currentStep / 7) * 100);

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/25 to-slate-100 flex flex-col items-center justify-start py-8 px-4 sm:px-6">
// //       <div className="w-full max-w-lg">
// //         {/* Top Header Row with Login / Dashboard Link */}
// //         <div className="mb-4 flex items-center justify-between">
// //           <div className="flex items-center gap-2">
// //             <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
// //             <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
// //               Captain Partner Onboarding
// //             </span>
// //           </div>

// //           <Link
// //             href="/login"
// //             className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline flex items-center gap-1"
// //           >
// //             <span>Already registered? Log in</span>
// //             <span>→</span>
// //           </Link>
// //         </div>

// //         {/* Main Card */}
// //         <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-blue-950/5 sm:p-8">
// //           {/* Brand Header */}
// //           <div className="flex items-center gap-3.5 pb-5 border-b border-slate-100">
// //             <img
// //               src="/logo.png"
// //               alt="JUOne Captain"
// //               className="h-12 w-12 rounded-2xl object-cover shadow-sm ring-1 ring-slate-100 shrink-0"
// //             />
// //             <div className="min-w-0">
// //               <h1 className="text-lg font-black text-slate-900 tracking-tight leading-tight sm:text-xl">
// //                 Become a JUOne Captain Partner
// //               </h1>
// //               <p className="mt-0.5 text-xs font-medium text-slate-500 leading-normal">
// //                 {existingCaptain
// //                   ? `Authenticated as ${existingCaptain.name || existingCaptain.email} — Adding service to your account.`
// //                   : "Complete your registration and start your journey with JUOne."}
// //               </p>
// //             </div>
// //           </div>

// //           {/* Stepper Progress Bar & Badge */}
// //           <div className="mt-5 space-y-2.5">
// //             <div className="flex items-center justify-between text-xs">
// //               <span className="font-extrabold text-slate-900">
// //                 Step {draft.currentStep} of 7 —{" "}
// //                 <span className="text-blue-600">{currentStepInfo.label}</span>
// //               </span>
// //               <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-black text-blue-700 border border-blue-200">
// //                 {percentComplete}% Completed
// //               </span>
// //             </div>

// //             {/* Continuous Progress Bar */}
// //             <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
// //               <div
// //                 className="h-full bg-linear-to-r from-blue-600 to-indigo-600 transition-all duration-300 rounded-full"
// //                 style={{ width: `${percentComplete}%` }}
// //               />
// //             </div>

// //             {/* Stepper Node Indicators */}
// //             <div className="grid grid-cols-7 gap-1 pt-1">
// //               {STEPS.map((s) => {
// //                 const isPast = draft.currentStep > s.id;
// //                 const isCurrent = draft.currentStep === s.id;
// //                 return (
// //                   <div key={s.id} className="flex flex-col items-center">
// //                     <div
// //                       className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-black transition-all ${
// //                         isPast
// //                           ? "bg-emerald-500 text-white shadow-2xs"
// //                           : isCurrent
// //                           ? "bg-blue-600 text-white ring-4 ring-blue-500/20"
// //                           : "bg-slate-100 text-slate-400"
// //                       }`}
// //                     >
// //                       {isPast ? "✓" : s.id}
// //                     </div>
// //                     <span
// //                       className={`mt-1 text-[9px] font-bold truncate max-w-full hidden sm:block ${
// //                         isCurrent
// //                           ? "text-blue-600"
// //                           : isPast
// //                           ? "text-emerald-700"
// //                           : "text-slate-400"
// //                       }`}
// //                     >
// //                       {s.short}
// //                     </span>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           </div>

// //           {/* Existing Account Found Action Card (Multi-Service Linker) */}
// //           {existingAccountFound && (
// //             <div className="mt-5 rounded-3xl border-2 border-blue-600 bg-gradient-to-br from-blue-50 via-indigo-50/50 to-white p-5 shadow-md space-y-3.5 animate-in fade-in">
// //               <div className="flex items-center justify-between">
// //                 <span className="flex items-center gap-1.5 rounded-full bg-blue-100 px-3 py-1 text-[11px] font-black uppercase tracking-wider text-blue-800">
// //                   <span>✨</span>
// //                   <span>Existing Account Recognized</span>
// //                 </span>
// //                 <span className="text-[10px] font-bold text-slate-400">
// //                   One Account • Multiple Services
// //                 </span>
// //               </div>

// //               <div>
// //                 <h3 className="text-sm font-black text-slate-900">
// //                   Your JUOne Captain account already exists.
// //                 </h3>
// //                 <p className="mt-1 text-xs text-slate-600 leading-relaxed font-medium">
// //                   An account is registered for <strong className="text-blue-900 font-bold">{authEmailPreview}</strong>. Sign in below to link and add your new service application to this existing account.
// //                 </p>
// //               </div>

// //               {duplicateServiceAlert && (
// //                 <div className="rounded-2xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-900 leading-relaxed">
// //                   ⚠️ {duplicateServiceAlert}
// //                   <div className="mt-2 flex gap-2">
// //                     <button
// //                       type="button"
// //                       onClick={() => {
// //                         setDraft((p) => ({ ...p, currentStep: 3 }));
// //                         setDuplicateServiceAlert(null);
// //                         setExistingAccountFound(false);
// //                       }}
// //                       className="rounded-xl bg-amber-600 px-3 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-700"
// //                     >
// //                       Change Selected Services (Step 3) →
// //                     </button>
// //                     <button
// //                       type="button"
// //                       onClick={() => router.push("/")}
// //                       className="rounded-xl border border-amber-400 bg-white px-3 py-1.5 text-xs font-bold text-amber-800"
// //                     >
// //                       Go to Dashboard
// //                     </button>
// //                   </div>
// //                 </div>
// //               )}

// //               {!duplicateServiceAlert && (
// //                 <div className="space-y-2.5 pt-1">
// //                   <div>
// //                     <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-700 mb-1">
// //                       Enter Account Password
// //                     </label>
// //                     <input
// //                       type="password"
// //                       placeholder="Enter password to verify ownership"
// //                       value={existingAccountPassword}
// //                       onChange={(e) => setExistingAccountPassword(e.target.value)}
// //                       className="w-full rounded-2xl border border-slate-300 bg-white p-3 text-sm font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
// //                     />
// //                   </div>

// //                   <div className="flex gap-2 pt-1">
// //                     <button
// //                       type="button"
// //                       disabled={verifyingExisting || !existingAccountPassword}
// //                       onClick={handleSignInAndContinue}
// //                       className="flex-1 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 py-3 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] transition disabled:opacity-50 flex items-center justify-center gap-1.5"
// //                     >
// //                       {verifyingExisting ? (
// //                         <>
// //                           <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
// //                           <span>Verifying Ownership…</span>
// //                         </>
// //                       ) : (
// //                         <>
// //                           <span>Sign In & Continue</span>
// //                           <span>→</span>
// //                         </>
// //                       )}
// //                     </button>

// //                     <button
// //                       type="button"
// //                       onClick={() => router.push("/login")}
// //                       className="rounded-2xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
// //                     >
// //                       Back to Login
// //                     </button>
// //                   </div>
// //                 </div>
// //               )}
// //             </div>
// //           )}

// //           {/* Error Banner */}
// //           {error && !existingAccountFound && (
// //             <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50/80 p-3.5 text-xs font-semibold text-rose-800 leading-relaxed animate-in fade-in flex items-start gap-2.5">
// //               <span className="text-base shrink-0 mt-0.5">⚠️</span>
// //               <div>{error}</div>
// //             </div>
// //           )}

// //           {/* Active Step Content */}
// //           <div className="mt-6 border-t border-slate-100 pt-5">
// //             {draft.currentStep === 1 && (
// //               <LocationStep
// //                 value={draft.location}
// //                 onChange={(location) => setDraft((p) => ({ ...p, location }))}
// //                 onNext={goNext}
// //               />
// //             )}

// //             {draft.currentStep === 2 && (
// //               <PersonalInfoStep
// //                 value={draft.personalInfo}
// //                 onChange={(personalInfo) =>
// //                   setDraft((p) => ({ ...p, personalInfo }))
// //                 }
// //                 onNext={goNext}
// //                 onBack={goBack}
// //               />
// //             )}

// //             {draft.currentStep === 3 && (
// //               <ServiceSetupStep
// //                 value={draft.serviceSetup}
// //                 alreadyRegisteredServices={existingCaptain?.allowedServices || []}
// //                 onChange={(serviceSetup) =>
// //                   setDraft((p) => ({ ...p, serviceSetup }))
// //                 }
// //                 onNext={goNext}
// //                 onBack={goBack}
// //               />
// //             )}

// //             {draft.currentStep === 4 && (
// //               <ServiceDetailsStep
// //                 selectedServices={draft.serviceSetup.selectedServices}
// //                 value={draft.serviceDetails}
// //                 onChange={(serviceDetails) =>
// //                   setDraft((p) => ({ ...p, serviceDetails }))
// //                 }
// //                 onNext={goNext}
// //                 onBack={goBack}
// //               />
// //             )}

// //             {draft.currentStep === 5 && (
// //               <VehicleDetailsStep
// //                 value={draft.vehicleDetails}
// //                 onChange={(vehicleDetails) =>
// //                   setDraft((p) => ({ ...p, vehicleDetails }))
// //                 }
// //                 onNext={goNext}
// //                 onBack={goBack}
// //               />
// //             )}

// //             {draft.currentStep === 6 && (
// //               <div>
// //                 {auth.currentUser ? (
// //                   <div className="space-y-5">
// //                     <div>
// //                       <div className="flex items-center gap-2 mb-1.5">
// //                         <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 text-sm font-black">
// //                           ✓
// //                         </span>
// //                         <h2 className="text-xl font-black text-slate-900 tracking-tight">
// //                           Account Identity Verified
// //                         </h2>
// //                       </div>
// //                       <p className="text-xs font-medium text-slate-500 leading-relaxed">
// //                         You are signed in as <strong className="text-blue-900">{auth.currentUser.email || authEmailPreview}</strong>. Your new service application will be linked directly to this account.
// //                       </p>
// //                     </div>

// //                     <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-xs text-emerald-950 space-y-1">
// //                       <p className="font-extrabold flex items-center gap-1.5">
// //                         <span>🔒</span>
// //                         <span>Single Sign-On (SSO) Active</span>
// //                       </p>
// //                       <p className="text-[11px] text-emerald-800 leading-normal">
// //                         You do not need to create a new password. Your existing login credentials will work across all approved services.
// //                       </p>
// //                     </div>

// //                     <div className="flex gap-3">
// //                       <button
// //                         type="button"
// //                         onClick={goBack}
// //                         className="flex-1 rounded-2xl border border-slate-300 py-3.5 text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
// //                       >
// //                         ← Back
// //                       </button>
// //                       <button
// //                         type="button"
// //                         onClick={() => {
// //                           setDraft((p) => ({ ...p, currentStep: 7 }));
// //                           window.scrollTo({ top: 0, behavior: "smooth" });
// //                         }}
// //                         className="flex-2 rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 py-3.5 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 transition"
// //                       >
// //                         Continue to Vehicle Documents →
// //                       </button>
// //                     </div>
// //                   </div>
// //                 ) : (
// //                   <CreateAccountStep
// //                     value={draft.createAccount}
// //                     onChange={(createAccount) =>
// //                       setDraft((p) => ({ ...p, createAccount }))
// //                     }
// //                     onNext={goToDocuments}
// //                     onBack={goBack}
// //                     loginIdentifierHint={authEmailPreview}
// //                   />
// //                 )}
// //               </div>
// //             )}

// //             {draft.currentStep === 7 && (
// //               <DocumentsStep
// //                 value={draft.documents}
// //                 onChange={(documents) => setDraft((p) => ({ ...p, documents }))}
// //                 onNext={submitRegistration}
// //                 onBack={goBack}
// //               />
// //             )}
// //           </div>
// //         </div>

// //         {/* Footer Support Info */}
// //         <div className="mt-5 text-center text-xs text-slate-500 font-medium">
// //           Need help registering? Call JUOne Partner Desk or visit your District Onboarding Center.
// //         </div>
// //       </div>

// //       {/* Loading Modal Overlay */}
// //       {loading && (
// //         <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-xs animate-in fade-in">
// //           <div className="rounded-3xl bg-white px-8 py-6 text-center shadow-2xl border border-slate-100 max-w-xs w-full">
// //             <div className="mx-auto mb-3.5 h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
// //             <h3 className="text-sm font-black text-slate-900">
// //               {draft.currentStep === 6
// //                 ? "Connecting Partner Account…"
// //                 : "Submitting Service Registration…"}
// //             </h3>
// //             <p className="mt-1 text-xs text-slate-500 font-medium">
// //               Updating JUOne multi-service network
// //             </p>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }




















// // "use client";
// // import { Suspense, useEffect, useRef, useState } from "react";
// // import { useRouter, useSearchParams } from "next/navigation";
// // import { doc, getDoc } from "firebase/firestore";
// // import { httpsCallable } from "firebase/functions";
// // import { db, functions } from "@/lib/firebase";
// // import { useCaptainUid } from "@/hooks/useActiveTrip";
// // import { servicesForMode } from "@/lib/service-vehicle-map";
// // import { emptyDraft, validateStep, visibleSteps, type CaptainDraft, type StepKey } from "@/types/captain-registration";
// // import LocationStep from "@/components/registration/LocationStep";
// // import ServiceSetupStep from "@/components/registration/ServiceSetupStep";
// // import VehicleDetailsStep from "@/components/registration/VehicleDetailsStep";
// // import ServiceDetailsStep from "@/components/registration/ServiceDetailsStep";
// // import DocumentsStep from "@/components/registration/DocumentsStep";

// // function Wizard() {
// //   const router = useRouter();
// //   const params = useSearchParams();
// //   const uid = useCaptainUid();
// //   const [draft, setDraft] = useState<CaptainDraft>(emptyDraft());
// //   const [idx, setIdx] = useState(0);
// //   const [ready, setReady] = useState(false);
// //   const [busy, setBusy] = useState(false);
// //   const [error, setError] = useState<string | null>(null);
// //   const jumped = useRef(false);

// //   const steps = visibleSteps(draft);
// //   const step: StepKey = steps[Math.min(idx, steps.length - 1)];
// //   const highlightDoc = params.get("doc");

// //   useEffect(() => {
// //     if (!uid) return;
// //     getDoc(doc(db, "captains", uid)).then((s) => {
// //       const c = s.data();
// //       if (c && ["SUBMITTED", "PENDING", "ACTIVE"].includes(c.verificationStatus)) { router.replace("/verification"); return; }
// //       setDraft({ ...emptyDraft(), fullName: c?.fullName ?? "", email: c?.email ?? "", mobile: c?.mobile ?? "", ...(c?.draft ?? {}) });
// //       setReady(true);
// //     });
// //   }, [uid, router]);

// //   // A rejection sends the captain straight to the documents step (?step=documents&doc=dl).
// //   useEffect(() => {
// //     if (!ready || jumped.current) return;
// //     const want = params.get("step") as StepKey | null;
// //     if (want && steps.includes(want)) { setIdx(steps.indexOf(want)); jumped.current = true; }
// //   }, [ready, params, steps]);

// //   const change = (patch: Partial<CaptainDraft>) => setDraft((d) => ({ ...d, ...patch }));
// //   const saveDraft = (d: CaptainDraft) => httpsCallable(functions, "saveCaptainDraft")({ draft: d }); // stays DRAFT until submit

// //   const next = async () => {
// //     const err = validateStep(step, draft);
// //     if (err) return setError(err);
// //     setError(null); setBusy(true);
// //     try { await saveDraft(draft); setIdx((i) => Math.min(i + 1, steps.length - 1)); }
// //     catch (e) { setError(e instanceof Error ? e.message : "Could not save"); }
// //     finally { setBusy(false); }
// //   };

// //   const submit = async () => {
// //     for (const s of steps) { const err = validateStep(s, draft); if (err) { setIdx(steps.indexOf(s)); return setError(err); } }
// //     setError(null); setBusy(true);
// //     try {
// //       await httpsCallable(functions, "registerCaptain")({
// //         onboardingMode: draft.mode, vehicleClass: draft.vehicleClass, cityId: draft.cityId,
// //         fullName: draft.fullName, email: draft.email, mobile: draft.mobile,
// //         vehicle: draft.vehicle, rentals: draft.rentals, packers: draft.packers, documents: draft.documents,
// //         requestedServices: servicesForMode(draft.mode!, draft.vehicleClass), referralCode: draft.referralCode || undefined,
// //       });
// //       router.replace("/waiting-approval");
// //     } catch (e) { setError(e instanceof Error ? e.message : "Submit failed"); }
// //     finally { setBusy(false); }
// //   };

// //   if (!ready) return <p className="p-6 text-sm text-gray-500">Loading…</p>;
// //   const last = idx >= steps.length - 1;

// //   return (
// //     <main className="mx-auto max-w-md space-y-5 p-4">
// //       <div className="flex gap-1">{steps.map((s, i) => <div key={s} className={`h-1 flex-1 rounded ${i <= idx ? "bg-black" : "bg-gray-200"}`} />)}</div>
// //       {step === "location" && <LocationStep draft={draft} onChange={change} />}
// //       {step === "service" && <ServiceSetupStep draft={draft} onChange={change} />}
// //       {step === "vehicle" && <VehicleDetailsStep draft={draft} onChange={change} />}
// //       {step === "details" && <ServiceDetailsStep draft={draft} onChange={change} />}
// //       {step === "documents" && (
// //         <>
// //           <DocumentsStep draft={draft} onChange={change} highlightKey={highlightDoc} />
// //           <input className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" placeholder="Referral code (optional)" value={draft.referralCode} onChange={(e) => change({ referralCode: e.target.value.toUpperCase() })} />
// //         </>
// //       )}
// //       {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
// //       <div className="flex gap-2">
// //         {idx > 0 && <button type="button" className="flex-1 rounded-lg border border-gray-300 py-3 text-sm" onClick={() => setIdx(idx - 1)}>Back</button>}
// //         <button type="button" disabled={busy} className="flex-1 rounded-lg bg-black py-3 text-sm font-medium text-white disabled:opacity-50" onClick={last ? submit : next}>
// //           {busy ? "Please wait…" : last ? "Submit for verification" : "Continue"}
// //         </button>
// //       </div>
// //     </main>
// //   );
// // }

// // export default function RegisterCaptainPage() {
// //   return <Suspense fallback={<p className="p-6 text-sm text-gray-500">Loading…</p>}><Wizard /></Suspense>;
// // }





// // "use client";
// // import { Suspense, useEffect, useRef, useState } from "react";
// // import { useRouter, useSearchParams } from "next/navigation";
// // import { doc, getDoc } from "firebase/firestore";
// // import { httpsCallable } from "firebase/functions";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth, db, functions } from "@/lib/firebase";
// // import { useCaptainUid } from "@/hooks/useActiveTrip";
// // import { servicesForMode } from "@/lib/service-vehicle-map";
// // import { emptyDraft, validateStep, visibleSteps, type CaptainDraft, type StepKey } from "@/types/captain-registration";
// // import LocationStep from "@/components/registration/LocationStep";
// // import ServiceSetupStep from "@/components/registration/ServiceSetupStep";
// // import VehicleDetailsStep from "@/components/registration/VehicleDetailsStep";
// // import ServiceDetailsStep from "@/components/registration/ServiceDetailsStep";
// // import DocumentsStep from "@/components/registration/DocumentsStep";

// // function Wizard() {
// //   const router = useRouter();
// //   const params = useSearchParams();
// //   const uid = useCaptainUid();
// //   const [draft, setDraft] = useState<CaptainDraft>(emptyDraft());
// //   const [idx, setIdx] = useState(0);
// //   const [ready, setReady] = useState(false);
// //   const [busy, setBusy] = useState(false);
// //   const [error, setError] = useState<string | null>(null);
// //   const jumped = useRef(false);
// //   const steps = visibleSteps(draft);
// //   const step: StepKey = steps[Math.min(idx, steps.length - 1)];
// //   const highlightDoc = params.get("doc");
// //   useEffect(() => onAuthStateChanged(auth, (user) => {
// //     if (!user) router.replace("/login");
// //   }), [router]);
// //   useEffect(() => {
// //     if (!uid) return;
// //     getDoc(doc(db, "captains", uid)).then((s) => {
// //       const c = s.data();
// //       if (c && ["SUBMITTED", "PENDING", "ACTIVE"].includes(c.verificationStatus)) { router.replace("/verification"); return; }
// //       setDraft({ ...emptyDraft(), fullName: c?.fullName ?? "", email: c?.email ?? "", mobile: c?.mobile ?? "", gender: c?.gender ?? "", ...(c?.draft ?? {}) });
// //       setReady(true);
// //     });
// //   }, [uid, router]);
// //   useEffect(() => {
// //     if (!ready || jumped.current) return;
// //     const want = params.get("step") as StepKey | null;
// //     if (want && steps.includes(want)) { setIdx(steps.indexOf(want)); jumped.current = true; }
// //   }, [ready, params, steps]);
// //   const change = (patch: Partial<CaptainDraft>) => setDraft((d) => ({ ...d, ...patch }));
// //   const saveDraft = (d: CaptainDraft) => httpsCallable(functions, "saveCaptainDraft")({ draft: d });
// //   const next = async () => {
// //     const err = validateStep(step, draft);
// //     if (err) return setError(err);
// //     setError(null); setBusy(true);
// //     try { await saveDraft(draft); setIdx((i) => Math.min(i + 1, steps.length - 1)); }
// //     catch (e) { setError(e instanceof Error ? e.message : "Could not save"); }
// //     finally { setBusy(false); }
// //   };
// //   const submit = async () => {
// //     for (const s of steps) { const err = validateStep(s, draft); if (err) { setIdx(steps.indexOf(s)); return setError(err); } }
// //     setError(null); setBusy(true);
// //     try {
// //       await httpsCallable(functions, "registerCaptain")({
// //         onboardingMode: draft.mode, vehicleClass: draft.vehicleClass, cityId: draft.cityId,
// //         fullName: draft.fullName, email: draft.email, mobile: draft.mobile, gender: draft.gender,
// //         businessName: draft.businessName, yardAddress: draft.yardAddress, yardLat: draft.yardLat, yardLng: draft.yardLng,
// //         vehicle: draft.vehicle, rentals: draft.rentals, packers: draft.packers, documents: draft.documents,
// //         requestedServices: servicesForMode(draft.mode!, draft.vehicleClass), referralCode: draft.referralCode || undefined,
// //       });
// //       router.replace("/waiting-approval");
// //     } catch (e) { setError(e instanceof Error ? e.message : "Submit failed"); }
// //     finally { setBusy(false); }
// //   };
// //   if (!ready) return <p className="p-6 text-sm text-gray-500">Loading…</p>;
// //   const last = idx >= steps.length - 1;
// //   return (
// //     <main className="mx-auto max-w-md space-y-5 p-4">
// //       <div className="flex gap-1">{steps.map((s, i) => <div key={s} className={`h-1 flex-1 rounded ${i <= idx ? "bg-orange-500" : "bg-gray-200"}`} />)}</div>
// //       {step === "personal" && (
// //         <div className="space-y-3">
// //           <h2 className="text-lg font-semibold">About you</h2>
// //           <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Full name" value={draft.fullName} onChange={(e) => change({ fullName: e.target.value })} />
// //           <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Email" value={draft.email} onChange={(e) => change({ email: e.target.value })} />
// //           <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Mobile" value={draft.mobile} onChange={(e) => change({ mobile: e.target.value })} />
// //           <select className="w-full rounded-lg border px-3 py-2 text-sm" value={draft.gender} onChange={(e) => change({ gender: e.target.value as CaptainDraft["gender"] })}>
// //             <option value="">Gender</option>
// //             <option value="FEMALE">Female</option>
// //             <option value="MALE">Male</option>
// //             <option value="OTHER">Other</option>
// //           </select>
// //         </div>
// //       )}
// //       {step === "location" && <LocationStep draft={draft} onChange={change} />}
// //       {step === "service" && <ServiceSetupStep draft={draft} onChange={change} />}
// //       {step === "vehicle" && <VehicleDetailsStep draft={draft} onChange={change} />}
// //       {step === "details" && <ServiceDetailsStep draft={draft} onChange={change} />}
// //       {step === "documents" && (
// //         <>
// //           <DocumentsStep draft={draft} onChange={change} highlightKey={highlightDoc} />
// //           <input className="w-full rounded-lg border px-3 py-2 text-sm" placeholder="Referral code (optional)" value={draft.referralCode} onChange={(e) => change({ referralCode: e.target.value.toUpperCase() })} />
// //         </>
// //       )}
// //       {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
// //       <div className="flex gap-2">
// //         {idx > 0 && <button type="button" className="flex-1 rounded-lg border py-3 text-sm" onClick={() => setIdx(idx - 1)}>Back</button>}
// //         <button type="button" disabled={busy} className="flex-1 rounded-lg bg-orange-500 py-3 text-sm font-medium text-white disabled:opacity-50" onClick={last ? submit : next}>
// //           {busy ? "Please wait…" : last ? "Submit for verification" : "Continue"}
// //         </button>
// //       </div>
// //     </main>
// //   );
// // }
// // export default function RegisterCaptainPage() {
// //   return <Suspense fallback={<p className="p-6 text-sm text-gray-500">Loading…</p>}><Wizard /></Suspense>;
// // }













// "use client";

// import { Suspense, useEffect, useRef, useState } from "react";
// import { useRouter, useSearchParams } from "next/navigation";
// import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth, db } from "@/lib/firebase";
// import { useCaptainUid } from "@/hooks/useActiveTrip";
// import { submitCaptainApplication } from "@/lib/onboarding/submitCaptain";
// import {
//   emptyDraft,
//   validateStep,
//   visibleSteps,
//   type CaptainDraft,
//   type StepKey,
// } from "@/types/captain-registration";
// import LocationStep from "@/components/registration/LocationStep";
// import VehicleDetailsStep from "@/components/registration/VehicleDetailsStep";
// import DocumentsStep from "@/components/registration/DocumentsStep";

// const STEP_META: Record<
//   string,
//   { title: string; subtitle: string; icon: string }
// > = {
//   personal: {
//     title: "Personal Information",
//     subtitle: "Enter your personal and contact information.",
//     icon: "👤",
//   },
//   location: {
//     title: "Service Location",
//     subtitle: "Choose your preferred operating location.",
//     icon: "📍",
//   },
//   vehicle: {
//     title: "Vehicle Details",
//     subtitle: "Provide your registered vehicle information.",
//     icon: "🚗",
//   },
//   documents: {
//     title: "Documents",
//     subtitle: "Upload the required documents for verification.",
//     icon: "📄",
//   },
// };

// const inputClass =
//   "w-full rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 text-sm font-medium text-[#242424] outline-none transition placeholder:text-[#99918B] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100";

// function Wizard() {
//   const router = useRouter();
//   const params = useSearchParams();
//   const uid = useCaptainUid();

//   const [draft, setDraft] = useState<CaptainDraft>(emptyDraft());
//   const [idx, setIdx] = useState(0);
//   const [ready, setReady] = useState(false);
//   const [busy, setBusy] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   const jumped = useRef(false);
//   const steps = visibleSteps(draft);
//   const step: StepKey = steps[Math.min(idx, steps.length - 1)];
//   const highlightDoc = params.get("doc");

//   useEffect(
//     () =>
//       onAuthStateChanged(auth, (user) => {
//         if (!user) router.replace("/login");
//       }),
//     [router]
//   );

//   useEffect(() => {
//     if (!uid) return;

//     getDoc(doc(db, "captains", uid)).then((s) => {
//       const c = s.data();

//       if (
//         c &&
//         ["SUBMITTED", "PENDING", "ACTIVE"].includes(c.verificationStatus)
//       ) {
//         router.replace("/verification");
//         return;
//       }

//       setDraft({
//         ...emptyDraft(),
//         fullName: c?.fullName ?? "",
//         email: c?.email ?? "",
//         mobile: c?.mobile ?? "",
//         gender: c?.gender ?? "",
//         ...(c?.draft ?? {}),
//         mode: "VEHICLE",
//       });

//       setReady(true);
//     });
//   }, [uid, router]);

//   useEffect(() => {
//     if (!ready || jumped.current) return;

//     const want = params.get("step") as StepKey | null;

//     if (want && steps.includes(want)) {
//       setIdx(steps.indexOf(want));
//       jumped.current = true;
//     }
//   }, [ready, params, steps]);

//   const change = (patch: Partial<CaptainDraft>) =>
//     setDraft((d) => ({ ...d, ...patch }));

//   const saveDraft = (d: CaptainDraft) => {
//     if (!uid) throw new Error("Not signed in");

//     return setDoc(
//       doc(db, "captains", uid),
//       {
//         fullName: d.fullName,
//         email: d.email,
//         mobile: d.mobile,
//         gender: d.gender,
//         draft: d,
//         verificationStatus: "DRAFT",
//         updatedAt: serverTimestamp(),
//       },
//       { merge: true }
//     );
//   };

//   const next = async () => {
//     const err = validateStep(step, draft);

//     if (err) return setError(err);

//     setError(null);
//     setBusy(true);

//     try {
//       await saveDraft(draft);
//       setIdx((i) => Math.min(i + 1, steps.length - 1));
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Could not save");
//     } finally {
//       setBusy(false);
//     }
//   };

//   const submit = async () => {
//     for (const s of steps) {
//       const err = validateStep(s, draft);

//       if (err) {
//         setIdx(steps.indexOf(s));
//         return setError(err);
//       }
//     }

//     if (!uid) return setError("Not signed in");

//     setError(null);
//     setBusy(true);

//     try {
//       await submitCaptainApplication(uid, { ...draft, mode: "VEHICLE" });
//       router.replace("/waiting-approval");
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Submit failed");
//     } finally {
//       setBusy(false);
//     }
//   };

//   if (!ready) {
//     return (
//       <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07152F] px-4">
//         <div className="absolute -left-24 -top-24 h-[430px] w-[430px] rounded-full bg-[#F47B20]/30 blur-[105px]" />
//         <div className="relative z-10 rounded-3xl bg-white px-10 py-9 text-center shadow-2xl">
//           <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EDF1F5] border-t-[#F47B20]" />
//           <p className="mt-4 text-sm font-semibold text-[#788496]">
//             Loading registration...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   const last = idx >= steps.length - 1;
//   const meta = STEP_META[step] ?? STEP_META.personal;

//   return (
//     <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07152F] px-4 py-8 sm:px-6">
//       {/* Background glow */}
//       <div className="pointer-events-none absolute -left-28 -top-28 h-[420px] w-[420px] rounded-full bg-[#F47B20]/30 blur-[110px]" />
//       <div className="pointer-events-none absolute -right-28 top-12 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[110px]" />

//       {/* Orange curved background */}
//       <div
//         className="pointer-events-none absolute -bottom-28 left-[-10%] h-[190px] w-[120%] rounded-[50%] bg-gradient-to-r from-[#F47B20] via-[#FF963B] to-[#F47B20]"
//         style={{ transform: "rotate(-2deg)" }}
//       />

//       {/* Registration card */}
//       <section className="relative z-10 my-auto w-full max-w-[520px] rounded-[26px] border border-white/60 bg-white px-5 py-6 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:px-8 sm:py-7">
//         {/* Brand */}
//         <header className="mb-6 flex flex-col items-center text-center">
//           <img
//             src="/logo.png"
//             alt="JUOne Captain"
//             className="h-[58px] w-[58px] rounded-2xl object-contain"
//           />
//           <h1 className="mt-2 text-base font-extrabold tracking-tight text-[#101D32]">
//             JUOne Captain
//           </h1>
//           <p className="mt-1 text-xs font-medium text-[#818B9A]">
//             Captain Registration
//           </p>
//         </header>

//         {/* Progress */}
//         <div className="mb-6">
//           <div className="mb-3 flex items-center justify-between gap-3">
//             <span className="rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold tracking-[0.08em] text-[#D96510]">
//               REGISTRATION
//             </span>
//             <span className="text-[10px] font-bold tracking-wide text-[#929BA8]">
//               STEP {idx + 1} OF {steps.length}
//             </span>
//           </div>

//           <div className="flex gap-1.5">
//             {steps.map((s, i) => (
//               <div
//                 key={s}
//                 className={`h-[5px] flex-1 rounded-full transition-colors ${
//                   i <= idx
//                     ? "bg-gradient-to-r from-[#F47B20] to-[#FFAA61]"
//                     : "bg-[#EDF1F5]"
//                 }`}
//               />
//             ))}
//           </div>
//         </div>

//         {/* Step heading */}
//         <div className="mb-5 flex items-center gap-3">
//           <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
//             {meta.icon}
//           </div>
//           <div className="min-w-0">
//             <h2 className="text-lg font-black tracking-tight text-[#101D32] sm:text-xl">
//               {meta.title}
//             </h2>
//             <p className="mt-1 text-xs leading-5 text-[#788496]">
//               {meta.subtitle}
//             </p>
//           </div>
//         </div>

//         {/* Personal information */}
//         {step === "personal" && (
//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <input
//               className={`${inputClass} sm:col-span-2`}
//               placeholder="Full name"
//               value={draft.fullName}
//               onChange={(e) => change({ fullName: e.target.value })}
//             />

//             <input
//               className={inputClass}
//               placeholder="Email"
//               value={draft.email}
//               onChange={(e) => change({ email: e.target.value })}
//             />

//             <input
//               className={inputClass}
//               placeholder="Mobile"
//               value={draft.mobile}
//               onChange={(e) => change({ mobile: e.target.value })}
//             />

//             <select
//               className={`${inputClass} sm:col-span-2`}
//               value={draft.gender}
//               onChange={(e) =>
//                 change({
//                   gender: e.target.value as CaptainDraft["gender"],
//                 })
//               }
//             >
//               <option value="">Select gender</option>
//               <option value="FEMALE">Female</option>
//               <option value="MALE">Male</option>
//               <option value="OTHER">Other</option>
//             </select>

//             <textarea
//               className={`${inputClass} resize-none sm:col-span-2`}
//               rows={2}
//               placeholder="Referral code, if someone invited you"
//               value={draft.referralCode}
//               onChange={(e) =>
//                 change({ referralCode: e.target.value.toUpperCase() })
//               }
//             />
//           </div>
//         )}

//         {/* Location */}
//         {step === "location" && (
//           <LocationStep draft={draft} onChange={change} />
//         )}

//         {/* Vehicle */}
//         {step === "vehicle" && (
//           <VehicleDetailsStep draft={draft} onChange={change} />
//         )}

//         {/* Documents */}
//         {step === "documents" && (
//           <>
//             <DocumentsStep
//               draft={draft}
//               onChange={change}
//               highlightKey={highlightDoc}
//             />

//             <div className="mt-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
//               <label className="mb-2 block text-xs font-bold text-[#101D32]">
//                 Referral code (optional)
//               </label>
//               <input
//                 className={inputClass}
//                 placeholder="Enter referral code"
//                 value={draft.referralCode}
//                 onChange={(e) =>
//                   change({ referralCode: e.target.value.toUpperCase() })
//                 }
//               />
//             </div>
//           </>
//         )}

//         {/* Error */}
//         {error && (
//           <p
//             role="alert"
//             className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
//           >
//             {error}
//           </p>
//         )}

//         {/* Navigation */}
//         <div className="mt-6 flex gap-3">
//           {idx > 0 && (
//             <button
//               type="button"
//               className="flex-1 rounded-xl border border-[#F0E5DC] bg-white py-3 text-sm font-bold text-[#536174] transition hover:border-[#F47B20] hover:text-[#D96510] active:scale-[0.99]"
//               onClick={() => setIdx(idx - 1)}
//             >
//               ← Back
//             </button>
//           )}

//           <button
//             type="button"
//             disabled={busy}
//             className="flex-1 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#F99A5C] py-3 text-sm font-extrabold text-white shadow-[0_7px_18px_rgba(244,123,32,0.22)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
//             onClick={last ? submit : next}
//           >
//             {busy
//               ? "Please wait..."
//               : last
//                 ? "Submit for verification"
//                 : "Continue →"}
//           </button>
//         </div>

//         <p className="mt-5 text-center text-[9px] font-semibold tracking-[0.12em] text-[#A1AAB5]">
//           JUONE CAPTAIN · PARTNER REGISTRATION
//         </p>
//       </section>
//     </main>
//   );
// }

// export default function RegisterCaptainPage() {
//   return (
//     <Suspense
//       fallback={
//         <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07152F] px-4">
//           <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#F47B20]/30 blur-[100px]" />
//           <div className="relative z-10 rounded-3xl bg-white px-8 py-9 text-center shadow-xl">
//             <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EDF1F5] border-t-[#F47B20]" />
//             <p className="mt-4 text-sm text-[#788496]">
//               Loading registration...
//             </p>
//           </div>
//         </main>
//       }
//     >
//       <Wizard />
//     </Suspense>
//   );
// }



































"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { useCaptainUid } from "@/hooks/useActiveTrip";
import { submitCaptainApplication } from "@/lib/onboarding/submitCaptain";
import {
  emptyDraft,
  validateStep,
  visibleSteps,
  type CaptainDraft,
  type StepKey,
} from "@/types/captain-registration";
import LocationStep from "@/components/registration/LocationStep";
import VehicleDetailsStep from "@/components/registration/VehicleDetailsStep";
import DocumentsStep from "@/components/registration/DocumentsStep";
import { useLanguage } from "@/i18n/LanguageContext";

const inputClass =
  "w-full rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3 text-sm font-medium text-[#242424] outline-none transition placeholder:text-[#99918B] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100";

function Wizard() {
  const router = useRouter();
  const params = useSearchParams();
  const uid = useCaptainUid();
  const { t } = useLanguage();

  const [draft, setDraft] = useState<CaptainDraft>(emptyDraft());
  const [idx, setIdx] = useState(0);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const jumped = useRef(false);
  const steps = visibleSteps(draft);
  const step: StepKey = steps[Math.min(idx, steps.length - 1)];
  const highlightDoc = params.get("doc");

  const stepMeta: Record<
    string,
    { title: string; subtitle: string; icon: string }
  > = {
    personal: {
      title: t("registrationPersonalTitle"),
      subtitle: t("registrationPersonalSubtitle"),
      icon: "👤",
    },
    location: {
      title: t("registrationLocationTitle"),
      subtitle: t("registrationLocationSubtitle"),
      icon: "📍",
    },
    vehicle: {
      title: t("registrationVehicleTitle"),
      subtitle: t("registrationVehicleSubtitle"),
      icon: "🚗",
    },
    documents: {
      title: t("registrationDocumentsTitle"),
      subtitle: t("registrationDocumentsSubtitle"),
      icon: "📄",
    },
  };

  useEffect(
    () =>
      onAuthStateChanged(auth, (user) => {
        if (!user) router.replace("/login");
      }),
    [router]
  );

  useEffect(() => {
    if (!uid) return;

    let active = true;

    getDoc(doc(db, "captains", uid))
      .then((s) => {
        if (!active) return;

        const c = s.data();

        if (
          c &&
          ["SUBMITTED", "PENDING", "ACTIVE"].includes(c.verificationStatus)
        ) {
          router.replace("/verification");
          return;
        }

        setDraft({
          ...emptyDraft(),
          fullName: c?.fullName ?? "",
          email: c?.email ?? "",
          mobile: c?.mobile ?? "",
          gender: c?.gender ?? "",
          ...(c?.draft ?? {}),
          mode: "VEHICLE",
        });

        setReady(true);
      })
      .catch((loadError) => {
        console.error("Registration draft loading failed:", loadError);
        if (!active) return;
        setError(t("registrationLoadError"));
        setReady(true);
      });

    return () => {
      active = false;
    };
  }, [uid, router, t]);

  useEffect(() => {
    if (!ready || jumped.current) return;

    const want = params.get("step") as StepKey | null;

    if (want && steps.includes(want)) {
      setIdx(steps.indexOf(want));
      jumped.current = true;
    }
  }, [ready, params, steps]);

  const change = (patch: Partial<CaptainDraft>) =>
    setDraft((d) => ({ ...d, ...patch }));

  const saveDraft = (d: CaptainDraft) => {
    if (!uid) throw new Error(t("registrationNotSignedIn"));

    return setDoc(
      doc(db, "captains", uid),
      {
        fullName: d.fullName,
        email: d.email,
        mobile: d.mobile,
        gender: d.gender,
        draft: d,
        verificationStatus: "DRAFT",
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  };

  const next = async () => {
    const err = validateStep(step, draft);

    if (err) return setError(err);

    setError(null);
    setBusy(true);

    try {
      await saveDraft(draft);
      setIdx((i) => Math.min(i + 1, steps.length - 1));
    } catch (e) {
      setError(
        e instanceof Error ? e.message : t("registrationSaveError")
      );
    } finally {
      setBusy(false);
    }
  };

  const submit = async () => {
    for (const s of steps) {
      const err = validateStep(s, draft);

      if (err) {
        setIdx(steps.indexOf(s));
        return setError(err);
      }
    }

    if (!uid) return setError(t("registrationNotSignedIn"));

    setError(null);
    setBusy(true);

    try {
      await submitCaptainApplication(uid, { ...draft, mode: "VEHICLE" });
      router.replace("/waiting-approval");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : t("registrationSubmitError")
      );
    } finally {
      setBusy(false);
    }
  };

  if (!ready) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07152F] px-4">
        <div className="absolute -left-24 -top-24 h-[430px] w-[430px] rounded-full bg-[#F47B20]/30 blur-[105px]" />
        <div className="relative z-10 rounded-3xl bg-white px-10 py-9 text-center shadow-2xl">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EDF1F5] border-t-[#F47B20]" />
          <p className="mt-4 text-sm font-semibold text-[#788496]">
            {t("registrationLoading")}
          </p>
        </div>
      </main>
    );
  }

  const last = idx >= steps.length - 1;
  const meta = stepMeta[step] ?? stepMeta.personal;

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#07152F] px-4 py-8 sm:px-6">
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-28 -top-28 h-[420px] w-[420px] rounded-full bg-[#F47B20]/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-28 top-12 h-[360px] w-[360px] rounded-full bg-blue-500/10 blur-[110px]" />

      {/* Orange curved background */}
      <div
        className="pointer-events-none absolute -bottom-28 left-[-10%] h-[190px] w-[120%] rounded-[50%] bg-gradient-to-r from-[#F47B20] via-[#FF963B] to-[#F47B20]"
        style={{ transform: "rotate(-2deg)" }}
      />

      {/* Registration card */}
      <section className="relative z-10 my-auto w-full max-w-[520px] rounded-[26px] border border-white/60 bg-white px-5 py-6 shadow-[0_25px_80px_rgba(0,0,0,0.28)] sm:px-8 sm:py-7">
        {/* Brand */}
        <header className="mb-6 flex flex-col items-center text-center">
          <img
            src="/logo.png"
            alt={t("registrationLogoAlt")}
            className="h-[58px] w-[58px] rounded-2xl object-contain"
          />
          <h1 className="mt-2 text-base font-extrabold tracking-tight text-[#101D32]">
            JUOne Captain
          </h1>
          <p className="mt-1 text-xs font-medium text-[#818B9A]">
            {t("registrationPageTitle")}
          </p>
        </header>

        {/* Progress */}
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <span className="rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold tracking-[0.08em] text-[#D96510]">
              {t("registrationLabel")}
            </span>
            <span className="text-[10px] font-bold tracking-wide text-[#929BA8]">
              {t("registrationStep")} {idx + 1} {t("registrationOf")}{" "}
              {steps.length}
            </span>
          </div>

          <div className="flex gap-1.5">
            {steps.map((s, i) => (
              <div
                key={s}
                className={`h-[5px] flex-1 rounded-full transition-colors ${
                  i <= idx
                    ? "bg-gradient-to-r from-[#F47B20] to-[#FFAA61]"
                    : "bg-[#EDF1F5]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step heading */}
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
            {meta.icon}
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-black tracking-tight text-[#101D32] sm:text-xl">
              {meta.title}
            </h2>
            <p className="mt-1 text-xs leading-5 text-[#788496]">
              {meta.subtitle}
            </p>
          </div>
        </div>

        {/* Personal information */}
        {step === "personal" && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              className={`${inputClass} sm:col-span-2`}
              placeholder={t("registrationFullName")}
              value={draft.fullName}
              onChange={(e) => change({ fullName: e.target.value })}
            />

            <input
              className={inputClass}
              placeholder={t("registrationEmail")}
              value={draft.email}
              onChange={(e) => change({ email: e.target.value })}
            />

            <input
              className={inputClass}
              placeholder={t("registrationMobile")}
              value={draft.mobile}
              onChange={(e) => change({ mobile: e.target.value })}
            />

            <select
              className={`${inputClass} sm:col-span-2`}
              value={draft.gender}
              onChange={(e) =>
                change({
                  gender: e.target.value as CaptainDraft["gender"],
                })
              }
            >
              <option value="">{t("registrationSelectGender")}</option>
              <option value="FEMALE">{t("registrationFemale")}</option>
              <option value="MALE">{t("registrationMale")}</option>
              <option value="OTHER">{t("registrationOther")}</option>
            </select>

            <textarea
              className={`${inputClass} resize-none sm:col-span-2`}
              rows={2}
              placeholder={t("registrationReferralDescription")}
              value={draft.referralCode}
              onChange={(e) =>
                change({ referralCode: e.target.value.toUpperCase() })
              }
            />
          </div>
        )}

        {/* Location */}
        {step === "location" && (
          <LocationStep draft={draft} onChange={change} />
        )}

        {/* Vehicle */}
        {step === "vehicle" && (
          <VehicleDetailsStep draft={draft} onChange={change} />
        )}

        {/* Documents */}
        {step === "documents" && (
          <>
            <DocumentsStep
              draft={draft}
              onChange={change}
              highlightKey={highlightDoc}
            />

            <div className="mt-4 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3.5">
              <label className="mb-2 block text-xs font-bold text-[#101D32]">
                {t("registrationReferralOptional")}
              </label>
              <input
                className={inputClass}
                placeholder={t("registrationEnterReferral")}
                value={draft.referralCode}
                onChange={(e) =>
                  change({ referralCode: e.target.value.toUpperCase() })
                }
              />
            </div>
          </>
        )}

        {/* Error */}
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
          >
            {error}
          </p>
        )}

        {/* Navigation */}
        <div className="mt-6 flex gap-3">
          {idx > 0 && (
            <button
              type="button"
              className="flex-1 rounded-xl border border-[#F0E5DC] bg-white py-3 text-sm font-bold text-[#536174] transition hover:border-[#F47B20] hover:text-[#D96510] active:scale-[0.99]"
              onClick={() => setIdx(idx - 1)}
            >
              ← {t("registrationBack")}
            </button>
          )}

          <button
            type="button"
            disabled={busy}
            className="flex-1 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#F99A5C] py-3 text-sm font-extrabold text-white shadow-[0_7px_18px_rgba(244,123,32,0.22)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            onClick={last ? submit : next}
          >
            {busy
              ? t("registrationPleaseWait")
              : last
                ? t("registrationSubmit")
                : `${t("registrationContinue")} →`}
          </button>
        </div>

        <p className="mt-5 text-center text-[9px] font-semibold tracking-[0.12em] text-[#A1AAB5]">
          {t("registrationFooter")}
        </p>
      </section>
    </main>
  );
}

export default function RegisterCaptainPage() {
  const { t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07152F] px-4">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-[#F47B20]/30 blur-[100px]" />
          <div className="relative z-10 rounded-3xl bg-white px-8 py-9 text-center shadow-xl">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EDF1F5] border-t-[#F47B20]" />
            <p className="mt-4 text-sm text-[#788496]">
              {t("registrationLoading")}
            </p>
          </div>
        </main>
      }
    >
      <Wizard />
    </Suspense>
  );
}
