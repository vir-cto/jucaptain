// // // // "use client";
// // // // import { FormEvent, useEffect, useState } from "react";
// // // // import { collection, doc, getDoc, onSnapshot, query, where } from "firebase/firestore";
// // // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // // import { app, auth, db } from "@/lib/firebase";
// // // // import { onAuthStateChanged } from "firebase/auth";
// // // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // // import { formatPaise } from "@/utils/currency";

// // // // const COLLECTION = "logistics_categories";
// // // // const MODULE_KEY = "LOGISTICS";

// // // // export default function FleetPage() {
// // // //   const [uid, setUid] = useState("");
// // // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // // //   const [categoryId, setCategoryId] = useState("");
// // // //   const [title, setTitle] = useState("");
// // // //   const [number, setNumber] = useState("");
// // // //   const [price, setPrice] = useState("");
// // // //   const [withCrew, setWithCrew] = useState(false);
// // // //   const [withoutCrew, setWithoutCrew] = useState(true);
// // // //   const [rows, setRows] = useState<{ id: string; title: string; pricePaise: number }[]>([]);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);
// // // //   useEffect(() => {
// // // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // // //       const row = (snap.data()?.byModule ?? {})[MODULE_KEY] ?? {};
// // // //       setMoney({ commissionPercent: Number(row.commissionPercent ?? 0), platformFeePaise: Number(row.platformFeePaise ?? 0), gstPercent: Number(row.gstPercent ?? 0) });
// // // //     });
// // // //     return onSnapshot(query(collection(db, COLLECTION), where("status", "==", "ACTIVE")), (snap) => {
// // // //       setCategories(snap.docs.map((d) => ({ id: d.id, name: String(d.data().name ?? d.id) })));
// // // //     });
// // // //   }, []);
// // // //   useEffect(() => {
// // // //     if (!uid) return;
// // // //     return onSnapshot(query(collection(db, "captain_vehicles"), where("captainId", "==", uid)), (snap) => {
// // // //       setRows(snap.docs.map((d) => ({ id: d.id, title: String(d.data().title ?? d.data().model ?? ""), pricePaise: Number(d.data().pricePaise ?? 0) })));
// // // //     });
// // // //   }, [uid]);

// // // //   async function save(event: FormEvent) {
// // // //     event.preventDefault();
// // // //     if (!money) return setError("ERP has not set commission for this module.");
// // // //     if (!categories.length) return setError("ERP has not added categories yet.");
// // // //     setError("");
// // // //     await httpsCallable(getFunctions(app, "asia-south1"), "addCompanyListing")({
// // // //       categoryId, title, registrationNumber: number, priceRupees: Number(price), withCrew, withoutCrew, vehicleClass: "CAB_NON_AC",
// // // //     });
// // // //     setTitle(""); setPrice(""); setNumber("");
// // // //   }

// // // //   const preview = money && Number(price) > 0 ? quote(Math.round(Number(price) * 100), money) : null;
// // // //   return (
// // // //     <form onSubmit={save} className="mx-auto max-w-md space-y-3 p-4">
// // // //       <h1 className="text-xl font-semibold">Vehicles</h1>
// // // //       <p className="text-sm text-gray-500">Categories come from ERP. Your price is per day. Commission, platform fee, and GST are added from ERP.</p>
// // // //       {error && <p className="text-sm text-red-600">{error}</p>}
// // // //       <select className="w-full rounded-lg border px-3 py-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
// // // //         <option value="">Category</option>
// // // //         {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// // // //       </select>
// // // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Model" value={title} onChange={(e) => setTitle(e.target.value)} required />
// // // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Vehicle number" value={number} onChange={(e) => setNumber(e.target.value)} required />
// // // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Your price, rupees" value={price} onChange={(e) => setPrice(e.target.value)} required />
// // // //       <label className="block text-sm"><input type="checkbox" checked={withCrew} onChange={(e) => setWithCrew(e.target.checked)} /> With driver</label>
// // // //       <label className="block text-sm"><input type="checkbox" checked={withoutCrew} onChange={(e) => setWithoutCrew(e.target.checked)} /> Without driver</label>
// // // //       {preview && <p className="rounded-lg bg-gray-50 p-3 text-sm">User pays {formatPaise(preview.userPaysPaise)}. You earn {formatPaise(preview.youEarnPaise)}.</p>}
// // // //       <button className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white">Add vehicle</button>
// // // //       <ul className="text-sm">{rows.map((row) => <li key={row.id}>{row.title} · {formatPaise(row.pricePaise)}</li>)}</ul>
// // // //     </form>
// // // //   );
// // // // }









// // // // "use client";

// // // // import { FormEvent, useEffect, useState } from "react";
// // // // import {
// // // //   collection,
// // // //   doc,
// // // //   getDoc,
// // // //   onSnapshot,
// // // //   query,
// // // //   setDoc,
// // // //   where,
// // // // } from "firebase/firestore";
// // // // import { auth, db } from "@/lib/firebase";
// // // // import { onAuthStateChanged } from "firebase/auth";
// // // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // // import { formatPaise } from "@/utils/currency";

// // // // const COLLECTION = "logistics_categories";
// // // // const MODULE_KEY = "LOGISTICS";

// // // // export default function FleetPage() {
// // // //   const [uid, setUid] = useState("");
// // // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // // //   const [categoryId, setCategoryId] = useState("");
// // // //   const [title, setTitle] = useState("");
// // // //   const [number, setNumber] = useState("");
// // // //   const [price, setPrice] = useState("");
// // // //   const [withCrew, setWithCrew] = useState(false);
// // // //   const [withoutCrew, setWithoutCrew] = useState(true);
// // // //   const [rows, setRows] = useState<
// // // //     { id: string; title: string; pricePaise: number }[]
// // // //   >([]);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);

// // // //   useEffect(() => {
// // // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // // //       const row = (snap.data()?.byModule ?? {})[MODULE_KEY] ?? {};
// // // //       setMoney({
// // // //         commissionPercent: Number(row.commissionPercent ?? 0),
// // // //         platformFeePaise: Number(row.platformFeePaise ?? 0),
// // // //         gstPercent: Number(row.gstPercent ?? 0),
// // // //       });
// // // //     });

// // // //     return onSnapshot(
// // // //       query(collection(db, COLLECTION), where("status", "==", "ACTIVE")),
// // // //       (snap) => {
// // // //         setCategories(
// // // //           snap.docs.map((d) => ({
// // // //             id: d.id,
// // // //             name: String(d.data().name ?? d.id),
// // // //           }))
// // // //         );
// // // //       }
// // // //     );
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (!uid) return;

// // // //     return onSnapshot(
// // // //       query(collection(db, "captain_vehicles"), where("captainId", "==", uid)),
// // // //       (snap) => {
// // // //         setRows(
// // // //           snap.docs.map((d) => ({
// // // //             id: d.id,
// // // //             title: String(d.data().title ?? d.data().model ?? ""),
// // // //             pricePaise: Number(d.data().pricePaise ?? 0),
// // // //           }))
// // // //         );
// // // //       }
// // // //     );
// // // //   }, [uid]);

// // // //   async function save(event: FormEvent) {
// // // //     event.preventDefault();

// // // //     if (!uid) return setError("Sign in first.");
// // // //     if (!money) return setError("ERP has not set commission for this module.");
// // // //     if (!categories.length) return setError("ERP has not added categories yet.");

// // // //     setError("");

// // // //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// // // //       captainId: uid,
// // // //       categoryId,
// // // //       title,
// // // //       pricePaise: Math.round(Number(price) * 100),
// // // //       registrationNumber: number.toUpperCase(),
// // // //       withDriver: withCrew,
// // // //       selfDrive: withoutCrew,
// // // //       ownerMode: MODULE_KEY,
// // // //       reviewStatus: "SUBMITTED",
// // // //       availability: "AVAILABLE",
// // // //     });

// // // //     setTitle("");
// // // //     setPrice("");
// // // //     setNumber("");
// // // //   }

// // // //   const preview =
// // // //     money && Number(price) > 0
// // // //       ? quote(Math.round(Number(price) * 100), money)
// // // //       : null;

// // // //   return (
// // // //     <main className="min-h-screen bg-[#FFFAF6] px-4 py-5 pb-12">
// // // //       <div className="mx-auto max-w-xl space-y-5">
// // // //         {/* Header */}
// // // //         <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40">
// // // //           <div className="flex items-center justify-between gap-3">
// // // //             <div>
// // // //               <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
// // // //                 JU Captain
// // // //               </p>

// // // //               <h1 className="mt-1 text-2xl font-black tracking-tight">
// // // //                 My Fleet
// // // //               </h1>

// // // //               <p className="mt-2 max-w-xs text-sm leading-5 text-orange-50">
// // // //                 Add your vehicle details and manage your logistics fleet.
// // // //               </p>
// // // //             </div>

// // // //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl">
// // // //               🚚
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Vehicle form */}
// // // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // // //           <div className="mb-5">
// // // //             <h2 className="text-base font-extrabold text-[#242424]">
// // // //               Add a vehicle
// // // //             </h2>

// // // //             <p className="mt-1 text-xs leading-5 text-[#777777]">
// // // //               Categories come from ERP. Your price is per day. Commission,
// // // //               platform fee, and GST are added from ERP.
// // // //             </p>
// // // //           </div>

// // // //           {error && (
// // // //             <div
// // // //               className="mb-4 rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-sm font-medium text-red-700"
// // // //             >
// // // //               {error}
// // // //             </div>
// // // //           )}

// // // //           <div className="space-y-4">
// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Vehicle category
// // // //               </label>

// // // //               <select
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 value={categoryId}
// // // //                 onChange={(e) => setCategoryId(e.target.value)}
// // // //                 required
// // // //               >
// // // //                 <option value="">Select category</option>
// // // //                 {categories.map((c) => (
// // // //                   <option key={c.id} value={c.id}>
// // // //                     {c.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Vehicle model
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter vehicle model"
// // // //                 value={title}
// // // //                 onChange={(e) => setTitle(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Registration number
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm uppercase text-[#242424] outline-none transition placeholder:normal-case placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter vehicle number"
// // // //                 value={number}
// // // //                 onChange={(e) => setNumber(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Your price per day (₹)
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter your price in rupees"
// // // //                 value={price}
// // // //                 onChange={(e) => setPrice(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             {/* Driver options */}
// // // //             <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// // // //               <p className="mb-3 text-sm font-bold text-[#242424]">
// // // //                 Driver availability
// // // //               </p>

// // // //               <div className="space-y-3">
// // // //                 <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#444]">
// // // //                   <input
// // // //                     type="checkbox"
// // // //                     className="h-4 w-4 accent-[#F47B20]"
// // // //                     checked={withCrew}
// // // //                     onChange={(e) => setWithCrew(e.target.checked)}
// // // //                   />
// // // //                   With driver
// // // //                 </label>

// // // //                 <label className="flex cursor-pointer items-center gap-3 text-sm font-medium text-[#444]">
// // // //                   <input
// // // //                     type="checkbox"
// // // //                     className="h-4 w-4 accent-[#F47B20]"
// // // //                     checked={withoutCrew}
// // // //                     onChange={(e) => setWithoutCrew(e.target.checked)}
// // // //                   />
// // // //                   Without driver
// // // //                 </label>
// // // //               </div>
// // // //             </div>

// // // //             {/* Price preview */}
// // // //             {preview && (
// // // //               <div className="rounded-2xl border border-orange-100 bg-[#FFF5EC] p-4">
// // // //                 <p className="text-sm font-bold text-[#242424]">
// // // //                   Price breakdown
// // // //                 </p>

// // // //                 <div className="mt-3 space-y-2">
// // // //                   <div className="flex items-center justify-between gap-3 text-sm">
// // // //                     <span className="text-[#777777]">User pays</span>
// // // //                     <span className="font-extrabold text-[#D96510]">
// // // //                       {formatPaise(preview.userPaysPaise)}
// // // //                     </span>
// // // //                   </div>

// // // //                   <div className="flex items-center justify-between gap-3 text-sm">
// // // //                     <span className="text-[#777777]">You earn</span>
// // // //                     <span className="font-extrabold text-emerald-700">
// // // //                       {formatPaise(preview.youEarnPaise)}
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             )}

// // // //             <button
// // // //               type="submit"
// // // //               className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
// // // //             >
// // // //               Add vehicle
// // // //             </button>
// // // //           </div>
// // // //         </section>

// // // //         {/* Existing vehicles */}
// // // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // // //           <div className="mb-4 flex items-center justify-between gap-3">
// // // //             <div>
// // // //               <h2 className="text-base font-extrabold text-[#242424]">
// // // //                 My vehicles
// // // //               </h2>

// // // //               <p className="mt-1 text-xs text-[#777777]">
// // // //                 Vehicles added to your fleet
// // // //               </p>
// // // //             </div>

// // // //             <span className="rounded-full bg-[#FFF2E8] px-3 py-1.5 text-xs font-bold text-[#D96510]">
// // // //               {rows.length} Vehicles
// // // //             </span>
// // // //           </div>

// // // //           {rows.length === 0 ? (
// // // //             <div className="rounded-xl bg-[#FFFAF6] px-4 py-7 text-center">
// // // //               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF2E8] text-2xl">
// // // //                 🚛
// // // //               </div>

// // // //               <p className="mt-3 text-sm font-bold text-[#242424]">
// // // //                 No vehicles added yet
// // // //               </p>

// // // //               <p className="mt-1 text-xs text-[#888]">
// // // //                 Your added vehicles will appear here.
// // // //               </p>
// // // //             </div>
// // // //           ) : (
// // // //             <ul className="space-y-3">
// // // //               {rows.map((row) => (
// // // //                 <li
// // // //                   key={row.id}
// // // //                   className="flex items-center justify-between gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3"
// // // //                 >
// // // //                   <div className="flex min-w-0 items-center gap-3">
// // // //                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
// // // //                       🚚
// // // //                     </div>

// // // //                     <p className="truncate text-sm font-bold text-[#242424]">
// // // //                       {row.title}
// // // //                     </p>
// // // //                   </div>

// // // //                   <p className="shrink-0 text-sm font-extrabold text-[#D96510]">
// // // //                     {formatPaise(row.pricePaise)}
// // // //                   </p>
// // // //                 </li>
// // // //               ))}
// // // //             </ul>
// // // //           )}
// // // //         </section>
// // // //       </div>
// // // //     </main>
// // // //   );
// // // // }















// // // // "use client";

// // // // import { FormEvent, useEffect, useState } from "react";
// // // // import {
// // // //   collection,
// // // //   doc,
// // // //   getDoc,
// // // //   onSnapshot,
// // // //   query,
// // // //   setDoc,
// // // //   where,
// // // // } from "firebase/firestore";
// // // // import { auth, db } from "@/lib/firebase";
// // // // import { onAuthStateChanged } from "firebase/auth";
// // // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // // import { formatPaise } from "@/utils/currency";

// // // // const COLLECTION = "logistics_categories";
// // // // const MODULE_KEY = "LOGISTICS";

// // // // export default function FleetPage() {
// // // //   const [uid, setUid] = useState("");
// // // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // // //   const [categoryId, setCategoryId] = useState("");
// // // //   const [title, setTitle] = useState("");
// // // //   const [number, setNumber] = useState("");
// // // //   const [price, setPrice] = useState("");
// // // //   const [perKm, setPerKm] = useState("");
// // // //   const [capacity, setCapacity] = useState("");
// // // //   const [rows, setRows] = useState<
// // // //     { id: string; title: string; pricePaise: number }[]
// // // //   >([]);
// // // //   const [error, setError] = useState("");

// // // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);

// // // //   useEffect(() => {
// // // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // // //       const row = (snap.data()?.byModule ?? {})[MODULE_KEY] ?? {};
// // // //       setMoney({
// // // //         commissionPercent: Number(row.commissionPercent ?? 0),
// // // //         platformFeePaise: Number(row.platformFeePaise ?? 0),
// // // //         gstPercent: Number(row.gstPercent ?? 0),
// // // //       });
// // // //     });

// // // //     return onSnapshot(
// // // //       query(collection(db, COLLECTION), where("status", "==", "ACTIVE")),
// // // //       (snap) => {
// // // //         setCategories(
// // // //           snap.docs.map((d) => ({
// // // //             id: d.id,
// // // //             name: String(d.data().name ?? d.id),
// // // //           }))
// // // //         );
// // // //       }
// // // //     );
// // // //   }, []);

// // // //   useEffect(() => {
// // // //     if (!uid) return;

// // // //     return onSnapshot(
// // // //       query(collection(db, "captain_vehicles"), where("captainId", "==", uid)),
// // // //       (snap) => {
// // // //         setRows(
// // // //           snap.docs.map((d) => ({
// // // //             id: d.id,
// // // //             title: String(d.data().title ?? d.data().model ?? ""),
// // // //             pricePaise: Number(d.data().pricePaise ?? 0),
// // // //           }))
// // // //         );
// // // //       }
// // // //     );
// // // //   }, [uid]);

// // // //   async function save(event: FormEvent) {
// // // //     event.preventDefault();

// // // //     if (!uid) return setError("Sign in first.");
// // // //     if (!money) return setError("ERP has not set commission for this module.");
// // // //     if (!categories.length) return setError("ERP has not added categories yet.");

// // // //     setError("");

// // // //     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};
// // // //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// // // //       captainId: uid,
// // // //       ownerMode: "LOGISTICS",
// // // //       categoryId,
// // // //       title,
// // // //       registrationNumber: number.toUpperCase(),
// // // //       capacityKg: Number(capacity),
// // // //       basePaise: Math.round(Number(price) * 100),
// // // //       perKmPaise: Math.round(Number(perKm) * 100),
// // // //       pricePaise: Math.round(Number(price) * 100),
// // // //       cityId: me.cityId ?? "",
// // // //       yardLat: me.yardLat ?? null,
// // // //       yardLng: me.yardLng ?? null,
// // // //       reviewStatus: "SUBMITTED",
// // // //       availability: "AVAILABLE",
// // // //     });

// // // //     setTitle("");
// // // //     setPrice("");
// // // //     setPerKm("");
// // // //     setCapacity("");
// // // //     setNumber("");
// // // //   }

// // // //   const preview =
// // // //     money && Number(price) > 0
// // // //       ? quote(Math.round(Number(price) * 100), money)
// // // //       : null;

// // // //   return (
// // // //     <main className="min-h-screen bg-[#FFFAF6] px-4 py-5 pb-12">
// // // //       <div className="mx-auto max-w-xl space-y-5">
// // // //         {/* Header */}
// // // //         <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40">
// // // //           <div className="flex items-center justify-between gap-3">
// // // //             <div>
// // // //               <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
// // // //                 JU Captain
// // // //               </p>

// // // //               <h1 className="mt-1 text-2xl font-black tracking-tight">
// // // //                 My Fleet
// // // //               </h1>

// // // //               <p className="mt-2 max-w-xs text-sm leading-5 text-orange-50">
// // // //                 Add your vehicle details and manage your logistics fleet.
// // // //               </p>
// // // //             </div>

// // // //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl">
// // // //               🚚
// // // //             </div>
// // // //           </div>
// // // //         </div>

// // // //         {/* Vehicle form */}
// // // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // // //           <div className="mb-5">
// // // //             <h2 className="text-base font-extrabold text-[#242424]">
// // // //               Add a vehicle
// // // //             </h2>

// // // //             <p className="mt-1 text-xs leading-5 text-[#777777]">
// // // //               Categories come from ERP. Your price is base plus per kilometre.
// // // //               Commission, platform fee, and GST are added from ERP.
// // // //             </p>
// // // //           </div>

// // // //           {error && (
// // // //             <div
// // // //               className="mb-4 rounded-xl border border-red-100 bg-red-50 px-3 py-3 text-sm font-medium text-red-700"
// // // //             >
// // // //               {error}
// // // //             </div>
// // // //           )}

// // // //           <div className="space-y-4">
// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Vehicle category
// // // //               </label>

// // // //               <select
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 value={categoryId}
// // // //                 onChange={(e) => setCategoryId(e.target.value)}
// // // //                 required
// // // //               >
// // // //                 <option value="">Select category</option>
// // // //                 {categories.map((c) => (
// // // //                   <option key={c.id} value={c.id}>
// // // //                     {c.name}
// // // //                   </option>
// // // //                 ))}
// // // //               </select>
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Vehicle model
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter vehicle model"
// // // //                 value={title}
// // // //                 onChange={(e) => setTitle(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Registration number
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm uppercase text-[#242424] outline-none transition placeholder:normal-case placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter vehicle number"
// // // //                 value={number}
// // // //                 onChange={(e) => setNumber(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Base price, rupees
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter base price in rupees"
// // // //                 value={price}
// // // //                 onChange={(e) => setPrice(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Per km, rupees
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter per km rate in rupees"
// // // //                 value={perKm}
// // // //                 onChange={(e) => setPerKm(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             <div>
// // // //               <label className="mb-2 block text-sm font-semibold text-[#242424]">
// // // //                 Capacity, kg
// // // //               </label>

// // // //               <input
// // // //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-3 py-3 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// // // //                 placeholder="Enter capacity in kg"
// // // //                 value={capacity}
// // // //                 onChange={(e) => setCapacity(e.target.value)}
// // // //                 required
// // // //               />
// // // //             </div>

// // // //             {/* Price preview */}
// // // //             {preview && (
// // // //               <div className="rounded-2xl border border-orange-100 bg-[#FFF5EC] p-4">
// // // //                 <p className="text-sm font-bold text-[#242424]">
// // // //                   Price breakdown
// // // //                 </p>

// // // //                 <div className="mt-3 space-y-2">
// // // //                   <div className="flex items-center justify-between gap-3 text-sm">
// // // //                     <span className="text-[#777777]">User pays</span>
// // // //                     <span className="font-extrabold text-[#D96510]">
// // // //                       {formatPaise(preview.userPaysPaise)}
// // // //                     </span>
// // // //                   </div>

// // // //                   <div className="flex items-center justify-between gap-3 text-sm">
// // // //                     <span className="text-[#777777]">You earn</span>
// // // //                     <span className="font-extrabold text-emerald-700">
// // // //                       {formatPaise(preview.youEarnPaise)}
// // // //                     </span>
// // // //                   </div>
// // // //                 </div>
// // // //               </div>
// // // //             )}

// // // //             <button
// // // //               type="submit"
// // // //               className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
// // // //             >
// // // //               Add vehicle
// // // //             </button>
// // // //           </div>
// // // //         </section>

// // // //         {/* Existing vehicles */}
// // // //         <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
// // // //           <div className="mb-4 flex items-center justify-between gap-3">
// // // //             <div>
// // // //               <h2 className="text-base font-extrabold text-[#242424]">
// // // //                 My vehicles
// // // //               </h2>

// // // //               <p className="mt-1 text-xs text-[#777777]">
// // // //                 Vehicles added to your fleet
// // // //               </p>
// // // //             </div>

// // // //             <span className="rounded-full bg-[#FFF2E8] px-3 py-1.5 text-xs font-bold text-[#D96510]">
// // // //               {rows.length} Vehicles
// // // //             </span>
// // // //           </div>

// // // //           {rows.length === 0 ? (
// // // //             <div className="rounded-xl bg-[#FFFAF6] px-4 py-7 text-center">
// // // //               <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF2E8] text-2xl">
// // // //                 🚛
// // // //               </div>

// // // //               <p className="mt-3 text-sm font-bold text-[#242424]">
// // // //                 No vehicles added yet
// // // //               </p>

// // // //               <p className="mt-1 text-xs text-[#888]">
// // // //                 Your added vehicles will appear here.
// // // //               </p>
// // // //             </div>
// // // //           ) : (
// // // //             <ul className="space-y-3">
// // // //               {rows.map((row) => (
// // // //                 <li
// // // //                   key={row.id}
// // // //                   className="flex items-center justify-between gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-3"
// // // //                 >
// // // //                   <div className="flex min-w-0 items-center gap-3">
// // // //                     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
// // // //                       🚚
// // // //                     </div>

// // // //                     <p className="truncate text-sm font-bold text-[#242424]">
// // // //                       {row.title}
// // // //                     </p>
// // // //                   </div>

// // // //                   <p className="shrink-0 text-sm font-extrabold text-[#D96510]">
// // // //                     {formatPaise(row.pricePaise)}
// // // //                   </p>
// // // //                 </li>
// // // //               ))}
// // // //             </ul>
// // // //           )}
// // // //         </section>
// // // //       </div>
// // // //     </main>
// // // //   );
// // // // }

















// // // "use client";
// // // import { FormEvent, useEffect, useState } from "react";
// // // import { collection, doc, getDoc, onSnapshot, query, setDoc, where } from "firebase/firestore";
// // // import { onAuthStateChanged } from "firebase/auth";
// // // import { auth, db } from "@/lib/firebase";
// // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // import { formatPaise } from "@/utils/currency";

// // // export default function LogisticsFleetPage() {
// // //   const [uid, setUid] = useState("");
// // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // //   const [categoryId, setCategoryId] = useState("");
// // //   const [title, setTitle] = useState("");
// // //   const [number, setNumber] = useState("");
// // //   const [capacity, setCapacity] = useState("");
// // //   const [base, setBase] = useState("");
// // //   const [perKm, setPerKm] = useState("");
// // //   const [rows, setRows] = useState<{ id: string; title: string; basePaise: number; perKmPaise: number }[]>([]);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);
// // //   useEffect(() => {
// // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // //       const row = (snap.data()?.byModule ?? {}).LOGISTICS ?? {};
// // //       setMoney({ commissionPercent: Number(row.commissionPercent ?? 0), platformFeePaise: Number(row.platformFeePaise ?? 0), gstPercent: Number(row.gstPercent ?? 0) });
// // //     });
// // //     return onSnapshot(query(collection(db, "logistics_categories"), where("status", "==", "ACTIVE")), (snap) => {
// // //       setCategories(snap.docs.map((d) => ({ id: d.id, name: String(d.data().name ?? d.id) })));
// // //     });
// // //   }, []);
// // //   useEffect(() => {
// // //     if (!uid) return;
// // //     return onSnapshot(query(collection(db, "captain_vehicles"), where("captainId", "==", uid), where("ownerMode", "==", "LOGISTICS")), (snap) => {
// // //       setRows(snap.docs.map((d) => ({ id: d.id, title: String(d.data().title ?? ""), basePaise: Number(d.data().basePaise ?? 0), perKmPaise: Number(d.data().perKmPaise ?? 0) })));
// // //     });
// // //   }, [uid]);

// // //   async function save(event: FormEvent) {
// // //     event.preventDefault();
// // //     if (!uid) return setError("Sign in first.");
// // //     if (!money) return setError("ERP has not set the Logistics commission.");
// // //     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};
// // //     const basePaise = Math.round(Number(base) * 100);
// // //     const perKmPaise = Math.round(Number(perKm) * 100);
// // //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// // //       captainId: uid,
// // //       ownerMode: "LOGISTICS",
// // //       categoryId,
// // //       title,
// // //       registrationNumber: number.toUpperCase(),
// // //       capacityKg: Number(capacity),
// // //       basePaise,
// // //       perKmPaise,
// // //       withDriver: true,
// // //       selfDrive: false,
// // //       cityId: me.cityId ?? "",
// // //       yardLat: me.yardLat ?? null,
// // //       yardLng: me.yardLng ?? null,
// // //       reviewStatus: "SUBMITTED",
// // //       availability: "AVAILABLE",
// // //     });
// // //     setTitle(""); setNumber(""); setCapacity(""); setBase(""); setPerKm("");
// // //   }

// // //   const sample = money && Number(base) > 0 ? quote(Math.round((Number(base) + Number(perKm || 0) * 10) * 100), money) : null;
// // //   return (
// // //     <form onSubmit={save} className="mx-auto max-w-md space-y-3 p-4">
// // //       <h1 className="text-xl font-semibold">Logistics trucks</h1>
// // //       <p className="text-sm text-gray-500">Truck types come from ERP. You set the base price and the per km price. A driver is included.</p>
// // //       {error && <p className="text-sm text-red-600">{error}</p>}
// // //       <select className="w-full rounded-lg border px-3 py-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
// // //         <option value="">Truck type</option>
// // //         {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// // //       </select>
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Model, for example Tata Ace" value={title} onChange={(e) => setTitle(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Vehicle number" value={number} onChange={(e) => setNumber(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Capacity, kg" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Base price, rupees" value={base} onChange={(e) => setBase(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Per km, rupees" value={perKm} onChange={(e) => setPerKm(e.target.value)} required />
// // //       {sample && <p className="rounded-lg bg-gray-50 p-3 text-sm">For 10 km the user pays {formatPaise(sample.userPaysPaise)}. You earn {formatPaise(sample.youEarnPaise)}.</p>}
// // //       <button className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white">Add truck</button>
// // //       <ul className="text-sm">{rows.map((row) => <li key={row.id}>{row.title} · base {formatPaise(row.basePaise)} · {formatPaise(row.perKmPaise)} / km</li>)}</ul>
// // //     </form>
// // //   );
// // // }






















// // "use client";

// // import { FormEvent, useEffect, useState } from "react";
// // import {
// //   collection,
// //   doc,
// //   getDoc,
// //   onSnapshot,
// //   query,
// //   setDoc,
// //   where,
// // } from "firebase/firestore";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth, db } from "@/lib/firebase";
// // import { quote, type ModuleMoney } from "@/lib/company-money";
// // import { formatPaise } from "@/utils/currency";

// // export default function LogisticsFleetPage() {
// //   const [uid, setUid] = useState("");
// //   const [categories, setCategories] = useState<
// //     { id: string; name: string }[]
// //   >([]);
// //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// //   const [categoryId, setCategoryId] = useState("");
// //   const [title, setTitle] = useState("");
// //   const [number, setNumber] = useState("");
// //   const [capacity, setCapacity] = useState("");
// //   const [base, setBase] = useState("");
// //   const [perKm, setPerKm] = useState("");
// //   const [rows, setRows] = useState<
// //     {
// //       id: string;
// //       title: string;
// //       basePaise: number;
// //       perKmPaise: number;
// //     }[]
// //   >([]);
// //   const [error, setError] = useState("");

// //   useEffect(
// //     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
// //     []
// //   );

// //   useEffect(() => {
// //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// //       const row = (snap.data()?.byModule ?? {}).LOGISTICS ?? {};
// //       setMoney({
// //         commissionPercent: Number(row.commissionPercent ?? 0),
// //         platformFeePaise: Number(row.platformFeePaise ?? 0),
// //         gstPercent: Number(row.gstPercent ?? 0),
// //       });
// //     });

// //     return onSnapshot(
// //       query(
// //         collection(db, "categories"),
// //         where("moduleId", "==", "LOGISTICS")
// //       ),
// //       (snap) => {
// //         setCategories(
// //           snap.docs
// //             .filter(
// //               (d) => String(d.data().status ?? "ACTIVE") === "ACTIVE"
// //             )
// //             .map((d) => ({
// //               id: d.id,
// //               name: String(d.data().name ?? d.id),
// //             }))
// //         );
// //       }
// //     );
// //   }, []);

// //   useEffect(() => {
// //     if (!uid) return;

// //     return onSnapshot(
// //       query(
// //         collection(db, "captain_vehicles"),
// //         where("captainId", "==", uid),
// //         where("ownerMode", "==", "LOGISTICS")
// //       ),
// //       (snap) => {
// //         setRows(
// //           snap.docs.map((d) => ({
// //             id: d.id,
// //             title: String(d.data().title ?? ""),
// //             basePaise: Number(d.data().basePaise ?? 0),
// //             perKmPaise: Number(d.data().perKmPaise ?? 0),
// //           }))
// //         );
// //       }
// //     );
// //   }, [uid]);

// //   async function save(event: FormEvent) {
// //     event.preventDefault();

// //     if (!uid) return setError("Sign in first.");
// //     if (!money)
// //       return setError("ERP has not set the Logistics commission.");

// //     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

// //     const basePaise = Math.round(Number(base) * 100);
// //     const perKmPaise = Math.round(Number(perKm) * 100);

// //     await setDoc(
// //       doc(db, "captain_vehicles", `${uid}_${Date.now()}`),
// //       {
// //         captainId: uid,
// //         ownerMode: "LOGISTICS",
// //         categoryId,
// //         title,
// //         registrationNumber: number.toUpperCase(),
// //         capacityKg: Number(capacity),
// //         basePaise,
// //         perKmPaise,
// //         withDriver: true,
// //         selfDrive: false,
// //         cityId: me.cityId ?? "",
// //         yardLat: me.yardLat ?? null,
// //         yardLng: me.yardLng ?? null,
// //         reviewStatus: "SUBMITTED",
// //         availability: "AVAILABLE",
// //       }
// //     );

// //     setTitle("");
// //     setNumber("");
// //     setCapacity("");
// //     setBase("");
// //     setPerKm("");
// //   }

// //   const sample =
// //     money && Number(base) > 0
// //       ? quote(
// //           Math.round(
// //             (Number(base) + Number(perKm || 0) * 10) * 100
// //           ),
// //           money
// //         )
// //       : null;

// //   return (
// //     <form
// //       onSubmit={save}
// //       className="min-h-screen w-full bg-[#FFFAF6] px-4 py-5 pb-12 sm:px-6 lg:px-8"
// //     >
// //       <div className="mx-auto w-full max-w-5xl space-y-6">

// //         {/* Header */}
// //         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40 sm:p-7">
// //           <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/10" />
// //           <div className="pointer-events-none absolute -bottom-16 right-24 h-36 w-36 rounded-full bg-white/10" />

// //           <div className="relative flex items-center justify-between gap-4">
// //             <div>
// //               <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
// //                 JU Logistics
// //               </p>

// //               <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
// //                 My Fleet
// //               </h1>

// //               <p className="mt-2 max-w-md text-sm leading-6 text-orange-50">
// //                 Manage your vehicles, capacity and delivery pricing.
// //               </p>
// //             </div>

// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl sm:h-16 sm:w-16">
// //               🚚
// //             </div>
// //           </div>
// //         </section>

// //         {/* Vehicle form */}
// //         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">

// //           <div className="mb-5 flex items-center gap-3">
// //             <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
// //               🚛
// //             </div>

// //             <div>
// //               <h2 className="text-lg font-extrabold text-[#292524]">
// //                 Add a vehicle
// //               </h2>
// //               <p className="mt-1 text-xs text-[#78716C]">
// //                 Enter your vehicle details and pricing.
// //               </p>
// //             </div>
// //           </div>

// //           {error && (
// //             <div className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
// //               {error}
// //             </div>
// //           )}

// //           <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

// //             {/* Vehicle category */}
// //             <div className="sm:col-span-2">
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Vehicle category
// //               </label>

// //               <select
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 value={categoryId}
// //                 onChange={(e) => setCategoryId(e.target.value)}
// //                 required
// //               >
// //                 <option value="">Truck type</option>
// //                 {categories.map((c) => (
// //                   <option key={c.id} value={c.id}>
// //                     {c.name}
// //                   </option>
// //                 ))}
// //               </select>
// //             </div>

// //             {/* Vehicle model */}
// //             <div>
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Vehicle model
// //               </label>

// //               <input
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 placeholder="Model, for example Tata Ace"
// //                 value={title}
// //                 onChange={(e) => setTitle(e.target.value)}
// //                 required
// //               />
// //             </div>

// //             {/* Registration number */}
// //             <div>
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Registration number
// //               </label>

// //               <input
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm uppercase text-[#292524] outline-none transition placeholder:normal-case placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 placeholder="Enter vehicle number"
// //                 value={number}
// //                 onChange={(e) => setNumber(e.target.value)}
// //                 required
// //               />
// //             </div>

// //             {/* Capacity */}
// //             <div>
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Capacity (kg)
// //               </label>

// //               <input
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 placeholder="Enter capacity in kg"
// //                 value={capacity}
// //                 onChange={(e) => setCapacity(e.target.value)}
// //                 required
// //               />
// //             </div>

// //             {/* Base price */}
// //             <div>
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Base price (₹)
// //               </label>

// //               <input
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 placeholder="Enter base price"
// //                 value={base}
// //                 onChange={(e) => setBase(e.target.value)}
// //                 required
// //               />
// //             </div>

// //             {/* Per km */}
// //             <div>
// //               <label className="mb-2 block text-sm font-semibold text-[#292524]">
// //                 Per km rate (₹)
// //               </label>

// //               <input
// //                 className="w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100"
// //                 placeholder="Enter per km rate"
// //                 value={perKm}
// //                 onChange={(e) => setPerKm(e.target.value)}
// //                 required
// //               />
// //             </div>
// //           </div>

// //           {/* Existing price preview */}
// //           {sample && (
// //             <div className="mt-5 rounded-2xl border border-orange-100 bg-[#FFF5EC] p-4">
// //               <h3 className="text-sm font-extrabold text-[#292524]">
// //                 Price breakdown
// //               </h3>

// //               <p className="mt-1 text-xs text-[#78716C]">
// //                 Estimated amount for 10 km.
// //               </p>

// //               <div className="mt-4 space-y-3">
// //                 <div className="flex items-center justify-between gap-3 text-sm">
// //                   <span className="text-[#78716C]">User pays</span>
// //                   <span className="font-extrabold text-[#D96510]">
// //                     {formatPaise(sample.userPaysPaise)}
// //                   </span>
// //                 </div>

// //                 <div className="flex items-center justify-between gap-3 text-sm">
// //                   <span className="text-[#78716C]">You earn</span>
// //                   <span className="font-extrabold text-emerald-700">
// //                     {formatPaise(sample.youEarnPaise)}
// //                   </span>
// //                 </div>
// //               </div>
// //             </div>
// //           )}

// //           <button
// //             type="submit"
// //             className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] py-3.5 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
// //           >
// //             Add truck
// //           </button>
// //         </section>

// //         {/* Existing vehicles */}
// //         <section className="rounded-3xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-6">

// //           <div className="mb-5 flex items-center justify-between gap-3">
// //             <div>
// //               <h2 className="text-lg font-extrabold text-[#292524]">
// //                 My vehicles
// //               </h2>

// //               <p className="mt-1 text-xs text-[#78716C]">
// //                 Vehicles registered in your logistics fleet.
// //               </p>
// //             </div>

// //             <span className="shrink-0 rounded-full bg-[#FFF2E8] px-3 py-2 text-xs font-bold text-[#D96510]">
// //               {rows.length} Vehicles
// //             </span>
// //           </div>

// //           {rows.length === 0 ? (
// //             <div className="rounded-2xl border border-dashed border-[#EAD8C8] bg-[#FFFAF6] px-4 py-9 text-center">
// //               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF2E8] text-3xl">
// //                 🚚
// //               </div>

// //               <p className="mt-3 text-sm font-bold text-[#292524]">
// //                 No vehicles added yet
// //               </p>

// //               <p className="mt-1 text-xs text-[#888078]">
// //                 Your registered vehicles will appear here.
// //               </p>
// //             </div>
// //           ) : (
// //             <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
// //               {rows.map((row) => (
// //                 <li
// //                   key={row.id}
// //                   className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
// //                 >
// //                   <div className="flex items-start gap-3">
// //                     <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-2xl">
// //                       🚛
// //                     </div>

// //                     <div className="min-w-0 flex-1">
// //                       <p className="truncate text-sm font-extrabold text-[#292524]">
// //                         {row.title}
// //                       </p>

// //                       <p className="mt-1 text-xs text-[#888078]">
// //                         Registered vehicle
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <div className="mt-4 border-t border-[#F0E5DC] pt-3">
// //                     <div className="flex items-center justify-between gap-2 text-xs">
// //                       <span className="text-[#78716C]">Base price</span>
// //                       <span className="font-bold text-[#292524]">
// //                         {formatPaise(row.basePaise)}
// //                       </span>
// //                     </div>

// //                     <div className="mt-2 flex items-center justify-between gap-2 text-xs">
// //                       <span className="text-[#78716C]">Per km</span>
// //                       <span className="font-bold text-[#D96510]">
// //                         {formatPaise(row.perKmPaise)}
// //                       </span>
// //                     </div>
// //                   </div>
// //                 </li>
// //               ))}
// //             </ul>
// //           )}
// //         </section>
// //       </div>
// //     </form>
// //   );
// // }






// "use client";

// import { FormEvent, useEffect, useState } from "react";
// import {
//   collection,
//   doc,
//   getDoc,
//   onSnapshot,
//   query,
//   setDoc,
//   where,
// } from "firebase/firestore";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth, db } from "@/lib/firebase";
// import { quote, type ModuleMoney } from "@/lib/company-money";
// import { formatPaise } from "@/utils/currency";

// export default function LogisticsFleetPage() {
//   const [uid, setUid] = useState("");
//   const [categories, setCategories] = useState<
//     { id: string; name: string }[]
//   >([]);
//   const [money, setMoney] = useState<ModuleMoney | null>(null);
//   const [categoryId, setCategoryId] = useState("");
//   const [title, setTitle] = useState("");
//   const [number, setNumber] = useState("");
//   const [capacity, setCapacity] = useState("");
//   const [base, setBase] = useState("");
//   const [perKm, setPerKm] = useState("");
//   const [rows, setRows] = useState<
//     {
//       id: string;
//       title: string;
//       basePaise: number;
//       perKmPaise: number;
//     }[]
//   >([]);
//   const [error, setError] = useState("");

//   useEffect(
//     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
//     []
//   );

//   useEffect(() => {
//     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
//       const row = (snap.data()?.byModule ?? {}).LOGISTICS ?? {};
//       setMoney({
//         commissionPercent: Number(row.commissionPercent ?? 0),
//         platformFeePaise: Number(row.platformFeePaise ?? 0),
//         gstPercent: Number(row.gstPercent ?? 0),
//       });
//     });

//     return onSnapshot(
//       query(
//         collection(db, "categories"),
//         where("moduleId", "==", "LOGISTICS")
//       ),
//       (snap) => {
//         setCategories(
//           snap.docs
//             .filter(
//               (d) => String(d.data().status ?? "ACTIVE") === "ACTIVE"
//             )
//             .map((d) => ({
//               id: d.id,
//               name: String(d.data().name ?? d.id),
//             }))
//         );
//       }
//     );
//   }, []);

//   useEffect(() => {
//     if (!uid) return;

//     return onSnapshot(
//       query(
//         collection(db, "captain_vehicles"),
//         where("captainId", "==", uid),
//         where("ownerMode", "==", "LOGISTICS")
//       ),
//       (snap) => {
//         setRows(
//           snap.docs.map((d) => ({
//             id: d.id,
//             title: String(d.data().title ?? ""),
//             basePaise: Number(d.data().basePaise ?? 0),
//             perKmPaise: Number(d.data().perKmPaise ?? 0),
//           }))
//         );
//       }
//     );
//   }, [uid]);

//   async function save(event: FormEvent) {
//     event.preventDefault();

//     if (!uid) return setError("Sign in first.");
//     if (!money)
//       return setError("ERP has not set the Logistics commission.");

//     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

//     const basePaise = Math.round(Number(base) * 100);
//     const perKmPaise = Math.round(Number(perKm) * 100);

//     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
//       captainId: uid,
//       ownerMode: "LOGISTICS",
//       categoryId,
//       title,
//       registrationNumber: number.toUpperCase(),
//       capacityKg: Number(capacity),
//       basePaise,
//       perKmPaise,
//       withDriver: true,
//       selfDrive: false,
//       cityId: me.cityId ?? "",
//       yardLat: me.yardLat ?? null,
//       yardLng: me.yardLng ?? null,
//       reviewStatus: "SUBMITTED",
//       availability: "AVAILABLE",
//     });

//     setTitle("");
//     setNumber("");
//     setCapacity("");
//     setBase("");
//     setPerKm("");
//   }

//   const sample =
//     money && Number(base) > 0
//       ? quote(
//           Math.round(
//             (Number(base) + Number(perKm || 0) * 10) * 100
//           ),
//           money
//         )
//       : null;

//   const inputClass =
//     "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] hover:border-[#F4B17F] focus:border-[#F47B20] focus:ring-4 focus:ring-orange-100/70";

//   const labelClass =
//     "mb-2 block text-sm font-bold text-[#292524]";

//   return (
//     <main className="min-h-screen w-full bg-[#FFFAF6] px-4 py-6 pb-12 sm:px-6 lg:px-10 xl:px-12">
//       <div className="w-full max-w-none space-y-7">

//         {/* Header */}
//         <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] px-6 py-8 text-white shadow-lg shadow-slate-300/30 sm:px-9 sm:py-10 lg:px-12 lg:py-11">
//           <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
//           <div className="pointer-events-none absolute bottom-[-90px] right-32 h-48 w-48 rounded-full bg-[#F47B20]/15" />

//           <div className="relative flex items-center justify-between gap-5">
//             <div>
//               <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261] sm:text-sm">
//                 JU Logistics
//               </p>

//               <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
//                 My Fleet
//               </h1>

//               <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
//                 Manage your vehicles, capacity and delivery pricing.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-sm sm:h-20 sm:w-20 sm:text-4xl">
//               🚚
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//         </section>

//         {/* Vehicle form */}
//         <form onSubmit={save} className="w-full">
//           <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-9">

//             {/* Form heading */}
//             <div className="mb-7 flex items-center gap-4">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E8] text-2xl">
//                 🚛
//               </div>

//               <div>
//                 <h2 className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
//                   Add a vehicle
//                 </h2>
//                 <p className="mt-1 text-sm text-[#777777]">
//                   Enter your vehicle details and pricing.
//                 </p>
//               </div>
//             </div>

//             {/* Error */}
//             {error && (
//               <div className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
//                 {error}
//               </div>
//             )}

//             {/* Existing fields */}
//             <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 lg:gap-x-8 lg:gap-y-6">

//               {/* Vehicle category */}
//               <div className="md:col-span-2">
//                 <label className={labelClass}>
//                   Vehicle category
//                 </label>

//                 <select
//                   className={inputClass}
//                   value={categoryId}
//                   onChange={(e) => setCategoryId(e.target.value)}
//                   required
//                 >
//                   <option value="">Truck type</option>
//                   {categories.map((c) => (
//                     <option key={c.id} value={c.id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* Vehicle model */}
//               <div>
//                 <label className={labelClass}>
//                   Vehicle model
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Model, for example Tata Ace"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Registration number */}
//               <div>
//                 <label className={labelClass}>
//                   Registration number
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Enter vehicle number"
//                   value={number}
//                   onChange={(e) => setNumber(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Capacity */}
//               <div>
//                 <label className={labelClass}>
//                   Capacity (kg)
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Enter capacity in kg"
//                   value={capacity}
//                   onChange={(e) => setCapacity(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Base price */}
//               <div>
//                 <label className={labelClass}>
//                   Base price (₹)
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Enter base price"
//                   value={base}
//                   onChange={(e) => setBase(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* Per km rate */}
//               <div>
//                 <label className={labelClass}>
//                   Per km rate (₹)
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Enter per km rate"
//                   value={perKm}
//                   onChange={(e) => setPerKm(e.target.value)}
//                   required
//                 />
//               </div>
//             </div>

//             {/* Existing price preview */}
//             {sample && (
//               <div className="mt-6 rounded-2xl border border-orange-100 bg-[#FFFAF6] p-5">
//                 <p className="text-sm font-bold text-[#292524]">
//                   Estimated price for 10 km
//                 </p>

//                 <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
//                   <div>
//                     <p className="text-xs font-medium text-[#888888]">
//                       Customer pays
//                     </p>
//                     <p className="mt-1 text-xl font-extrabold text-[#F47B20]">
//                       {formatPaise(sample.userPaysPaise)}
//                     </p>
//                   </div>

//                   <div>
//                     <p className="text-xs font-medium text-[#888888]">
//                       You earn
//                     </p>
//                     <p className="mt-1 text-xl font-extrabold text-[#292524]">
//                       {formatPaise(sample.youEarnPaise)}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Existing submit button */}
//             <button
//               type="submit"
//               className="mt-7 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 sm:text-base"
//             >
//               Add truck
//             </button>
//           </section>
//         </form>

//         {/* Existing vehicles */}
//         <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-9">
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
//             <div>
//               <h2 className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
//                 My vehicles
//               </h2>
//               <p className="mt-1 text-sm text-[#777777]">
//                 Vehicles added to your logistics fleet.
//               </p>
//             </div>

//             <span className="rounded-full bg-[#FFF2E8] px-4 py-2 text-xs font-extrabold text-[#D96510]">
//               {rows.length} Vehicles
//             </span>
//           </div>

//           {rows.length === 0 ? (
//             <div className="rounded-2xl border border-dashed border-[#F0E5DC] bg-[#FFFAF6] px-4 py-10 text-center">
//               <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF2E8] text-3xl">
//                 🚛
//               </div>

//               <p className="mt-4 text-base font-extrabold text-[#292524]">
//                 No vehicles added yet
//               </p>

//               <p className="mt-1 text-sm text-[#888888]">
//                 Your added vehicles will appear here.
//               </p>
//             </div>
//           ) : (
//             <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
//               {rows.map((row) => (
//                 <li
//                   key={row.id}
//                   className="flex items-center justify-between gap-4 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 transition hover:border-[#F4B17F] hover:shadow-sm"
//                 >
//                   <div className="flex min-w-0 items-center gap-4">
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-2xl">
//                       🚚
//                     </div>

//                     <div className="min-w-0">
//                       <p className="truncate text-base font-extrabold text-[#292524]">
//                         {row.title}
//                       </p>
//                       <p className="mt-1 text-xs text-[#888888]">
//                         Base price and per km rate
//                       </p>
//                     </div>
//                   </div>

//                   <div className="shrink-0 text-right">
//                     <p className="text-sm font-extrabold text-[#D96510]">
//                       {formatPaise(row.basePaise)}
//                     </p>
//                     <p className="mt-1 text-xs font-medium text-[#777777]">
//                       {formatPaise(row.perKmPaise)} / km
//                     </p>
//                   </div>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </section>

//       </div>
//     </main>
//   );
// }











"use client";

import { FormEvent, useEffect, useState } from "react";
import {
  collection,
  doc,
  getDoc,
  onSnapshot,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { quote, type ModuleMoney } from "@/lib/company-money";
import { formatPaise } from "@/utils/currency";
import { useLanguage } from "@/i18n/LanguageContext";

export default function LogisticsFleetPage() {
  const { t } = useLanguage();

  const [uid, setUid] = useState("");
  const [categories, setCategories] = useState<
    { id: string; name: string }[]
  >([]);
  const [money, setMoney] = useState<ModuleMoney | null>(null);
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [number, setNumber] = useState("");
  const [capacity, setCapacity] = useState("");
  const [base, setBase] = useState("");
  const [perKm, setPerKm] = useState("");
  const [rows, setRows] = useState<
    {
      id: string;
      title: string;
      basePaise: number;
      perKmPaise: number;
    }[]
  >([]);
  const [error, setError] = useState("");

  useEffect(
    () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
    []
  );

  useEffect(() => {
    getDoc(doc(db, "system_config", "pricing")).then((snap) => {
      const row = (snap.data()?.byModule ?? {}).LOGISTICS ?? {};
      setMoney({
        commissionPercent: Number(row.commissionPercent ?? 0),
        platformFeePaise: Number(row.platformFeePaise ?? 0),
        gstPercent: Number(row.gstPercent ?? 0),
      });
    });

    return onSnapshot(
      query(
        collection(db, "categories"),
        where("moduleId", "==", "LOGISTICS")
      ),
      (snap) => {
        setCategories(
          snap.docs
            .filter(
              (d) => String(d.data().status ?? "ACTIVE") === "ACTIVE"
            )
            .map((d) => ({
              id: d.id,
              name: String(d.data().name ?? d.id),
            }))
        );
      }
    );
  }, []);

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(
      query(
        collection(db, "captain_vehicles"),
        where("captainId", "==", uid),
        where("ownerMode", "==", "LOGISTICS")
      ),
      (snap) => {
        setRows(
          snap.docs.map((d) => ({
            id: d.id,
            title: String(d.data().title ?? ""),
            basePaise: Number(d.data().basePaise ?? 0),
            perKmPaise: Number(d.data().perKmPaise ?? 0),
          }))
        );
      }
    );
  }, [uid]);

  async function save(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (!uid) return setError(t("fleetSignInFirst"));

    if (!money)
      return setError(t("fleetCommissionNotConfigured"));

    const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

    const basePaise = Math.round(Number(base) * 100);
    const perKmPaise = Math.round(Number(perKm) * 100);

    await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
      captainId: uid,
      ownerMode: "LOGISTICS",
      categoryId,
      title,
      registrationNumber: number.toUpperCase(),
      capacityKg: Number(capacity),
      basePaise,
      perKmPaise,
      withDriver: true,
      selfDrive: false,
      cityId: me.cityId ?? "",
      yardLat: me.yardLat ?? null,
      yardLng: me.yardLng ?? null,
      reviewStatus: "SUBMITTED",
      availability: "AVAILABLE",
    });

    setTitle("");
    setNumber("");
    setCapacity("");
    setBase("");
    setPerKm("");
    setCategoryId("");
  }

  const sample =
    money && Number(base) > 0
      ? quote(
          Math.round(
            (Number(base) + Number(perKm || 0) * 10) * 100
          ),
          money
        )
      : null;

  const inputClass =
    "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#292524] outline-none transition placeholder:text-[#A8A29E] hover:border-[#F4B17F] focus:border-[#F47B20] focus:ring-4 focus:ring-orange-100/70";

  const labelClass =
    "mb-2 block text-sm font-bold text-[#292524]";

  return (
    <main className="min-h-screen w-full bg-[#FFFAF6] px-4 py-6 pb-12 sm:px-6 lg:px-10 xl:px-12">
      <div className="w-full max-w-none space-y-7">

        {/* Header */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] px-6 py-8 text-white shadow-lg shadow-slate-300/30 sm:px-9 sm:py-10 lg:px-12 lg:py-11">
          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute bottom-[-90px] right-32 h-48 w-48 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261] sm:text-sm">
                JU Logistics
              </p>

              <h1 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                {t("fleetMyFleet")}
              </h1>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                {t("fleetDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-sm sm:h-20 sm:w-20 sm:text-4xl">
              🚚
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* Vehicle form */}
        <form onSubmit={save} className="w-full">
          <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-9">

            {/* Form heading */}
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF2E8] text-2xl">
                🚛
              </div>

              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
                  {t("fleetAddVehicle")}
                </h2>
                <p className="mt-1 text-sm text-[#777777]">
                  {t("fleetEnterVehicleDetails")}
                </p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="mb-6 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            {/* Vehicle fields */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2 lg:gap-x-8 lg:gap-y-6">

              {/* Vehicle category */}
              <div className="md:col-span-2">
                <label className={labelClass}>
                  {t("fleetVehicleCategory")}
                </label>

                <select
                  className={inputClass}
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                >
                  <option value="">
                    {t("fleetTruckType")}
                  </option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Vehicle model */}
              <div>
                <label className={labelClass}>
                  {t("fleetVehicleModel")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("fleetModelPlaceholder")}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Registration number */}
              <div>
                <label className={labelClass}>
                  {t("fleetRegistrationNumber")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("fleetRegistrationPlaceholder")}
                  value={number}
                  onChange={(e) => setNumber(e.target.value)}
                  required
                />
              </div>

              {/* Capacity */}
              <div>
                <label className={labelClass}>
                  {t("fleetCapacity")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("fleetCapacityPlaceholder")}
                  value={capacity}
                  onChange={(e) => setCapacity(e.target.value)}
                  required
                />
              </div>

              {/* Base price */}
              <div>
                <label className={labelClass}>
                  {t("fleetBasePrice")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("fleetBasePricePlaceholder")}
                  value={base}
                  onChange={(e) => setBase(e.target.value)}
                  required
                />
              </div>

              {/* Per km rate */}
              <div>
                <label className={labelClass}>
                  {t("fleetPerKmRate")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("fleetPerKmPlaceholder")}
                  value={perKm}
                  onChange={(e) => setPerKm(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Price preview */}
            {sample && (
              <div className="mt-6 rounded-2xl border border-orange-100 bg-[#FFFAF6] p-5">
                <p className="text-sm font-bold text-[#292524]">
                  {t("fleetEstimatedPrice")}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-medium text-[#888888]">
                      {t("fleetCustomerPays")}
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[#F47B20]">
                      {formatPaise(sample.userPaysPaise)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-medium text-[#888888]">
                      {t("fleetYouEarn")}
                    </p>
                    <p className="mt-1 text-xl font-extrabold text-[#292524]">
                      {formatPaise(sample.youEarnPaise)}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit button */}
            <button
              type="submit"
              className="mt-7 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 sm:text-base"
            >
              {t("fleetAddTruck")}
            </button>
          </section>
        </form>

        {/* Existing vehicles */}
        <section className="w-full rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-7 lg:p-9">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-[#242424] sm:text-2xl">
                {t("fleetMyVehicles")}
              </h2>
              <p className="mt-1 text-sm text-[#777777]">
                {t("fleetVehiclesDescription")}
              </p>
            </div>

            <span className="rounded-full bg-[#FFF2E8] px-4 py-2 text-xs font-extrabold text-[#D96510]">
              {rows.length} {t("fleetVehicles")}
            </span>
          </div>

          {rows.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#F0E5DC] bg-[#FFFAF6] px-4 py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF2E8] text-3xl">
                🚛
              </div>

              <p className="mt-4 text-base font-extrabold text-[#292524]">
                {t("fleetNoVehicles")}
              </p>

              <p className="mt-1 text-sm text-[#888888]">
                {t("fleetAddedVehiclesAppear")}
              </p>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {rows.map((row) => (
                <li
                  key={row.id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-5 transition hover:border-[#F4B17F] hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-2xl">
                      🚚
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-base font-extrabold text-[#292524]">
                        {row.title}
                      </p>
                      <p className="mt-1 text-xs text-[#888888]">
                        {t("fleetBaseAndPerKm")}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="text-sm font-extrabold text-[#D96510]">
                      {formatPaise(row.basePaise)}
                    </p>
                    <p className="mt-1 text-xs font-medium text-[#777777]">
                      {formatPaise(row.perKmPaise)} / km
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

      </div>
    </main>
  );
}