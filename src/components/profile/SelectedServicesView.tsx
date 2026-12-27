
// // "use client";

// // import React, { useState, useEffect } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   doc,
// //   onSnapshot,
// //   updateDoc,
// //   serverTimestamp,
// // } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";
// // import type { CaptainService } from "@/components/common/BottomNav";

// // interface Props {
// //   service: CaptainService;
// // }

// // export interface ServiceMeta {
// //   key: string;
// //   name: string;
// //   icon: string;
// //   badge: string;
// //   description: string;
// //   eligibleVehicles: string[];
// //   specialRule?: string;
// // }

// // export const SERVICE_CATALOG: ServiceMeta[] = [
// //   {
// //     key: "JURIDE",
// //     name: "JuRide Passenger Mobility",
// //     icon: "🚗",
// //     badge: "Mobility",
// //     description:
// //       "Daily city point-to-point passenger rides, autos, and cabs.",
// //     eligibleVehicles: ["BIKE", "AUTO", "CAR", "LUXURY_CAR"],
// //   },
// //   {
// //     key: "JUCART",
// //     name: "JuCart Delivery (Food, Grocery, Pharmacy)",
// //     icon: "🛍️",
// //     badge: "Commerce Deliveries",
// //     description:
// //       "Instant merchant order deliveries from restaurants, supermarkets, and certified pharmacies.",
// //     eligibleVehicles: ["BIKE"],
// //     specialRule:
// //       "Unified Bike Dispatch: Approved 2-wheeler captains can receive Food, Grocery, and Pharmacy orders alongside Ride requests when toggled ON.",
// //   },
// //   {
// //     key: "JUPARCEL",
// //     name: "JuParcel Rapid Courier (<10 kg)",
// //     icon: "📦",
// //     badge: "Express Courier",
// //     description:
// //       "Same-day documents, small boxes, and parcels weighing under 10 kg.",
// //     eligibleVehicles: ["BIKE", "AUTO"],
// //   },
// // ];

// // export function SelectedServicesView({ service }: Props) {
// //   const router = useRouter();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [captainData, setCaptainData] = useState<any>(null);
// //   const [loading, setLoading] = useState(true);
// //   const [isEditing, setIsEditing] = useState(false);
// //   const [saving, setSaving] = useState(false);
// //   const [saveSuccess, setSaveSuccess] = useState(false);
// //   const [errorMessage, setErrorMessage] = useState("");

// //   const [activePreferences, setActivePreferences] = useState<
// //     Record<string, boolean>
// //   >({
// //     JURIDE: true,
// //     JUCART: true,
// //     JUPARCEL: false,
// //   });

// //   useEffect(() => {
// //     return subscribeCaptainId((id) => setCaptainId(id));
// //   }, []);

// //   useEffect(() => {
// //     if (!captainId) return;

// //     return onSnapshot(doc(db, "captains", captainId), (snap) => {
// //       if (snap.exists()) {
// //         const d = snap.data();

// //         setCaptainData(d);

// //         if (d.activeServicePreferences) {
// //           setActivePreferences((prev) => ({
// //             ...prev,
// //             ...d.activeServicePreferences,
// //           }));
// //         } else {
// //           const allowed: string[] =
// //             d.allowedServices || d.selectedServices || ["JURIDE"];

// //           const defaults: Record<string, boolean> = {};

// //           SERVICE_CATALOG.forEach((item) => {
// //             defaults[item.key] = allowed.includes(item.key);
// //           });

// //           setActivePreferences(defaults);
// //         }
// //       }

// //       setLoading(false);
// //     });
// //   }, [captainId]);

// //   const approvedServices: string[] =
// //     captainData?.allowedServices ||
// //     captainData?.selectedServices ||
// //     ["JURIDE"];

// //   const vehicleType: string = (
// //     captainData?.vehicleType || "BIKE"
// //   ).toUpperCase();

// //   const handleToggle = (
// //     serviceKey: string,
// //     isApproved: boolean
// //   ) => {
// //     if (!isApproved) {
// //       setErrorMessage(
// //         "This service is not approved for your account. Contact your District Admin."
// //       );

// //       setTimeout(() => setErrorMessage(""), 3500);
// //       return;
// //     }

// //     setActivePreferences((prev) => ({
// //       ...prev,
// //       [serviceKey]: !prev[serviceKey],
// //     }));
// //   };

// //   const handleSavePreferences = async () => {
// //     if (!captainId) return;

// //     setSaving(true);
// //     setErrorMessage("");

// //     try {
// //       await updateDoc(doc(db, "captains", captainId), {
// //         activeServicePreferences: activePreferences,
// //         servicePreferencesUpdatedAt: serverTimestamp(),
// //       });

// //       if (typeof window !== "undefined") {
// //         localStorage.setItem(
// //           "ju_active_service_preferences",
// //           JSON.stringify(activePreferences)
// //         );
// //       }

// //       setIsEditing(false);
// //       setSaveSuccess(true);

// //       setTimeout(() => setSaveSuccess(false), 3000);
// //     } catch (err: any) {
// //       console.error(err);
// //       setErrorMessage(
// //         "Failed to save service preferences. Please retry."
// //       );
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const handleCancel = () => {
// //     if (captainData?.activeServicePreferences) {
// //       setActivePreferences({
// //         JURIDE: true,
// //         JUCART: true,
// //         JUPARCEL: false,
// //         ...captainData.activeServicePreferences,
// //       });
// //     } else {
// //       const allowed: string[] =
// //         captainData?.allowedServices ||
// //         captainData?.selectedServices ||
// //         ["JURIDE"];

// //       const defaults: Record<string, boolean> = {};

// //       SERVICE_CATALOG.forEach((item) => {
// //         defaults[item.key] = allowed.includes(item.key);
// //       });

// //       setActivePreferences(defaults);
// //     }

// //     setIsEditing(false);
// //     setErrorMessage("");
// //   };

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="profile"
// //       title="Services & Preferences"
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}/profile`)}
// //     >
// //       <div className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip px-3 pb-16 pt-4 sm:space-y-6 sm:px-5 sm:pt-6 lg:px-8">

// //         {/* PAGE HEADER */}
// //         <section className="relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-5 text-white shadow-[0_10px_28px_rgba(20,43,73,0.12)] sm:p-7 lg:p-8">
// //           <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-20 right-32 h-44 w-44 rounded-full bg-white/[0.05] blur-2xl" />

// //           <div className="relative">
// //             <div className="flex flex-wrap items-start justify-between gap-4">
// //               <div className="flex min-w-0 items-center gap-3">
// //                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl shadow-inner sm:h-14 sm:w-14">
// //                   ⚙️
// //                 </div>

// //                 <div className="min-w-0">
// //                   <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#FFB477]">
// //                     JUONE CAPTAIN
// //                   </p>

// //                   <h2 className="mt-1 text-xl font-black tracking-tight text-white sm:text-2xl">
// //                     Active Service Preferences
// //                   </h2>
// //                 </div>
// //               </div>

// //               <span className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold text-white/90 sm:text-xs">
// //                 Vehicle: {vehicleType}
// //               </span>
// //             </div>

// //             <p className="mt-4 max-w-3xl text-sm leading-6 text-white/75">
// //               Independently pause or activate notifications for your
// //               ERP-approved services without changing your account
// //               authorization.
// //             </p>

// //             <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-4 sm:flex-row sm:items-center sm:justify-between">
// //               <div>
// //                 <p className="text-xs font-semibold text-white/80">
// //                   {isEditing
// //                     ? "Editing active channels"
// //                     : "Live channel filtering active"}
// //                 </p>
// //                 <p className="mt-1 text-[10px] text-white/50">
// //                   Manage your available service notifications
// //                 </p>
// //               </div>

// //               {!isEditing ? (
// //                 <button
// //                   type="button"
// //                   onClick={() => setIsEditing(true)}
// //                   className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#D96510] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-white/60"
// //                 >
// //                   ✏️ Edit Preferences
// //                 </button>
// //               ) : (
// //                 <div className="flex flex-col gap-2 sm:flex-row">
// //                   <button
// //                     type="button"
// //                     onClick={handleCancel}
// //                     className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
// //                   >
// //                     Cancel
// //                   </button>

// //                   <button
// //                     type="button"
// //                     onClick={handleSavePreferences}
// //                     disabled={saving}
// //                     className="rounded-xl bg-[#F47B20] px-5 py-3 text-sm font-extrabold text-white shadow-md transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
// //                   >
// //                     {saving ? "Saving..." : "✓ Save Changes"}
// //                   </button>
// //                 </div>
// //               )}
// //             </div>
// //           </div>
// //         </section>

// //         {/* LOADING */}
// //         {loading && (
// //           <div className="rounded-2xl border border-[#E9E2DC] bg-white p-10 text-center shadow-sm">
// //             <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE5D5] border-t-[#F47B20]" />
// //             <p className="text-sm font-semibold text-[#77716B]">
// //               Loading your service preferences...
// //             </p>
// //           </div>
// //         )}

// //         {/* SUCCESS */}
// //         {saveSuccess && (
// //           <div className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-800">
// //             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg">
// //               ✓
// //             </span>
// //             <span>
// //               Preferences updated! Order notifications will only be received
// //               for active channels.
// //             </span>
// //           </div>
// //         )}

// //         {/* ERROR */}
// //         {errorMessage && (
// //           <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
// //             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100">
// //               ⚠️
// //             </span>
// //             <span>{errorMessage}</span>
// //           </div>
// //         )}

// //         {!loading && (
// //           <>
// //             {/* SERVICES HEADING */}
// //             <section>
// //               <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
// //                 <div>
// //                   <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D96510]">
// //                     SERVICE MANAGEMENT
// //                   </p>

// //                   <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl">
// //                     Platform Service Allocations
// //                   </h3>

// //                   <p className="mt-1 text-sm leading-relaxed text-[#85817C]">
// //                     Manage the order channels you want to receive.
// //                   </p>
// //                 </div>

// //                 <span className="rounded-full border border-[#F0D7C4] bg-[#FFF3E8] px-4 py-2 text-xs font-extrabold text-[#D96510]">
// //                   {approvedServices.length} Approved by ERP
// //                 </span>
// //               </div>

// //               {/* SERVICE CARDS */}
// //               <div className="grid w-full grid-cols-1 gap-4 xl:grid-cols-2">
// //                 {SERVICE_CATALOG.map((item) => {
// //                   const isApproved =
// //                     approvedServices.includes(item.key) ||
// //                     (vehicleType === "BIKE" &&
// //                       (item.key === "JUCART" ||
// //                         item.key === "JUPARCEL"));

// //                   const isEnabled =
// //                     activePreferences[item.key] ?? false;

// //                   return (
// //                     <article
// //                       key={item.key}
// //                       className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_4px_18px_rgba(20,43,73,0.045)] transition-all duration-200 ${
// //                         isApproved
// //                           ? isEnabled
// //                             ? "border-[#F3C19B] hover:shadow-[0_8px_24px_rgba(244,123,32,0.09)]"
// //                             : "border-[#E9E2DC] hover:border-[#E9CDB9] hover:shadow-[0_8px_22px_rgba(20,43,73,0.07)]"
// //                           : "border-[#EAE6E2] bg-[#FAF9F7] opacity-75"
// //                       }`}
// //                     >
// //                       <div
// //                         className={`h-1 w-full ${
// //                           !isApproved
// //                             ? "bg-[#D7D3CF]"
// //                             : isEnabled
// //                             ? "bg-gradient-to-r from-[#F47B20] to-[#D96510]"
// //                             : "bg-[#E9E2DC]"
// //                         }`}
// //                       />

// //                       <div className="flex flex-1 flex-col p-4 sm:p-5">
// //                         <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
// //                           <div className="flex min-w-0 items-start gap-3">
// //                             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF5ED] text-2xl sm:h-14 sm:w-14 sm:text-3xl">
// //                               {item.icon}
// //                             </div>

// //                             <div className="min-w-0 flex-1">
// //                               <div className="flex flex-wrap items-center gap-2">
// //                                 <h4 className="text-sm font-extrabold leading-snug text-[#142B49] sm:text-base">
// //                                   {item.name}
// //                                 </h4>

// //                                 <span className="rounded-full border border-[#F0E0D3] bg-[#FFFAF6] px-2.5 py-1 text-[10px] font-bold text-[#A45B22]">
// //                                   {item.badge}
// //                                 </span>
// //                               </div>

// //                               <p className="mt-2 text-xs leading-6 text-[#77716B] sm:text-sm">
// //                                 {item.description}
// //                               </p>
// //                             </div>
// //                           </div>

// //                           {/* ACTIVE / PAUSED STATUS */}
// //                           <div className="flex shrink-0 items-center justify-between gap-3 rounded-xl bg-[#FFFAF6] px-3 py-2.5 sm:min-w-[145px] sm:flex-col sm:items-end sm:bg-transparent sm:px-0 sm:py-0">
// //                             <div className="sm:text-right">
// //                               <p className="text-[10px] font-bold uppercase tracking-wide text-[#999087]">
// //                                 Order notifications
// //                               </p>

// //                               <p
// //                                 className={`mt-1 text-xs font-extrabold ${
// //                                   !isApproved
// //                                     ? "text-[#999087]"
// //                                     : isEnabled
// //                                     ? "text-emerald-700"
// //                                     : "text-[#898078]"
// //                                 }`}
// //                               >
// //                                 {!isApproved
// //                                   ? "Unavailable"
// //                                   : isEnabled
// //                                   ? "Active"
// //                                   : "Paused"}
// //                               </p>
// //                             </div>

// //                             <button
// //                               type="button"
// //                               role="switch"
// //                               aria-checked={isEnabled}
// //                               aria-label={`Toggle ${item.name}`}
// //                               disabled={!isApproved || !isEditing}
// //                               onClick={() =>
// //                                 handleToggle(item.key, isApproved)
// //                               }
// //                               className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-[#F47B20]/15 ${
// //                                 !isApproved
// //                                   ? "cursor-not-allowed bg-gray-300"
// //                                   : !isEditing
// //                                   ? isEnabled
// //                                     ? "cursor-default bg-emerald-500"
// //                                     : "cursor-default bg-gray-300"
// //                                   : isEnabled
// //                                   ? "cursor-pointer bg-[#F47B20] hover:bg-[#D96510]"
// //                                   : "cursor-pointer bg-gray-300 hover:bg-gray-400"
// //                               }`}
// //                             >
// //                               <span
// //                                 className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
// //                                   isEnabled
// //                                     ? "translate-x-5"
// //                                     : "translate-x-0.5"
// //                                 }`}
// //                               />
// //                             </button>
// //                           </div>
// //                         </div>

// //                         {/* ELIGIBLE VEHICLES */}
// //                         <div className="mt-5 border-t border-[#F0E5DC] pt-4">
// //                           <p className="mb-2 text-[10px] font-bold uppercase tracking-wide text-[#999087]">
// //                             Eligible Vehicles
// //                           </p>

// //                           <div className="flex flex-wrap gap-2">
// //                             {item.eligibleVehicles.map((vehicle) => (
// //                               <span
// //                                 key={vehicle}
// //                                 className="rounded-lg border border-[#E9E2DC] bg-[#FFFAF6] px-2.5 py-1.5 text-[10px] font-bold text-[#77716B]"
// //                               >
// //                                 {vehicle.replace("_", " ")}
// //                               </span>
// //                             ))}
// //                           </div>
// //                         </div>

// //                         {/* SPECIAL DISPATCH RULE */}
// //                         {item.specialRule && (
// //                           <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#F0E0D3] bg-[#FFFAF6] p-3">
// //                             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-white text-base shadow-sm">
// //                               💡
// //                             </span>

// //                             <div className="min-w-0">
// //                               <p className="text-xs font-extrabold text-[#A65316]">
// //                                 Special Dispatch Rule
// //                               </p>

// //                               <p className="mt-1 text-xs leading-5 text-[#8A7564]">
// //                                 {item.specialRule}
// //                               </p>
// //                             </div>
// //                           </div>
// //                         )}
// //                       </div>
// //                     </article>
// //                   );
// //                 })}
// //               </div>
// //             </section>

// //             {/* ERP AUTHORIZATION NOTICE */}
// //             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
// //               <div className="flex items-start gap-3 sm:gap-4">
// //                 <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl">
// //                   🛡️
// //                 </div>

// //                 <div className="min-w-0">
// //                   <h3 className="text-sm font-extrabold text-[#142B49]">
// //                     ERP Authorization Notice
// //                   </h3>

// //                   <p className="mt-2 text-xs leading-6 text-[#77716B] sm:text-sm">
// //                     To activate new services not yet approved for your
// //                     vehicle, submit a vehicle upgrade or contact your
// //                     District Admin. You will only receive order dispatches
// //                     for channels currently marked as{" "}
// //                     <strong className="text-emerald-700">Active</strong>.
// //                   </p>
// //                 </div>
// //               </div>
// //             </section>
// //           </>
// //         )}
// //       </div>
// //     </CaptainShell>
// //   );
// // }

// // export default SelectedServicesView;





// "use client";

// import React, { useState, useEffect } from "react";
// import { useRouter } from "next/navigation";
// import {
//   doc,
//   onSnapshot,
//   updateDoc,
//   serverTimestamp,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";
// import type { CaptainService } from "@/components/common/BottomNav";

// interface Props {
//   service: CaptainService;
// }

// export interface ServiceMeta {
//   key: string;
//   name: string;
//   icon: string;
//   badge: string;
//   description: string;
//   eligibleVehicles: string[];
//   specialRule?: string;
// }

// export const SERVICE_CATALOG: ServiceMeta[] = [
//   {
//     key: "JURIDE",
//     name: "JuRide Passenger Mobility",
//     icon: "🚗",
//     badge: "Mobility",
//     description:
//       "Daily city point-to-point passenger rides, autos, and cabs.",
//     eligibleVehicles: ["BIKE", "AUTO", "CAR", "LUXURY_CAR"],
//   },
//   {
//     key: "JUCART",
//     name: "JuCart Delivery (Food, Grocery, Pharmacy)",
//     icon: "🛍️",
//     badge: "Commerce Deliveries",
//     description:
//       "Instant merchant order deliveries from restaurants, supermarkets, and certified pharmacies.",
//     eligibleVehicles: ["BIKE"],
//     specialRule:
//       "Unified Bike Dispatch: Approved 2-wheeler captains can receive Food, Grocery, and Pharmacy orders alongside Ride requests when toggled ON.",
//   },
//   {
//     key: "JUPARCEL",
//     name: "JuParcel Rapid Courier (<10 kg)",
//     icon: "📦",
//     badge: "Express Courier",
//     description:
//       "Same-day documents, small boxes, and parcels weighing under 10 kg.",
//     eligibleVehicles: ["BIKE", "AUTO"],
//   },
// ];

// export function SelectedServicesView({ service }: Props) {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [captainData, setCaptainData] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [isEditing, setIsEditing] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [saveSuccess, setSaveSuccess] = useState(false);
//   const [errorMessage, setErrorMessage] = useState("");

//   const [activePreferences, setActivePreferences] = useState<
//     Record<string, boolean>
//   >({
//     JURIDE: true,
//     JUCART: true,
//     JUPARCEL: false,
//   });

//   useEffect(() => {
//     return subscribeCaptainId((id) => setCaptainId(id));
//   }, []);

//   useEffect(() => {
//     if (!captainId) return;

//     return onSnapshot(doc(db, "captains", captainId), (snap) => {
//       if (snap.exists()) {
//         const d = snap.data();

//         setCaptainData(d);

//         if (d.activeServicePreferences) {
//           setActivePreferences((prev) => ({
//             ...prev,
//             ...d.activeServicePreferences,
//           }));
//         } else {
//           const allowed: string[] =
//             d.allowedServices || d.selectedServices || ["JURIDE"];

//           const defaults: Record<string, boolean> = {};

//           SERVICE_CATALOG.forEach((item) => {
//             defaults[item.key] = allowed.includes(item.key);
//           });

//           setActivePreferences(defaults);
//         }
//       }

//       setLoading(false);
//     });
//   }, [captainId]);

//   const approvedServices: string[] =
//     captainData?.allowedServices ||
//     captainData?.selectedServices ||
//     ["JURIDE"];

//   const vehicleType: string = (
//     captainData?.vehicleType || "BIKE"
//   ).toUpperCase();

//   const handleToggle = (
//     serviceKey: string,
//     isApproved: boolean
//   ) => {
//     if (!isApproved) {
//       setErrorMessage(
//         "This service is not approved for your account. Contact your District Admin."
//       );

//       setTimeout(() => setErrorMessage(""), 3500);
//       return;
//     }

//     setActivePreferences((prev) => ({
//       ...prev,
//       [serviceKey]: !prev[serviceKey],
//     }));
//   };

//   const handleSavePreferences = async () => {
//     if (!captainId) return;

//     setSaving(true);
//     setErrorMessage("");

//     try {
//       await updateDoc(doc(db, "captains", captainId), {
//         activeServicePreferences: activePreferences,
//         servicePreferencesUpdatedAt: serverTimestamp(),
//       });

//       if (typeof window !== "undefined") {
//         localStorage.setItem(
//           "ju_active_service_preferences",
//           JSON.stringify(activePreferences)
//         );
//       }

//       setIsEditing(false);
//       setSaveSuccess(true);

//       setTimeout(() => setSaveSuccess(false), 3000);
//     } catch (err: any) {
//       console.error(err);
//       setErrorMessage(
//         "Failed to save service preferences. Please retry."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleCancel = () => {
//     if (captainData?.activeServicePreferences) {
//       setActivePreferences({
//         JURIDE: true,
//         JUCART: true,
//         JUPARCEL: false,
//         ...captainData.activeServicePreferences,
//       });
//     } else {
//       const allowed: string[] =
//         captainData?.allowedServices ||
//         captainData?.selectedServices ||
//         ["JURIDE"];

//       const defaults: Record<string, boolean> = {};

//       SERVICE_CATALOG.forEach((item) => {
//         defaults[item.key] = allowed.includes(item.key);
//       });

//       setActivePreferences(defaults);
//     }

//     setIsEditing(false);
//     setErrorMessage("");
//   };

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="profile"
//       title="Services"
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}/profile`)}
//     >
//       <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip px-2.5 pb-16 pt-2.5 sm:space-y-5 sm:px-4 sm:pt-4 lg:px-6">

//         {/* COMPACT PAGE HEADER */}
//         <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] px-3 py-2.5 text-white shadow-sm sm:rounded-2xl sm:px-4 sm:py-3 lg:px-5 lg:py-3">
//           <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#F47B20]/10 blur-2xl" />

//           <div className="relative">
//             <div className="flex min-w-0 items-center justify-between gap-2">
//               <div className="flex min-w-0 items-center gap-2">
//                 <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-base sm:h-9 sm:w-9">
//                   ⚙️
//                 </div>

//                 <div className="min-w-0">
//                   <p className="text-[7px] font-black uppercase tracking-[0.14em] text-[#FFB477] sm:text-[8px]">
//                     JUONE CAPTAIN
//                   </p>

//                   <h2 className="mt-0.5 text-[13px] font-extrabold leading-tight text-white sm:text-base lg:text-lg">
//                     Active Service Preferences
//                   </h2>
//                 </div>
//               </div>

//               <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[8px] font-bold text-white/90 sm:text-[9px]">
//                 {vehicleType}
//               </span>
//             </div>

//             <p className="mt-2 text-[9px] leading-[14px] text-white/70 sm:text-[11px] sm:leading-4">
//               Independently pause or activate notifications for your
//               ERP-approved services without changing your account
//               authorization.
//             </p>

//             <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-2 sm:flex-row sm:items-center sm:justify-between">
//               <div>
//                 <p className="text-[9px] font-semibold text-white/80 sm:text-[10px]">
//                   {isEditing
//                     ? "Editing active channels"
//                     : "Live channel filtering active"}
//                 </p>

//                 <p className="mt-0.5 text-[8px] text-white/50 sm:text-[9px]">
//                   Manage your available service notifications
//                 </p>
//               </div>

//               {!isEditing ? (
//                 <button
//                   type="button"
//                   onClick={() => setIsEditing(true)}
//                   className="inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-[#F47B20] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#D96510] sm:min-h-9 sm:w-auto sm:text-xs"
//                 >
//                   ✏️ Edit Preferences
//                 </button>
//               ) : (
//                 <div className="flex w-full gap-2 sm:w-auto">
//                   <button
//                     type="button"
//                     onClick={handleCancel}
//                     className="flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-bold text-white sm:flex-none sm:text-xs"
//                   >
//                     Cancel
//                   </button>

//                   <button
//                     type="button"
//                     onClick={handleSavePreferences}
//                     disabled={saving}
//                     className="flex-1 rounded-lg bg-[#F47B20] px-3 py-2 text-[11px] font-bold text-white disabled:opacity-50 sm:flex-none sm:text-xs"
//                   >
//                     {saving ? "Saving..." : "✓ Save Changes"}
//                   </button>
//                 </div>
//               )}
//             </div>
//           </div>
//         </section>

//         {/* LOADING */}
//         {loading && (
//           <div className="rounded-2xl border border-[#E9E2DC] bg-white p-10 text-center shadow-sm">
//             <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE5D5] border-t-[#F47B20]" />
//             <p className="text-sm font-semibold text-[#77716B]">
//               Loading your service preferences...
//             </p>
//           </div>
//         )}

//         {/* SUCCESS */}
//         {saveSuccess && (
//           <div className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-800">
//             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg">
//               ✓
//             </span>
//             <span>
//               Preferences updated! Order notifications will only be received
//               for active channels.
//             </span>
//           </div>
//         )}

//         {/* ERROR */}
//         {errorMessage && (
//           <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
//             <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100">
//               ⚠️
//             </span>
//             <span>{errorMessage}</span>
//           </div>
//         )}

//         {!loading && (
//           <>
//             {/* SERVICES HEADING */}
//             <section>
//               <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
//                 <div>
//                   <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510] sm:text-[10px]">
//                     SERVICE MANAGEMENT
//                   </p>

//                   <h3 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-xl">
//                     Platform Service Allocations
//                   </h3>

//                   <p className="mt-1 text-xs leading-relaxed text-[#85817C] sm:text-sm">
//                     Manage the order channels you want to receive.
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-[#F0D7C4] bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold text-[#D96510] sm:px-4 sm:py-2 sm:text-xs">
//                   {approvedServices.length} Approved by ERP
//                 </span>
//               </div>

//               {/* SERVICE CARDS */}
//               <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
//                 {SERVICE_CATALOG.map((item) => {
//                   const isApproved =
//                     approvedServices.includes(item.key) ||
//                     (vehicleType === "BIKE" &&
//                       (item.key === "JUCART" ||
//                         item.key === "JUPARCEL"));

//                   const isEnabled =
//                     activePreferences[item.key] ?? false;

//                   return (
//                     <article
//                       key={item.key}
//                       className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_4px_18px_rgba(20,43,73,0.045)] transition-all duration-200 ${
//                         isApproved
//                           ? isEnabled
//                             ? "border-[#F3C19B] hover:shadow-[0_8px_24px_rgba(244,123,32,0.09)]"
//                             : "border-[#E9E2DC] hover:border-[#E9CDB9] hover:shadow-[0_8px_22px_rgba(20,43,73,0.07)]"
//                           : "border-[#EAE6E2] bg-[#FAF9F7] opacity-75"
//                       }`}
//                     >
//                       <div
//                         className={`h-1 w-full ${
//                           !isApproved
//                             ? "bg-[#D7D3CF]"
//                             : isEnabled
//                             ? "bg-gradient-to-r from-[#F47B20] to-[#D96510]"
//                             : "bg-[#E9E2DC]"
//                         }`}
//                       />

//                       <div className="flex flex-1 flex-col p-3.5 sm:p-5">
//                         <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
//                           <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
//                             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFF5ED] text-xl sm:h-14 sm:w-14 sm:rounded-xl sm:text-3xl">
//                               {item.icon}
//                             </div>

//                             <div className="min-w-0 flex-1">
//                               <div className="flex flex-wrap items-center gap-2">
//                                 <h4 className="text-xs font-extrabold leading-snug text-[#142B49] sm:text-base">
//                                   {item.name}
//                                 </h4>

//                                 <span className="rounded-full border border-[#F0E0D3] bg-[#FFFAF6] px-2 py-0.5 text-[9px] font-bold text-[#A45B22] sm:px-2.5 sm:py-1 sm:text-[10px]">
//                                   {item.badge}
//                                 </span>
//                               </div>

//                               <p className="mt-1.5 text-[11px] leading-5 text-[#77716B] sm:mt-2 sm:text-sm sm:leading-6">
//                                 {item.description}
//                               </p>
//                             </div>
//                           </div>

//                           {/* ACTIVE / PAUSED STATUS */}
//                           <div className="flex shrink-0 items-center justify-between gap-3 rounded-xl bg-[#FFFAF6] px-3 py-2 sm:min-w-[145px] sm:flex-col sm:items-end sm:bg-transparent sm:px-0 sm:py-0">
//                             <div className="sm:text-right">
//                               <p className="text-[9px] font-bold uppercase tracking-wide text-[#999087] sm:text-[10px]">
//                                 Order notifications
//                               </p>

//                               <p
//                                 className={`mt-1 text-[11px] font-extrabold sm:text-xs ${
//                                   !isApproved
//                                     ? "text-[#999087]"
//                                     : isEnabled
//                                     ? "text-emerald-700"
//                                     : "text-[#898078]"
//                                 }`}
//                               >
//                                 {!isApproved
//                                   ? "Unavailable"
//                                   : isEnabled
//                                   ? "Active"
//                                   : "Paused"}
//                               </p>
//                             </div>

//                             <button
//                               type="button"
//                               role="switch"
//                               aria-checked={isEnabled}
//                               aria-label={`Toggle ${item.name}`}
//                               disabled={!isApproved || !isEditing}
//                               onClick={() =>
//                                 handleToggle(item.key, isApproved)
//                               }
//                               className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-[#F47B20]/15 ${
//                                 !isApproved
//                                   ? "cursor-not-allowed bg-gray-300"
//                                   : !isEditing
//                                   ? isEnabled
//                                     ? "cursor-default bg-emerald-500"
//                                     : "cursor-default bg-gray-300"
//                                   : isEnabled
//                                   ? "cursor-pointer bg-[#F47B20] hover:bg-[#D96510]"
//                                   : "cursor-pointer bg-gray-300 hover:bg-gray-400"
//                               }`}
//                             >
//                               <span
//                                 className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
//                                   isEnabled
//                                     ? "translate-x-5"
//                                     : "translate-x-0.5"
//                                 }`}
//                               />
//                             </button>
//                           </div>
//                         </div>

//                         {/* ELIGIBLE VEHICLES */}
//                         <div className="mt-4 border-t border-[#F0E5DC] pt-3 sm:mt-5 sm:pt-4">
//                           <p className="mb-2 text-[9px] font-bold uppercase tracking-wide text-[#999087] sm:text-[10px]">
//                             Eligible Vehicles
//                           </p>

//                           <div className="flex flex-wrap gap-2">
//                             {item.eligibleVehicles.map((vehicle) => (
//                               <span
//                                 key={vehicle}
//                                 className="rounded-lg border border-[#E9E2DC] bg-[#FFFAF6] px-2 py-1 text-[9px] font-bold text-[#77716B] sm:px-2.5 sm:py-1.5 sm:text-[10px]"
//                               >
//                                 {vehicle.replace("_", " ")}
//                               </span>
//                             ))}
//                           </div>
//                         </div>

//                         {/* SPECIAL DISPATCH RULE */}
//                         {item.specialRule && (
//                           <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#F0E0D3] bg-[#FFFAF6] p-2.5 sm:mt-4 sm:gap-3 sm:p-3">
//                             <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-white text-sm shadow-sm sm:h-8 sm:w-8 sm:text-base">
//                               💡
//                             </span>

//                             <div className="min-w-0">
//                               <p className="text-[11px] font-extrabold text-[#A65316] sm:text-xs">
//                                 Special Dispatch Rule
//                               </p>

//                               <p className="mt-1 text-[10px] leading-4 text-[#8A7564] sm:text-xs sm:leading-5">
//                                 {item.specialRule}
//                               </p>
//                             </div>
//                           </div>
//                         )}
//                       </div>
//                     </article>
//                   );
//                 })}
//               </div>
//             </section>

//             {/* ERP AUTHORIZATION NOTICE */}
//             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3.5 shadow-sm sm:p-5">
//               <div className="flex items-start gap-3 sm:gap-4">
//                 <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFF3E8] text-lg sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
//                   🛡️
//                 </div>

//                 <div className="min-w-0">
//                   <h3 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
//                     ERP Authorization Notice
//                   </h3>

//                   <p className="mt-1.5 text-[11px] leading-5 text-[#77716B] sm:mt-2 sm:text-sm sm:leading-6">
//                     To activate new services not yet approved for your
//                     vehicle, submit a vehicle upgrade or contact your
//                     District Admin. You will only receive order dispatches
//                     for channels currently marked as{" "}
//                     <strong className="text-emerald-700">Active</strong>.
//                   </p>
//                 </div>
//               </div>
//             </section>
//           </>
//         )}
//       </div>
//     </CaptainShell>
//   );
// }

// export default SelectedServicesView;


































"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  doc,
  onSnapshot,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import type { CaptainService } from "@/components/common/BottomNav";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  service: CaptainService;
}

export interface ServiceMeta {
  key: string;
  name: string;
  icon: string;
  badge: string;
  description: string;
  eligibleVehicles: string[];
  specialRule?: string;
}

export const SERVICE_CATALOG: ServiceMeta[] = [
  {
    key: "JURIDE",
    name: "JuRide Passenger Mobility",
    icon: "🚗",
    badge: "Mobility",
    description:
      "Daily city point-to-point passenger rides, autos, and cabs.",
    eligibleVehicles: ["BIKE", "AUTO", "CAR", "LUXURY_CAR"],
  },
  {
    key: "JUCART",
    name: "JuCart Delivery (Food, Grocery, Pharmacy)",
    icon: "🛍️",
    badge: "Commerce Deliveries",
    description:
      "Instant merchant order deliveries from restaurants, supermarkets, and certified pharmacies.",
    eligibleVehicles: ["BIKE"],
    specialRule:
      "Unified Bike Dispatch: Approved 2-wheeler captains can receive Food, Grocery, and Pharmacy orders alongside Ride requests when toggled ON.",
  },
  {
    key: "JUPARCEL",
    name: "JuParcel Rapid Courier (<10 kg)",
    icon: "📦",
    badge: "Express Courier",
    description:
      "Same-day documents, small boxes, and parcels weighing under 10 kg.",
    eligibleVehicles: ["BIKE", "AUTO"],
  },
];

export function SelectedServicesView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [captainData, setCaptainData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [activePreferences, setActivePreferences] = useState<
    Record<string, boolean>
  >({
    JURIDE: true,
    JUCART: true,
    JUPARCEL: false,
  });

  useEffect(() => {
    return subscribeCaptainId((id) => setCaptainId(id));
  }, []);

  useEffect(() => {
    if (!captainId) return;

    return onSnapshot(doc(db, "captains", captainId), (snap) => {
      if (snap.exists()) {
        const d = snap.data();
        setCaptainData(d);

        if (d.activeServicePreferences) {
          setActivePreferences((prev) => ({
            ...prev,
            ...d.activeServicePreferences,
          }));
        } else {
          const allowed: string[] =
            d.allowedServices || d.selectedServices || ["JURIDE"];

          const defaults: Record<string, boolean> = {};

          SERVICE_CATALOG.forEach((item) => {
            defaults[item.key] = allowed.includes(item.key);
          });

          setActivePreferences(defaults);
        }
      }

      setLoading(false);
    });
  }, [captainId]);

  const approvedServices: string[] =
    captainData?.allowedServices ||
    captainData?.selectedServices ||
    ["JURIDE"];

  const vehicleType: string = (
    captainData?.vehicleType || "BIKE"
  ).toUpperCase();

  const handleToggle = (serviceKey: string, isApproved: boolean) => {
    if (!isApproved) {
      setErrorMessage(t("servicesNotApproved"));
      setTimeout(() => setErrorMessage(""), 3500);
      return;
    }

    setActivePreferences((prev) => ({
      ...prev,
      [serviceKey]: !prev[serviceKey],
    }));
  };

  const handleSavePreferences = async () => {
    if (!captainId) return;

    setSaving(true);
    setErrorMessage("");

    try {
      await updateDoc(doc(db, "captains", captainId), {
        activeServicePreferences: activePreferences,
        servicePreferencesUpdatedAt: serverTimestamp(),
      });

      if (typeof window !== "undefined") {
        localStorage.setItem(
          "ju_active_service_preferences",
          JSON.stringify(activePreferences)
        );
      }

      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(t("servicesSaveFailed"));
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (captainData?.activeServicePreferences) {
      setActivePreferences({
        JURIDE: true,
        JUCART: true,
        JUPARCEL: false,
        ...captainData.activeServicePreferences,
      });
    } else {
      const allowed: string[] =
        captainData?.allowedServices ||
        captainData?.selectedServices ||
        ["JURIDE"];

      const defaults: Record<string, boolean> = {};

      SERVICE_CATALOG.forEach((item) => {
        defaults[item.key] = allowed.includes(item.key);
      });

      setActivePreferences(defaults);
    }

    setIsEditing(false);
    setErrorMessage("");
  };

  const getServiceName = (key: string) => {
    const names: Record<string, string> = {
      JURIDE: t("servicesJuRide"),
      JUCART: t("servicesJuCart"),
      JUPARCEL: t("servicesJuParcel"),
    };
    return names[key] || key;
  };

  const getServiceBadge = (key: string) => {
    const badges: Record<string, string> = {
      JURIDE: t("servicesMobility"),
      JUCART: t("servicesCommerceDeliveries"),
      JUPARCEL: t("servicesExpressCourier"),
    };
    return badges[key] || "";
  };

  const getServiceDescription = (key: string) => {
    const descriptions: Record<string, string> = {
      JURIDE: t("servicesJuRideDescription"),
      JUCART: t("servicesJuCartDescription"),
      JUPARCEL: t("servicesJuParcelDescription"),
    };
    return descriptions[key] || "";
  };

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("servicesTitle")}
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip px-2.5 pb-16 pt-2.5 sm:space-y-5 sm:px-4 sm:pt-4 lg:px-6">
        {/* PAGE HEADER */}
        <section className="relative isolate overflow-hidden rounded-xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] px-3 py-2.5 text-white shadow-sm sm:rounded-2xl sm:px-4 sm:py-3 lg:px-5 lg:py-3">
          <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-[#F47B20]/10 blur-2xl" />

          <div className="relative">
            <div className="flex min-w-0 items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-base sm:h-9 sm:w-9">
                  ⚙️
                </div>

                <div className="min-w-0">
                  <p className="text-[7px] font-black uppercase tracking-[0.14em] text-[#FFB477] sm:text-[8px]">
                    JUONE CAPTAIN
                  </p>

                  <h2 className="mt-0.5 text-[13px] font-extrabold leading-tight text-white sm:text-base lg:text-lg">
                    {t("servicesActivePreferences")}
                  </h2>
                </div>
              </div>

              <span className="shrink-0 rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[8px] font-bold text-white/90 sm:text-[9px]">
                {vehicleType}
              </span>
            </div>

            <p className="mt-2 text-[9px] leading-[14px] text-white/70 sm:text-[11px] sm:leading-4">
              {t("servicesHeaderDescription")}
            </p>

            <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[9px] font-semibold text-white/80 sm:text-[10px]">
                  {isEditing
                    ? t("servicesEditingChannels")
                    : t("servicesLiveFiltering")}
                </p>

                <p className="mt-0.5 text-[8px] text-white/50 sm:text-[9px]">
                  {t("servicesManageNotifications")}
                </p>
              </div>

              {!isEditing ? (
                <button
                  type="button"
                  onClick={() => setIsEditing(true)}
                  className="inline-flex min-h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-[#F47B20] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#D96510] sm:min-h-9 sm:w-auto sm:text-xs"
                >
                  ✏️ {t("servicesEditPreferences")}
                </button>
              ) : (
                <div className="flex w-full gap-2 sm:w-auto">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-[11px] font-bold text-white sm:flex-none sm:text-xs"
                  >
                    {t("cancel")}
                  </button>

                  <button
                    type="button"
                    onClick={handleSavePreferences}
                    disabled={saving}
                    className="flex-1 rounded-lg bg-[#F47B20] px-3 py-2 text-[11px] font-bold text-white disabled:opacity-50 sm:flex-none sm:text-xs"
                  >
                    {saving
                      ? t("servicesSaving")
                      : `✓ ${t("servicesSaveChanges")}`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* LOADING */}
        {loading && (
          <div className="rounded-2xl border border-[#E9E2DC] bg-white p-10 text-center shadow-sm">
            <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE5D5] border-t-[#F47B20]" />
            <p className="text-sm font-semibold text-[#77716B]">
              {t("servicesLoading")}
            </p>
          </div>
        )}

        {/* SUCCESS */}
        {saveSuccess && (
          <div className="flex items-center gap-3 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm font-bold text-green-800">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-100 text-lg">
              ✓
            </span>
            <span>{t("servicesSaveSuccess")}</span>
          </div>
        )}

        {/* ERROR */}
        {errorMessage && (
          <div className="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-800">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100">
              ⚠️
            </span>
            <span>{errorMessage}</span>
          </div>
        )}

        {!loading && (
          <>
            {/* SERVICES HEADING */}
            <section>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3 sm:mb-5">
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.16em] text-[#D96510] sm:text-[10px]">
                    {t("servicesManagement")}
                  </p>

                  <h3 className="mt-1 text-base font-extrabold tracking-tight text-[#142B49] sm:text-xl">
                    {t("servicesPlatformAllocations")}
                  </h3>

                  <p className="mt-1 text-xs leading-relaxed text-[#85817C] sm:text-sm">
                    {t("servicesManageChannels")}
                  </p>
                </div>

                <span className="rounded-full border border-[#F0D7C4] bg-[#FFF3E8] px-3 py-1.5 text-[10px] font-extrabold text-[#D96510] sm:px-4 sm:py-2 sm:text-xs">
                  {approvedServices.length} {t("servicesApprovedByERP")}
                </span>
              </div>

              {/* SERVICE CARDS */}
              <div className="grid w-full grid-cols-1 gap-3 sm:gap-4 xl:grid-cols-2">
                {SERVICE_CATALOG.map((item) => {
                  const isApproved =
                    approvedServices.includes(item.key) ||
                    (vehicleType === "BIKE" &&
                      (item.key === "JUCART" || item.key === "JUPARCEL"));

                  const isEnabled = activePreferences[item.key] ?? false;

                  return (
                    <article
                      key={item.key}
                      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-white shadow-[0_4px_18px_rgba(20,43,73,0.045)] transition-all duration-200 ${
                        isApproved
                          ? isEnabled
                            ? "border-[#F3C19B] hover:shadow-[0_8px_24px_rgba(244,123,32,0.09)]"
                            : "border-[#E9E2DC] hover:border-[#E9CDB9] hover:shadow-[0_8px_22px_rgba(20,43,73,0.07)]"
                          : "border-[#EAE6E2] bg-[#FAF9F7] opacity-75"
                      }`}
                    >
                      <div
                        className={`h-1 w-full ${
                          !isApproved
                            ? "bg-[#D7D3CF]"
                            : isEnabled
                              ? "bg-gradient-to-r from-[#F47B20] to-[#D96510]"
                              : "bg-[#E9E2DC]"
                        }`}
                      />

                      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFF5ED] text-xl sm:h-14 sm:w-14 sm:rounded-xl sm:text-3xl">
                              {item.icon}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <h4 className="text-xs font-extrabold leading-snug text-[#142B49] sm:text-base">
                                  {getServiceName(item.key)}
                                </h4>

                                <span className="rounded-full border border-[#F0E0D3] bg-[#FFFAF6] px-2 py-0.5 text-[9px] font-bold text-[#A45B22] sm:px-2.5 sm:py-1 sm:text-[10px]">
                                  {getServiceBadge(item.key)}
                                </span>
                              </div>

                              <p className="mt-1.5 text-[11px] leading-5 text-[#77716B] sm:mt-2 sm:text-sm sm:leading-6">
                                {getServiceDescription(item.key)}
                              </p>
                            </div>
                          </div>

                          {/* ACTIVE / PAUSED STATUS */}
                          <div className="flex shrink-0 items-center justify-between gap-3 rounded-xl bg-[#FFFAF6] px-3 py-2 sm:min-w-[145px] sm:flex-col sm:items-end sm:bg-transparent sm:px-0 sm:py-0">
                            <div className="sm:text-right">
                              <p className="text-[9px] font-bold uppercase tracking-wide text-[#999087] sm:text-[10px]">
                                {t("servicesOrderNotifications")}
                              </p>

                              <p
                                className={`mt-1 text-[11px] font-extrabold sm:text-xs ${
                                  !isApproved
                                    ? "text-[#999087]"
                                    : isEnabled
                                      ? "text-emerald-700"
                                      : "text-[#898078]"
                                }`}
                              >
                                {!isApproved
                                  ? t("servicesUnavailable")
                                  : isEnabled
                                    ? t("servicesActive")
                                    : t("servicesPaused")}
                              </p>
                            </div>

                            <button
                              type="button"
                              role="switch"
                              aria-checked={isEnabled}
                              aria-label={`${t("servicesToggle")} ${getServiceName(item.key)}`}
                              disabled={!isApproved || !isEditing}
                              onClick={() =>
                                handleToggle(item.key, isApproved)
                              }
                              className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-4 focus:ring-[#F47B20]/15 ${
                                !isApproved
                                  ? "cursor-not-allowed bg-gray-300"
                                  : !isEditing
                                    ? isEnabled
                                      ? "cursor-default bg-emerald-500"
                                      : "cursor-default bg-gray-300"
                                    : isEnabled
                                      ? "cursor-pointer bg-[#F47B20] hover:bg-[#D96510]"
                                      : "cursor-pointer bg-gray-300 hover:bg-gray-400"
                              }`}
                            >
                              <span
                                className={`pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                                  isEnabled ? "translate-x-5" : "translate-x-0.5"
                                }`}
                              />
                            </button>
                          </div>
                        </div>

                        {/* ELIGIBLE VEHICLES */}
                        <div className="mt-4 border-t border-[#F0E5DC] pt-3 sm:mt-5 sm:pt-4">
                          <p className="mb-2 text-[9px] font-bold uppercase tracking-wide text-[#999087] sm:text-[10px]">
                            {t("servicesEligibleVehicles")}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {item.eligibleVehicles.map((vehicle) => (
                              <span
                                key={vehicle}
                                className="rounded-lg border border-[#E9E2DC] bg-[#FFFAF6] px-2 py-1 text-[9px] font-bold text-[#77716B] sm:px-2.5 sm:py-1.5 sm:text-[10px]"
                              >
                                {vehicle.replace("_", " ")}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* SPECIAL DISPATCH RULE */}
                        {item.specialRule && (
                          <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#F0E0D3] bg-[#FFFAF6] p-2.5 sm:mt-4 sm:gap-3 sm:p-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-white text-sm shadow-sm sm:h-8 sm:w-8 sm:text-base">
                              💡
                            </span>

                            <div className="min-w-0">
                              <p className="text-[11px] font-extrabold text-[#A65316] sm:text-xs">
                                {t("servicesSpecialDispatchRule")}
                              </p>

                              <p className="mt-1 text-[10px] leading-4 text-[#8A7564] sm:text-xs sm:leading-5">
                                {t("servicesUnifiedBikeDispatch")}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* ERP AUTHORIZATION NOTICE */}
            <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3.5 shadow-sm sm:p-5">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F0E5DC] bg-[#FFF3E8] text-lg sm:h-11 sm:w-11 sm:rounded-xl sm:text-xl">
                  🛡️
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs font-extrabold text-[#142B49] sm:text-sm">
                    {t("servicesERPNotice")}
                  </h3>

                  <p className="mt-1.5 text-[11px] leading-5 text-[#77716B] sm:mt-2 sm:text-sm sm:leading-6">
                    {t("servicesERPNoticeDescription")}{" "}
                    <strong className="text-emerald-700">
                      {t("servicesActive")}
                    </strong>.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}
      </div>
    </CaptainShell>
  );
}

export default SelectedServicesView;