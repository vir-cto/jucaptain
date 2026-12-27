// // // src/app/select-service/page.tsx
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import Link from "next/link";
// // import { onAuthStateChanged, signOut } from "firebase/auth";
// // import { doc, getDoc, collection, getDocs } from "firebase/firestore";
// // import { auth, db } from "@/lib/firebase";

// // export interface ServiceRegistrationItem {
// //   key: string;
// //   name: string;
// //   category: string;
// //   icon: string;
// //   color: string;
// //   gradient: string;
// //   badgeColor: string;
// //   description: string;
// //   vehicleEligibility: string;
// //   route: string;
// //   subcategories?: string[];
// //   status: "APPROVED" | "PENDING" | "REJECTED" | "SUSPENDED" | "NOT_REGISTERED";
// //   statusLabel: string;
// // }

// // const ALL_JUONE_SERVICES: Omit<ServiceRegistrationItem, "status" | "statusLabel">[] = [
// //   {
// //     key: "JURIDE",
// //     name: "JuRide",
// //     category: "Passenger Rides & Fleet Deliveries",
// //     icon: "🛵",
// //     color: "blue",
// //     gradient: "from-blue-600 to-indigo-700",
// //     badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
// //     description: "Passenger mobility, JuCart instant food & grocery deliveries, and JuParcel courier (<10kg).",
// //     vehicleEligibility: "Bike • Auto • Cab • SUV (Per ERP Authorization)",
// //     route: "/captain/ride",
// //     subcategories: [
// //       "Passenger Rides",
// //       "JuCart Food Delivery",
// //       "JuCart Grocery Delivery",
// //       "JuCart Pharmacy Delivery",
// //       "JuParcel (<10 kg)",
// //     ],
// //   },
// //   {
// //     key: "JULOGISTICS",
// //     name: "JuLogistics",
// //     category: "Heavy & Commercial Cargo",
// //     icon: "🚛",
// //     color: "red",
// //     gradient: "from-rose-600 to-red-700",
// //     badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
// //     description: "Full truckload, commercial freight, intra-district & interstate transport.",
// //     vehicleEligibility: "Pickup • Tata Ace • 14ft–32ft Trucks",
// //     route: "/captain/logistics",
// //   },
// //   {
// //     key: "JUPACKERS",
// //     name: "JuPackers",
// //     category: "Packers & Movers",
// //     icon: "📦",
// //     color: "orange",
// //     gradient: "from-orange-500 to-amber-600",
// //     badgeColor: "bg-orange-100 text-orange-800 border-orange-200",
// //     description: "End-to-end house shifting, office relocation, and professional packing.",
// //     vehicleEligibility: "Moving Teams • Closed Containers",
// //     route: "/captain/packers",
// //   },
// //   {
// //     key: "JURENTALS",
// //     name: "JuRentals",
// //     category: "Daily & Hourly Vehicle Rentals",
// //     icon: "🚗",
// //     color: "purple",
// //     gradient: "from-purple-600 to-indigo-700",
// //     badgeColor: "bg-purple-100 text-purple-800 border-purple-200",
// //     description: "Hourly, daily, and weekly vehicle rentals with or without driver.",
// //     vehicleEligibility: "Sedans • SUVs • Luxury Cars • Bikes",
// //     route: "/captain/rentals",
// //   },
// // ];

// // export default function SelectServicePage() {
// //   const router = useRouter();
// //   const [loading, setLoading] = useState(true);
// //   const [captainName, setCaptainName] = useState("");
// //   const [captainId, setCaptainId] = useState("");
// //   const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
// //   const [services, setServices] = useState<ServiceRegistrationItem[]>([]);
// //   const [selectedServiceKey, setSelectedServiceKey] = useState<string | null>(null);
// //   const [warningMessage, setWarningMessage] = useState<string | null>(null);

// //   useEffect(() => {
// //     const unsub = onAuthStateChanged(auth, async (user) => {
// //       if (!user) {
// //         router.replace("/login");
// //         return;
// //       }

// //       try {
// //         const cId = user.uid;
// //         setCaptainId(cId);

// //         // Fetch master captain doc
// //         const snap = await getDoc(doc(db, "captains", cId));
// //         if (!snap.exists()) {
// //           router.replace("/register/captain");
// //           return;
// //         }

// //         const data = snap.data();
// //         setCaptainName(data.name || data.fullName || "Captain");
// //         if (data.currentOrderId) {
// //           setActiveOrderId(data.currentOrderId);
// //         }

// //         // Retrieve approved services from master doc
// //         const rawAllowed = new Set<string>(data.allowedServices || []);
// //         const rawSelected = new Set<string>(data.selectedServices || []);
// //         if (data.primaryService) {
// //           rawSelected.add(data.primaryService);
// //           if (data.verificationStatus === "ACTIVE") {
// //             rawAllowed.add(data.primaryService);
// //           }
// //         }

// //         // JuCart & JuParcel are operational categories under JuRide
// //         const allowed = new Set<string>();
// //         const selected = new Set<string>();
// //         rawAllowed.forEach((key) => {
// //           if (key === "JUCART" || key === "JUPARCEL" || key === "JUFOOD") {
// //             allowed.add("JURIDE");
// //           } else {
// //             allowed.add(key);
// //           }
// //         });
// //         rawSelected.forEach((key) => {
// //           if (key === "JUCART" || key === "JUPARCEL" || key === "JUFOOD") {
// //             selected.add("JURIDE");
// //           } else {
// //             selected.add(key);
// //           }
// //         });

// //         // Also query subcollection captains/{cId}/serviceRegistrations
// //         const subcollStatuses: Record<string, string> = {};
// //         try {
// //           const subcollSnap = await getDocs(
// //             collection(db, "captains", cId, "serviceRegistrations")
// //           );
// //           subcollSnap.forEach((docSnap) => {
// //             const subData = docSnap.data();
// //             let sType = subData.serviceType || docSnap.id;
// //             if (sType === "JUCART" || sType === "JUPARCEL" || sType === "JUFOOD") {
// //               sType = "JURIDE";
// //             }
// //             const status = subData.applicationStatus || subData.approvalStatus || "PENDING";
// //             if (subcollStatuses[sType] !== "APPROVED") {
// //               subcollStatuses[sType] = status;
// //             }
// //           });
// //         } catch (e) {
// //           console.warn("Could not load serviceRegistrations subcollection:", e);
// //         }

// //         // Build status for each of the 6 JUOne services
// //         const mappedList: ServiceRegistrationItem[] = ALL_JUONE_SERVICES.map((s) => {
// //           let status: ServiceRegistrationItem["status"] = "NOT_REGISTERED";
// //           let statusLabel = "Not Enrolled";

// //           // Check subcollection first, then master doc
// //           const subStatus = subcollStatuses[s.key];
// //           if (subStatus) {
// //             if (subStatus === "APPROVED" || subStatus === "ACTIVE") {
// //               status = "APPROVED";
// //               statusLabel = "Approved for Duty";
// //             } else if (subStatus === "REJECTED") {
// //               status = "REJECTED";
// //               statusLabel = "Application Declined";
// //             } else if (subStatus === "SUSPENDED") {
// //               status = "SUSPENDED";
// //               statusLabel = "Service Suspended";
// //             } else {
// //               status = "PENDING";
// //               statusLabel = "Pending ERP Review";
// //             }
// //           } else if (allowed.has(s.key)) {
// //             status = "APPROVED";
// //             statusLabel = "Approved for Duty";
// //           } else if (selected.has(s.key)) {
// //             status = "PENDING";
// //             statusLabel = "Pending ERP Review";
// //           }

// //           return {
// //             ...s,
// //             status,
// //             statusLabel,
// //           };
// //         });

// //         setServices(mappedList);

// //         // Pre-select the first approved service if none chosen
// //         const firstApproved = mappedList.find((s) => s.status === "APPROVED");
// //         if (firstApproved) {
// //           setSelectedServiceKey(firstApproved.key);
// //         }
// //       } catch (err) {
// //         console.error("Error loading captain services:", err);
// //       } finally {
// //         setLoading(false);
// //       }
// //     });

// //     return () => unsub();
// //   }, [router]);

// //   const handleLaunchService = (service: ServiceRegistrationItem) => {
// //     setWarningMessage(null);

// //     // Rule: Active order check before switching
// //     if (activeOrderId) {
// //       setWarningMessage(
// //         "You currently have an ongoing trip/order in progress. Please complete or safely conclude the active order before switching to another service."
// //       );
// //       return;
// //     }

// //     if (service.status !== "APPROVED") {
// //       setWarningMessage(
// //         `This service is currently ${service.statusLabel}. Only ERP-approved services can be launched for work.`
// //       );
// //       return;
// //     }

// //     // Save active working service in session/local storage
// //     if (typeof window !== "undefined") {
// //       localStorage.setItem("ju_working_service", service.key);
// //     }

// //     router.push(service.route);
// //   };

// //   const registeredServices = services.filter((s) => s.status !== "NOT_REGISTERED");
// //   const availableToAdd = services.filter((s) => s.status === "NOT_REGISTERED");

// //   if (loading) {
// //     return (
// //       <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 px-4 text-center">
// //         <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
// //         <p className="mt-4 text-sm font-bold text-slate-200">
// //           Loading your verified Captain services…
// //         </p>
// //       </div>
// //     );
// //   }

// //   return (
// //     <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-blue-950 pb-16 text-white">
// //       {/* Top Bar */}
// //       <header className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/80 backdrop-blur-md px-4 py-3.5">
// //         <div className="mx-auto flex max-w-lg items-center justify-between">
// //           <div className="flex items-center gap-2.5">
// //             <img
// //               src="/logo.png"
// //               alt="JUOne"
// //               className="h-8 w-8 rounded-xl object-cover ring-1 ring-white/20"
// //             />
// //             <div>
// //               <p className="text-[10px] font-bold uppercase tracking-wider text-blue-400">
// //                 Captain Partner Account
// //               </p>
// //               <h2 className="text-xs font-black text-white">
// //                 {captainName} • {captainId.replace("CAP_", "")}
// //               </h2>
// //             </div>
// //           </div>

// //           <button
// //             type="button"
// //             onClick={async () => {
// //               await signOut(auth);
// //               router.replace("/login");
// //             }}
// //             className="rounded-xl border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold text-slate-300 hover:bg-white/10 transition"
// //           >
// //             Sign Out
// //           </button>
// //         </div>
// //       </header>

// //       <main className="mx-auto max-w-lg px-4 pt-6 space-y-6">
// //         {/* Header & Subtitle */}
// //         <div>
// //           <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-[11px] font-bold text-blue-300 border border-blue-500/30 mb-2">
// //             <span>✨</span>
// //             <span>One Account • Multi-Service Mobility</span>
// //           </div>
// //           <h1 className="text-2xl font-black tracking-tight text-white">
// //             Choose Your Service
// //           </h1>
// //           <p className="mt-1 text-xs text-slate-300 font-medium leading-relaxed">
// //             Select the service you want to work with today. You can switch between your approved services at any time from your dashboard.
// //           </p>
// //         </div>

// //         {/* Warning if active order exists */}
// //         {warningMessage && (
// //           <div className="rounded-2xl border border-amber-500/40 bg-amber-950/40 p-4 text-xs font-semibold text-amber-200 leading-relaxed shadow-lg flex items-start gap-3">
// //             <span className="text-lg shrink-0">⚠️</span>
// //             <div>{warningMessage}</div>
// //           </div>
// //         )}

// //         {/* Registered Services Section */}
// //         <section className="space-y-3">
// //           <div className="flex items-center justify-between">
// //             <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
// //               Your Registered Services ({registeredServices.length})
// //             </h2>
// //             <span className="text-[10px] text-blue-300 font-bold">
// //               Select one to begin duty
// //             </span>
// //           </div>

// //           {registeredServices.length === 0 ? (
// //             <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center space-y-3">
// //               <span className="text-3xl">📝</span>
// //               <p className="text-sm font-bold text-white">
// //                 No active service registrations found.
// //               </p>
// //               <p className="text-xs text-slate-400">
// //                 Enroll in your first service to start receiving partner requests.
// //               </p>
// //               <Link
// //                 href="/register/captain"
// //                 className="inline-block rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white shadow-md hover:bg-blue-700"
// //               >
// //                 Register for Services →
// //               </Link>
// //             </div>
// //           ) : (
// //             <div className="space-y-3">
// //               {registeredServices.map((service) => {
// //                 const isApproved = service.status === "APPROVED";
// //                 const isSelected = selectedServiceKey === service.key;

// //                 return (
// //                   <div
// //                     key={service.key}
// //                     onClick={() => {
// //                       setSelectedServiceKey(service.key);
// //                     }}
// //                     className={`relative rounded-3xl border transition-all p-4.5 cursor-pointer ${isSelected
// //                         ? "border-blue-500 bg-white/10 ring-2 ring-blue-500/50 shadow-xl shadow-blue-900/20"
// //                         : "border-white/10 bg-white/5 hover:bg-white/[0.08]"
// //                       }`}
// //                   >
// //                     <div className="flex items-start justify-between gap-3">
// //                       <div className="flex items-center gap-3">
// //                         <div
// //                           className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${service.gradient} text-2xl shadow-md shrink-0`}
// //                         >
// //                           {service.icon}
// //                         </div>
// //                         <div>
// //                           <div className="flex items-center gap-2">
// //                             <h3 className="text-base font-black text-white">
// //                               {service.name}
// //                             </h3>
// //                             <span className="text-[10px] font-semibold text-slate-400">
// //                               • {service.category}
// //                             </span>
// //                           </div>
// //                           <p className="mt-0.5 text-xs text-slate-300 font-medium leading-relaxed">
// //                             {service.description}
// //                           </p>

// //                           {service.subcategories && (
// //                             <div className="mt-2 flex flex-wrap gap-1.5">
// //                               {service.subcategories.map((sub) => (
// //                                 <span
// //                                   key={sub}
// //                                   className="rounded-lg bg-blue-500/20 border border-blue-400/30 px-2 py-0.5 text-[10px] font-bold text-blue-200"
// //                                 >
// //                                   ✓ {sub}
// //                                 </span>
// //                               ))}
// //                             </div>
// //                           )}
// //                         </div>
// //                       </div>

// //                       {/* Radio indicator */}
// //                       <div className="shrink-0 mt-1">
// //                         <div
// //                           className={`h-5 w-5 rounded-full border-2 flex items-center justify-center transition ${isSelected
// //                               ? "border-blue-400 bg-blue-500"
// //                               : "border-slate-500 bg-transparent"
// //                             }`}
// //                         >
// //                           {isSelected && (
// //                             <div className="h-2 w-2 rounded-full bg-white" />
// //                           )}
// //                         </div>
// //                       </div>
// //                     </div>

// //                     {/* Metadata & Status Bar */}
// //                     <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
// //                       <div className="flex items-center gap-2 text-[11px] text-slate-400">
// //                         <span>🚘</span>
// //                         <span>{service.vehicleEligibility}</span>
// //                       </div>

// //                       <div>
// //                         {isApproved ? (
// //                           <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[11px] font-bold text-emerald-300 border border-emerald-500/30">
// //                             <span>✓</span>
// //                             <span>Approved for Work</span>
// //                           </span>
// //                         ) : service.status === "PENDING" ? (
// //                           <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-300 border border-amber-500/30">
// //                             <span>⏳</span>
// //                             <span>Pending ERP Review</span>
// //                           </span>
// //                         ) : service.status === "SUSPENDED" ? (
// //                           <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[11px] font-bold text-rose-300 border border-rose-500/30">
// //                             <span>⛔</span>
// //                             <span>Suspended</span>
// //                           </span>
// //                         ) : (
// //                           <span className="inline-flex items-center gap-1 rounded-full bg-slate-500/20 px-2.5 py-0.5 text-[11px] font-bold text-slate-400 border border-slate-500/30">
// //                             <span>✕</span>
// //                             <span>{service.statusLabel}</span>
// //                           </span>
// //                         )}
// //                       </div>
// //                     </div>

// //                     {/* Action Button */}
// //                     <div className="mt-3.5 pt-1">
// //                       {isApproved ? (
// //                         <button
// //                           type="button"
// //                           onClick={(e) => {
// //                             e.stopPropagation();
// //                             handleLaunchService(service);
// //                           }}
// //                           className="w-full rounded-2xl bg-linear-to-r from-blue-600 via-indigo-600 to-blue-700 py-3 text-xs font-black text-white shadow-md shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 active:scale-[0.99] transition flex items-center justify-center gap-2"
// //                         >
// //                           <span>Launch {service.name} Dashboard</span>
// //                           <span>→</span>
// //                         </button>
// //                       ) : (
// //                         <button
// //                           type="button"
// //                           disabled
// //                           className="w-full rounded-2xl border border-white/10 bg-white/5 py-2.5 text-xs font-bold text-slate-400 cursor-not-allowed opacity-75"
// //                         >
// //                           Unavailable • {service.statusLabel}
// //                         </button>
// //                       )}
// //                     </div>
// //                   </div>
// //                 );
// //               })}
// //             </div>
// //           )}
// //         </section>

// //         {/* Available Services to Add */}
// //         {availableToAdd.length > 0 && (
// //           <section className="space-y-3 pt-2">
// //             <div className="flex items-center justify-between">
// //               <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
// //                 Expand Your Earnings • Additional Services ({availableToAdd.length})
// //               </h2>
// //             </div>
// //             <p className="text-[11px] text-slate-400">
// //               Add more JUOne services to your verified account without creating new logins.
// //             </p>

// //             <div className="grid grid-cols-1 gap-2.5">
// //               {availableToAdd.map((service) => (
// //                 <div
// //                   key={service.key}
// //                   className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 flex items-center justify-between gap-3"
// //                 >
// //                   <div className="flex items-center gap-3">
// //                     <span className="text-2xl">{service.icon}</span>
// //                     <div>
// //                       <h4 className="text-xs font-extrabold text-white">
// //                         {service.name}
// //                       </h4>
// //                       <p className="text-[10px] text-slate-400 line-clamp-1">
// //                         {service.description}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <Link
// //                     href={`/register/captain?addService=${service.key}`}
// //                     className="shrink-0 rounded-xl bg-white/10 px-3 py-1.5 text-[11px] font-bold text-blue-300 hover:bg-white/20 transition flex items-center gap-1 border border-white/10"
// //                   >
// //                     <span>+ Enroll</span>
// //                   </Link>
// //                 </div>
// //               ))}
// //             </div>
// //           </section>
// //         )}
// //       </main>
// //     </div>
// //   );
// // }






















// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { doc, onSnapshot } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { useCaptainUid } from "@/hooks/useActiveTrip";
// import {
//   SERVICE_HOME,
//   SERVICE_LABEL,
//   isServiceAllowed,
//   normalizeService,
//   type Service,
// } from "@/lib/service-vehicle-map";
// import { formatPaise } from "@/utils/currency";

// const SERVICE_ICONS: Record<string, string> = {
//   JURIDE: "🚗",
//   JURENTALS: "🚙",
//   JUPACKERS: "📦",
//   JULOGISTICS: "🚚",
// };

// const SERVICE_DESCRIPTIONS: Record<string, string> = {
//   JURIDE: "Accept ride requests and earn.",
//   JURENTALS: "Drive for rentals and long trips.",
//   JUPACKERS: "Help customers with packing and moving.",
//   JULOGISTICS: "Move goods and handle logistics orders.",
// };

// export default function SelectServicePage() {
//   const router = useRouter();
//   const uid = useCaptainUid();

//   const [c, setC] = useState<Record<string, any> | null | undefined>(
//     undefined
//   );

//   useEffect(() => {
//     if (!uid) return;

//     return onSnapshot(
//       doc(db, "captains", uid),
//       (s) => setC(s.data() ?? null)
//     );
//   }, [uid]);

//   useEffect(() => {
//     if (c === undefined) return;

//     if (!c || c.verificationStatus === "DRAFT") {
//       router.replace("/register/captain");
//     } else if (c.verificationStatus !== "ACTIVE") {
//       router.replace("/verification");
//     }
//   }, [c, router]);

//   if (!c || c.verificationStatus !== "ACTIVE") {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5">
//         <div className="text-center">
//           <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#F47B20]/20 border-t-[#F47B20]" />
//           <p className="text-sm font-semibold text-[#77716B]">
//             Loading your services...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   // Only ERP-approved services allowed for this vehicle are displayed.
//   const services = ((c.approvedServices ?? []) as string[])
//     .map(normalizeService)
//     .filter(
//       (s): s is Service =>
//         !!s &&
//         isServiceAllowed(
//           {
//             onboardingMode: c.onboardingMode,
//             vehicleClass: c.vehicleClass,
//           },
//           s
//         )
//     );

//   const isBlocked = c.accountBlockStatus === "BLOCKED_DUE";

//   return (
//     <main className="min-h-screen w-full overflow-x-hidden bg-[#FFFAF6] px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
//       <div className="w-full space-y-7 sm:space-y-8">

//         {/* BRAND HEADER */}
//         <header className="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-4 shadow-sm sm:px-6 sm:py-5 lg:px-7">
//           <div className="flex items-center gap-3">
//             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
//               <img
//                 src="/logo.png"
//                 alt="JUOne Captain"
//                 className="h-full w-full object-contain"
//               />
//             </div>

//             <div>
//               <h2 className="text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl">
//                 JUOne Captain
//               </h2>
//               <p className="mt-0.5 text-xs font-medium text-[#78716C] sm:text-sm">
//                 One Partner App. Many Services.
//               </p>
//             </div>
//           </div>

//           <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold text-green-700 sm:text-sm">
//             <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
//             Verified Captain
//           </span>
//         </header>

//         {/* NAVY BLUE HERO */}
//         <section className="relative isolate w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#102945] via-[#193653] to-[#254967] px-6 py-8 shadow-[0_12px_32px_rgba(20,43,73,0.13)] sm:rounded-[28px] sm:px-9 sm:py-10 lg:px-12 lg:py-12">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full bg-[#F47B20]/15 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-28 right-1/4 -z-10 h-64 w-64 rounded-full bg-[#3B82A0]/20 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
//             <div className="max-w-3xl">
//               <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-orange-100 sm:text-xs">
//                 <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//                 Working Services
//               </span>

//               <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
//                 Choose Your{" "}
//                 <span className="text-[#FF8A32]">Service</span>
//               </h1>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7 lg:text-lg">
//                 Select the service you want to work with. Your ERP-approved
//                 services are available below.
//               </p>

//               <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
//             </div>

//             <div className="flex shrink-0 items-center justify-center self-center sm:pr-4">
//               <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 text-6xl shadow-xl backdrop-blur-sm sm:h-36 sm:w-36 sm:text-7xl lg:h-40 lg:w-40">
//                 <div className="absolute inset-0 rounded-[28px] bg-[#F47B20]/10 blur-xl" />
//                 <span className="relative">🚘</span>
//               </div>
//             </div>
//           </div>

//           <div className="pointer-events-none absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//         </section>

//         {/* DUES WARNING */}
//         {isBlocked && (
//           <section className="flex items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-2xl">
//               ⚠️
//             </div>

//             <div className="min-w-0">
//               <h3 className="text-base font-extrabold text-red-700">
//                 Account Temporarily Restricted
//               </h3>

//               <p className="mt-1 text-sm leading-6 text-red-700">
//                 New orders are paused. Your outstanding dues are{" "}
//                 <strong>{formatPaise(c.duePaise)}</strong>. Clear your
//                 dues to go online.
//               </p>
//             </div>
//           </section>
//         )}

//         {/* AVAILABLE SERVICES */}
//         <section className="w-full">
//           <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
//             <div>
//               <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
//                 YOUR ACCOUNT
//               </p>

//               <h2 className="mt-1 text-2xl font-black tracking-tight text-[#142B49] sm:text-3xl">
//                 Available Services
//               </h2>

//               <p className="mt-1 text-sm text-[#78716C] sm:text-base">
//                 Select a service to open your dashboard.
//               </p>
//             </div>

//             <span className="inline-flex items-center gap-2 rounded-full border border-[#F5D6BF] bg-[#FFF0E2] px-4 py-2 text-sm font-extrabold text-[#C65C13]">
//               <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
//               {services.length} Available
//             </span>
//           </div>

//           {services.length === 0 ? (
//             <div className="rounded-3xl border border-dashed border-[#E8D9CC] bg-white px-5 py-12 text-center shadow-sm">
//               <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E2] text-3xl">
//                 🛠️
//               </div>

//               <h3 className="font-extrabold text-[#142B49]">
//                 No Services Available
//               </h3>

//               <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#78716C]">
//                 The ERP team hasn't approved any services for your
//                 account yet. Please contact support for assistance.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => router.push("/support")}
//                 className="mt-5 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105"
//               >
//                 Contact Support
//               </button>
//             </div>
//           ) : (
//             <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:gap-6">
//               {services.map((s) => (
//                 <button
//                   key={s}
//                   type="button"
//                   disabled={isBlocked}
//                   onClick={() =>
//                     router.push(`${SERVICE_HOME[s]}?service=${s}`)
//                   }
//                   className="group relative flex min-h-[155px] w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-4 text-left shadow-[0_3px_12px_rgba(20,43,73,0.035)] transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-[0_12px_28px_rgba(244,123,32,0.11)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:min-h-[165px] sm:gap-5 sm:p-6 lg:p-7"
//                 >
//                   <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-[#F47B20] transition-all duration-300 group-hover:w-full" />

//                   <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47B20] to-[#D96510] text-3xl text-white shadow-md shadow-orange-200/40 transition duration-200 group-hover:scale-105 sm:h-[76px] sm:w-[76px] sm:text-4xl">
//                     {SERVICE_ICONS[s] ?? "🚘"}
//                   </div>

//                   <div className="min-w-0 flex-1">
//                     <h3 className="text-base font-extrabold tracking-tight text-[#142B49] transition group-hover:text-[#D96510] sm:text-lg">
//                       {SERVICE_LABEL[s]}
//                     </h3>

//                     <p className="mt-2 text-xs leading-5 text-[#78716C] sm:text-sm">
//                       {SERVICE_DESCRIPTIONS[s] ?? "Tap to continue."}
//                     </p>

//                     {isBlocked && (
//                       <p className="mt-1 text-xs font-semibold text-red-600">
//                         Clear dues to select
//                       </p>
//                     )}

//                     <p className="mt-3 text-xs font-extrabold text-[#C66A19]">
//                       Open Dashboard →
//                     </p>
//                   </div>

//                   <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0E2] text-xl font-bold text-[#D96510] transition group-hover:bg-[#F47B20] group-hover:text-white sm:h-11 sm:w-11">
//                     →
//                   </span>
//                 </button>
//               ))}
//             </div>
//           )}
//         </section>

//         {/* FOOTER */}
//         <footer className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-5 text-center shadow-sm sm:flex-row sm:py-6">
//           <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E2] text-xl">
//             🔒
//           </span>

//           <div className="text-center sm:border-l sm:border-[#EAE1DA] sm:pl-5 sm:text-left">
//             <p className="text-sm font-extrabold text-[#142B49]">
//               Your services, your opportunities.
//             </p>
//             <p className="mt-1 text-xs leading-5 text-[#78716C] sm:text-sm">
//               Only services approved for your account and vehicle are shown here.
//             </p>
//           </div>
//         </footer>

//       </div>
//     </main>
//   );
// }














"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useCaptainUid } from "@/hooks/useActiveTrip";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";
import {
  SERVICE_HOME,
  normalizeService,
  isServiceAllowed,
  type Service,
} from "@/lib/service-vehicle-map";
import { formatPaise } from "@/utils/currency";

const SERVICE_ICONS: Record<string, string> = {
  JURIDE: "🚗",
  JURENTALS: "🚙",
  JUPACKERS: "📦",
  JULOGISTICS: "🚚",
};

const SERVICE_TITLE_KEYS: Record<string, TranslationKey> = {
  JURIDE: "selectServiceJuRide",
  JURENTALS: "selectServiceJuRentals",
  JUPACKERS: "selectServiceJuPackers",
  JULOGISTICS: "selectServiceJuLogistics",
};

const SERVICE_DESCRIPTION_KEYS: Record<string, TranslationKey> = {
  JURIDE: "selectServiceJuRideDescription",
  JURENTALS: "selectServiceJuRentalsDescription",
  JUPACKERS: "selectServiceJuPackersDescription",
  JULOGISTICS: "selectServiceJuLogisticsDescription",
};

export default function SelectServicePage() {
  const router = useRouter();
  const uid = useCaptainUid();
  const { t } = useLanguage();

  const [c, setC] = useState<Record<string, any> | null | undefined>(
    undefined
  );

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(doc(db, "captains", uid), (s) => {
      setC(s.data() ?? null);
    });
  }, [uid]);

  useEffect(() => {
    if (c === undefined) return;

    if (!c || c.verificationStatus === "DRAFT") {
      router.replace("/register/captain");
    } else if (c.verificationStatus !== "ACTIVE") {
      router.replace("/verification");
    }
  }, [c, router]);

  if (!c || c.verificationStatus !== "ACTIVE") {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5">
        <div className="text-center">
          <div className="mx-auto mb-3 h-10 w-10 animate-spin rounded-full border-4 border-[#F47B20]/20 border-t-[#F47B20]" />
          <p className="text-sm font-semibold text-[#77716B]">
            {t("selectServiceLoading")}
          </p>
        </div>
      </main>
    );
  }

  // Only ERP-approved services allowed for this vehicle are displayed.
  const services = ((c.approvedServices ?? []) as string[])
    .map(normalizeService)
    .filter(
      (s): s is Service =>
        !!s &&
        isServiceAllowed(
          {
            onboardingMode: c.onboardingMode,
            vehicleClass: c.vehicleClass,
          },
          s
        )
    );

  const isBlocked = c.accountBlockStatus === "BLOCKED_DUE";

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#FFFAF6] px-3 py-4 sm:px-5 sm:py-6 lg:px-7 lg:py-7">
      <div className="w-full space-y-7 sm:space-y-8">
        {/* BRAND HEADER */}
        <header className="flex w-full flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-4 shadow-sm sm:px-6 sm:py-5 lg:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-sm">
              <img
                src="/logo.png"
                alt={t("selectServiceLogoAlt")}
                className="h-full w-full object-contain"
              />
            </div>

            <div>
              <h2 className="text-lg font-extrabold tracking-tight text-[#142B49] sm:text-xl">
                JUOne Captain
              </h2>
              <p className="mt-0.5 text-xs font-medium text-[#78716C] sm:text-sm">
                {t("selectServiceTagline")}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-bold text-green-700 sm:text-sm">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            {t("selectServiceVerifiedCaptain")}
          </span>
        </header>

        {/* NAVY BLUE HERO */}
        <section className="relative isolate w-full overflow-hidden rounded-[24px] bg-gradient-to-br from-[#102945] via-[#193653] to-[#254967] px-6 py-8 shadow-[0_12px_32px_rgba(20,43,73,0.13)] sm:rounded-[28px] sm:px-9 sm:py-10 lg:px-12 lg:py-12">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-72 w-72 rounded-full bg-[#F47B20]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 right-1/4 -z-10 h-64 w-64 rounded-full bg-[#3B82A0]/20 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-7 sm:flex-row sm:items-center">
            <div className="max-w-3xl">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[0.15em] text-orange-100 sm:text-xs">
                <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
                {t("selectServiceWorkingServices")}
              </span>

              <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t("selectServiceChooseYour")}{" "}
                <span className="text-[#FF8A32]">
                  {t("selectServiceService")}
                </span>
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7 lg:text-lg">
                {t("selectServiceHeroDescription")}
              </p>

              <div className="mt-6 h-1.5 w-20 rounded-full bg-[#F47B20]" />
            </div>

            <div className="flex shrink-0 items-center justify-center self-center sm:pr-4">
              <div className="relative flex h-28 w-28 items-center justify-center rounded-[28px] border border-white/10 bg-white/10 text-6xl shadow-xl backdrop-blur-sm sm:h-36 sm:w-36 sm:text-7xl lg:h-40 lg:w-40">
                <div className="absolute inset-0 rounded-[28px] bg-[#F47B20]/10 blur-xl" />
                <span className="relative">🚘</span>
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-0 left-0 h-2 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
        </section>

        {/* DUES WARNING */}
        {isBlocked && (
          <section className="flex items-start gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-100 text-2xl">
              ⚠️
            </div>

            <div className="min-w-0">
              <h3 className="text-base font-extrabold text-red-700">
                {t("selectServiceAccountRestricted")}
              </h3>

              <p className="mt-1 text-sm leading-6 text-red-700">
                {t("selectServiceOrdersPaused")}{" "}
                {t("selectServiceOutstandingDues")}{" "}
                <strong>{formatPaise(c.duePaise)}</strong>.{" "}
                {t("selectServiceClearDuesToOnline")}
              </p>
            </div>
          </section>
        )}

        {/* AVAILABLE SERVICES */}
        <section className="w-full">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#D96510]">
                {t("selectServiceYourAccount")}
              </p>

              <h2 className="mt-1 text-2xl font-black tracking-tight text-[#142B49] sm:text-3xl">
                {t("selectServiceAvailableServices")}
              </h2>

              <p className="mt-1 text-sm text-[#78716C] sm:text-base">
                {t("selectServiceDashboardDescription")}
              </p>
            </div>

            <span className="inline-flex items-center gap-2 rounded-full border border-[#F5D6BF] bg-[#FFF0E2] px-4 py-2 text-sm font-extrabold text-[#C65C13]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F47B20]" />
              {services.length} {t("selectServiceAvailable")}
            </span>
          </div>

          {services.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[#E8D9CC] bg-white px-5 py-12 text-center shadow-sm">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0E2] text-3xl">
                🛠️
              </div>

              <h3 className="font-extrabold text-[#142B49]">
                {t("selectServiceNoServices")}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#78716C]">
                {t("selectServiceNoServicesDescription")}
              </p>

              <button
                type="button"
                onClick={() => router.push("/support")}
                className="mt-5 rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-200/40 transition hover:brightness-105"
              >
                {t("selectServiceContactSupport")}
              </button>
            </div>
          ) : (
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:gap-6">
              {services.map((s) => (
                <button
                  key={s}
                  type="button"
                  disabled={isBlocked}
                  onClick={() =>
                    router.push(`${SERVICE_HOME[s]}?service=${s}`)
                  }
                  className="group relative flex min-h-[155px] w-full min-w-0 items-center gap-4 overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-4 text-left shadow-[0_3px_12px_rgba(20,43,73,0.035)] transition duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-[0_12px_28px_rgba(244,123,32,0.11)] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:min-h-[165px] sm:gap-5 sm:p-6 lg:p-7"
                >
                  <div className="pointer-events-none absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-[#F47B20] transition-all duration-300 group-hover:w-full" />

                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F47B20] to-[#D96510] text-3xl text-white shadow-md shadow-orange-200/40 transition duration-200 group-hover:scale-105 sm:h-[76px] sm:w-[76px] sm:text-4xl">
                    {SERVICE_ICONS[s] ?? "🚘"}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-extrabold tracking-tight text-[#142B49] transition group-hover:text-[#D96510] sm:text-lg">
                      {SERVICE_TITLE_KEYS[s]
                        ? t(SERVICE_TITLE_KEYS[s])
                        : s}
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-[#78716C] sm:text-sm">
                      {SERVICE_DESCRIPTION_KEYS[s]
                        ? t(SERVICE_DESCRIPTION_KEYS[s])
                        : t("selectServiceTapToContinue")}
                    </p>

                    {isBlocked && (
                      <p className="mt-1 text-xs font-semibold text-red-600">
                        {t("selectServiceClearDuesToSelect")}
                      </p>
                    )}

                    <p className="mt-3 text-xs font-extrabold text-[#C66A19]">
                      {t("selectServiceOpenDashboard")} →
                    </p>
                  </div>

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF0E2] text-xl font-bold text-[#D96510] transition group-hover:bg-[#F47B20] group-hover:text-white sm:h-11 sm:w-11">
                    →
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>

        {/* FOOTER */}
        <footer className="flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-4 py-5 text-center shadow-sm sm:flex-row sm:py-6">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E2] text-xl">
            🔒
          </span>

          <div className="text-center sm:border-l sm:border-[#EAE1DA] sm:pl-5 sm:text-left">
            <p className="text-sm font-extrabold text-[#142B49]">
              {t("selectServiceFooterTitle")}
            </p>
            <p className="mt-1 text-xs leading-5 text-[#78716C] sm:text-sm">
              {t("selectServiceFooterDescription")}
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}