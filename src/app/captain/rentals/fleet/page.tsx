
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

// export default function RentalsFleetPage() {
//   const [uid, setUid] = useState("");
//   const [categories, setCategories] = useState<
//     { id: string; name: string }[]
//   >([]);
//   const [money, setMoney] = useState<ModuleMoney | null>(null);
//   const [categoryId, setCategoryId] = useState("");
//   const [title, setTitle] = useState("");
//   const [number, setNumber] = useState("");
//   const [imageUrl, setImageUrl] = useState("");
//   const [price, setPrice] = useState("");
//   const [km, setKm] = useState("120");
//   const [withDriver, setWithDriver] = useState(false);
//   const [selfDrive, setSelfDrive] = useState(true);
//   const [rows, setRows] = useState<
//     { id: string; title: string; pricePaise: number }[]
//   >([]);
//   const [error, setError] = useState("");

//   useEffect(
//     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
//     []
//   );

//   useEffect(() => {
//     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
//       const row = (snap.data()?.byModule ?? {}).RENTALS ?? {};
//       setMoney({
//         commissionPercent: Number(row.commissionPercent ?? 0),
//         platformFeePaise: Number(row.platformFeePaise ?? 0),
//         gstPercent: Number(row.gstPercent ?? 0),
//       });
//     });

//     return onSnapshot(
//       query(
//         collection(db, "categories"),
//         where("moduleId", "==", "RENTALS")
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
//         where("ownerMode", "==", "RENTALS")
//       ),
//       (snap) => {
//         setRows(
//           snap.docs.map((d) => ({
//             id: d.id,
//             title: String(d.data().title ?? ""),
//             pricePaise: Number(d.data().pricePaise ?? 0),
//           }))
//         );
//       }
//     );
//   }, [uid]);

//   async function save(event: FormEvent) {
//     event.preventDefault();

//     if (!uid) return setError("Sign in first.");
//     if (!money)
//       return setError("ERP has not set the Rentals commission.");
//     if (!withDriver && !selfDrive)
//       return setError("Choose with driver, self-drive, or both.");

//     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

//     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
//       captainId: uid,
//       ownerMode: "RENTALS",
//       categoryId,
//       title,
//       registrationNumber: number.toUpperCase(),
//       imageUrl,
//       pricePaise: Math.round(Number(price) * 100),
//       includedKmPerDay: Number(km),
//       withDriver,
//       selfDrive,
//       cityId: me.cityId ?? "",
//       yardLat: me.yardLat ?? null,
//       yardLng: me.yardLng ?? null,
//       reviewStatus: "SUBMITTED",
//       availability: "AVAILABLE",
//     });

//     setTitle("");
//     setNumber("");
//     setImageUrl("");
//     setPrice("");
//   }

//   const preview =
//     money && Number(price) > 0
//       ? quote(Math.round(Number(price) * 100), money)
//       : null;

//   const fieldClass =
//     "w-full rounded-xl border border-[#EADFD5] bg-white px-4 py-3 text-sm text-[#242424] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100";

//   return (
//     <main className="min-h-screen bg-[#FFFAF6] px-3 py-5 pb-28 sm:px-5 sm:py-6 lg:px-6">
//       <div className="mx-auto max-w-[1580px] space-y-7">

//         {/* Hero */}
//         <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-6 text-white shadow-sm sm:p-8">
//           <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

//           <div className="relative flex flex-wrap items-center justify-between gap-4">
//             <div>
//               <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
//                   JU Rentals
//                 </span>
//               </div>

//               <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
//                 Rental Vehicles
//               </h1>

//               <p className="mt-2 text-sm text-blue-100 sm:text-base">
//                 Register your vehicles and manage daily rental pricing.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
//               🚘
//             </div>
//           </div>
//         </section>

//         {/* Main layout */}
//         <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(380px,0.8fr)] lg:items-stretch">

//           {/* Add vehicle form */}
//           <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//               <div className="flex items-center gap-3">
//                 <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                   🚗
//                 </div>
//                 <div>
//                   <h2 className="text-base font-bold text-[#142B49]">
//                     Add a vehicle
//                   </h2>
//                   <p className="mt-0.5 text-xs text-gray-500">
//                     Enter your vehicle details below
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <form onSubmit={save} className="space-y-5 p-5 sm:p-6">

//               {error && (
//                 <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
//                   <span>⚠️</span>
//                   <p>{error}</p>
//                 </div>
//               )}

//               {/* Vehicle details */}
//               <div>
//                 <div className="mb-3 flex items-center gap-2">
//                   <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
//                   <h3 className="text-sm font-bold text-[#142B49]">
//                     Vehicle details
//                   </h3>
//                 </div>

//                 <div className="space-y-3">
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                       Vehicle category
//                     </label>
//                     <select
//                       className={fieldClass}
//                       value={categoryId}
//                       onChange={(e) => setCategoryId(e.target.value)}
//                       required
//                     >
//                       <option value="">Select category</option>
//                       {categories.map((c) => (
//                         <option key={c.id} value={c.id}>
//                           {c.name}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                         Vehicle model
//                       </label>
//                       <input
//                         className={fieldClass}
//                         placeholder="e.g. Swift Dzire"
//                         value={title}
//                         onChange={(e) => setTitle(e.target.value)}
//                         required
//                       />
//                     </div>

//                     <div>
//                       <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                         Registration number
//                       </label>
//                       <input
//                         className={fieldClass}
//                         placeholder="e.g. AP07AB1234"
//                         value={number}
//                         onChange={(e) => setNumber(e.target.value)}
//                         required
//                       />
//                     </div>
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                       Vehicle photo link
//                     </label>
//                     <input
//                       className={fieldClass}
//                       placeholder="Paste image URL"
//                       value={imageUrl}
//                       onChange={(e) => setImageUrl(e.target.value)}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Rental pricing */}
//               <div className="border-t border-[#F0E5DC] pt-5">
//                 <div className="mb-3 flex items-center gap-2">
//                   <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
//                   <h3 className="text-sm font-bold text-[#142B49]">
//                     Rental pricing
//                   </h3>
//                 </div>

//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                       Price per day (₹)
//                     </label>
//                     <input
//                       className={fieldClass}
//                       inputMode="decimal"
//                       placeholder="Enter daily price"
//                       value={price}
//                       onChange={(e) => setPrice(e.target.value)}
//                       required
//                     />
//                   </div>

//                   <div>
//                     <label className="mb-1.5 block text-xs font-semibold text-gray-600">
//                       Included kilometres/day
//                     </label>
//                     <input
//                       className={fieldClass}
//                       inputMode="numeric"
//                       placeholder="Kilometres"
//                       value={km}
//                       onChange={(e) => setKm(e.target.value)}
//                       required
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Rental options */}
//               <div className="border-t border-[#F0E5DC] pt-5">
//                 <div className="mb-3 flex items-center gap-2">
//                   <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
//                   <h3 className="text-sm font-bold text-[#142B49]">
//                     Rental options
//                   </h3>
//                 </div>

//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                   <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition hover:border-[#F47B20] hover:bg-orange-50">
//                     <input
//                       type="checkbox"
//                       className="h-4 w-4 accent-[#F47B20]"
//                       checked={withDriver}
//                       onChange={(e) => setWithDriver(e.target.checked)}
//                     />
//                     <div>
//                       <p className="text-sm font-semibold text-[#142B49]">
//                         With driver
//                       </p>
//                       <p className="mt-0.5 text-xs text-gray-500">
//                         Vehicle with a driver
//                       </p>
//                     </div>
//                   </label>

//                   <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition hover:border-[#F47B20] hover:bg-orange-50">
//                     <input
//                       type="checkbox"
//                       className="h-4 w-4 accent-[#F47B20]"
//                       checked={selfDrive}
//                       onChange={(e) => setSelfDrive(e.target.checked)}
//                     />
//                     <div>
//                       <p className="text-sm font-semibold text-[#142B49]">
//                         Self-drive
//                       </p>
//                       <p className="mt-0.5 text-xs text-gray-500">
//                         Customer drives the vehicle
//                       </p>
//                     </div>
//                   </label>
//                 </div>
//               </div>

//               {/* Price preview */}
//               {preview && (
//                 <div className="overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-r from-[#FFF3E8] to-[#FFFAF6]">
//                   <div className="flex items-center gap-2 border-b border-orange-100 px-4 py-3">
//                     <span className="text-lg">💰</span>
//                     <p className="text-sm font-bold text-[#142B49]">
//                       Price breakdown
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3 p-4">
//                     <div>
//                       <p className="text-xs text-gray-500">
//                         Customer pays
//                       </p>
//                       <p className="mt-1 text-lg font-bold text-[#D96510]">
//                         {formatPaise(preview.userPaysPaise)}
//                       </p>
//                       <p className="text-[11px] text-gray-500">
//                         Per day
//                       </p>
//                     </div>

//                     <div className="border-l border-orange-200 pl-4">
//                       <p className="text-xs text-gray-500">
//                         Your earnings
//                       </p>
//                       <p className="mt-1 text-lg font-bold text-green-700">
//                         {formatPaise(preview.youEarnPaise)}
//                       </p>
//                       <p className="text-[11px] text-gray-500">
//                         Per day
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* ERP note */}
//               <div className="flex items-start gap-2 rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
//                 <span className="text-base">ℹ️</span>
//                 <p className="text-xs leading-5 text-gray-600">
//                   Categories come from ERP. You set the daily price.
//                   Commission, platform fee, and GST stay in ERP.
//                 </p>
//               </div>

//               <button
//                 type="submit"
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
//               >
//                 <span>＋</span>
//                 Add vehicle
//               </button>
//             </form>
//           </section>

//           {/* My vehicles - equal height */}
//           <section className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//             <div className="border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
//               <div className="flex items-center justify-between gap-3">
//                 <div className="flex items-center gap-3">
//                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
//                     🚙
//                   </div>
//                   <div>
//                     <h2 className="text-base font-bold text-[#142B49]">
//                       My vehicles
//                     </h2>
//                     <p className="mt-0.5 text-xs text-gray-500">
//                       Your registered rental vehicles
//                     </p>
//                   </div>
//                 </div>

//                 <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-bold text-[#D96510]">
//                   {rows.length} vehicles
//                 </span>
//               </div>
//             </div>

//             <div className="flex flex-1 flex-col space-y-3 p-4 sm:p-5">
//               {rows.length === 0 ? (
//                 <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-[#FFFAF6] px-4 py-12 text-center">
//                   <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
//                     🚗
//                   </div>
//                   <h3 className="text-sm font-bold text-[#142B49]">
//                     No vehicles added yet
//                   </h3>
//                   <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-gray-500">
//                     Your registered rental vehicles will appear here.
//                   </p>
//                 </div>
//               ) : (
//                 rows.map((row) => (
//                   <div
//                     key={row.id}
//                     className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 transition-all hover:border-orange-200 hover:bg-[#FFFAF6]"
//                   >
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
//                       🚘
//                     </div>

//                     <div className="min-w-0 flex-1">
//                       <p className="truncate text-sm font-bold text-[#142B49]">
//                         {row.title}
//                       </p>
//                       <p className="mt-1 text-xs text-gray-500">
//                         Daily rental price
//                       </p>
//                     </div>

//                     <div className="shrink-0 text-right">
//                       <p className="text-sm font-bold text-[#D96510]">
//                         {formatPaise(row.pricePaise)}
//                       </p>
//                       <p className="text-[11px] text-gray-400">
//                         / day
//                       </p>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           </section>
//         </div>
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

export default function RentalsFleetPage() {
  const { t } = useLanguage();

  const [uid, setUid] = useState("");
  const [categories, setCategories] = useState<
    { id: string; name: string }[]
  >([]);
  const [money, setMoney] = useState<ModuleMoney | null>(null);
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [number, setNumber] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");
  const [km, setKm] = useState("120");
  const [withDriver, setWithDriver] = useState(false);
  const [selfDrive, setSelfDrive] = useState(true);
  const [rows, setRows] = useState<
    { id: string; title: string; pricePaise: number }[]
  >([]);
  const [error, setError] = useState("");

  useEffect(
    () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
    []
  );

  useEffect(() => {
    getDoc(doc(db, "system_config", "pricing")).then((snap) => {
      const row = (snap.data()?.byModule ?? {}).RENTALS ?? {};
      setMoney({
        commissionPercent: Number(row.commissionPercent ?? 0),
        platformFeePaise: Number(row.platformFeePaise ?? 0),
        gstPercent: Number(row.gstPercent ?? 0),
      });
    });

    return onSnapshot(
      query(
        collection(db, "categories"),
        where("moduleId", "==", "RENTALS")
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
        where("ownerMode", "==", "RENTALS")
      ),
      (snap) => {
        setRows(
          snap.docs.map((d) => ({
            id: d.id,
            title: String(d.data().title ?? ""),
            pricePaise: Number(d.data().pricePaise ?? 0),
          }))
        );
      }
    );
  }, [uid]);

  async function save(event: FormEvent) {
    event.preventDefault();

    if (!uid) return setError(t("rentalsFleetSignInFirst"));
    if (!money)
      return setError(t("rentalsFleetCommissionNotSet"));
    if (!withDriver && !selfDrive)
      return setError(t("rentalsFleetChooseOption"));

    const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

    await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
      captainId: uid,
      ownerMode: "RENTALS",
      categoryId,
      title,
      registrationNumber: number.toUpperCase(),
      imageUrl,
      pricePaise: Math.round(Number(price) * 100),
      includedKmPerDay: Number(km),
      withDriver,
      selfDrive,
      cityId: me.cityId ?? "",
      yardLat: me.yardLat ?? null,
      yardLng: me.yardLng ?? null,
      reviewStatus: "SUBMITTED",
      availability: "AVAILABLE",
    });

    setTitle("");
    setNumber("");
    setImageUrl("");
    setPrice("");
  }

  const preview =
    money && Number(price) > 0
      ? quote(Math.round(Number(price) * 100), money)
      : null;

  const fieldClass =
    "w-full rounded-xl border border-[#EADFD5] bg-white px-4 py-3 text-sm text-[#242424] outline-none transition placeholder:text-gray-400 focus:border-[#F47B20] focus:ring-2 focus:ring-orange-100";

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-3 py-5 pb-28 sm:px-5 sm:py-6 lg:px-6">
      <div className="mx-auto max-w-[1580px] space-y-7">
        {/* Hero */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#244968] p-6 text-white shadow-sm sm:p-8">
          <div className="absolute bottom-0 left-0 h-1.5 w-36 rounded-r-full bg-[#F47B20]" />

          <div className="relative flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-200/30 bg-orange-500/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-orange-100">
                  JU Rentals
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {t("rentalsFleetTitle")}
              </h1>

              <p className="mt-2 text-sm text-blue-100 sm:text-base">
                {t("rentalsFleetDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-200/20 bg-[#F47B20]/15 text-3xl">
              🚘
            </div>
          </div>
        </section>

        {/* Main layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(380px,0.8fr)] lg:items-stretch">
          {/* Add vehicle form */}
          <section className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                  🚗
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#142B49]">
                    {t("rentalsFleetAddVehicle")}
                  </h2>
                  <p className="mt-0.5 text-xs text-gray-500">
                    {t("rentalsFleetEnterDetails")}
                  </p>
                </div>
              </div>
            </div>

            <form onSubmit={save} className="space-y-5 p-5 sm:p-6">
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                  <span>⚠️</span>
                  <p>{error}</p>
                </div>
              )}

              {/* Vehicle details */}
              <div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
                  <h3 className="text-sm font-bold text-[#142B49]">
                    {t("rentalsFleetVehicleDetails")}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      {t("rentalsFleetVehicleCategory")}
                    </label>
                    <select
                      className={fieldClass}
                      value={categoryId}
                      onChange={(e) => setCategoryId(e.target.value)}
                      required
                    >
                      <option value="">
                        {t("rentalsFleetSelectCategory")}
                      </option>
                      {categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        {t("rentalsFleetVehicleModel")}
                      </label>
                      <input
                        className={fieldClass}
                        placeholder={t("rentalsFleetModelPlaceholder")}
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        {t("rentalsFleetRegistrationNumber")}
                      </label>
                      <input
                        className={fieldClass}
                        placeholder={t("rentalsFleetRegistrationPlaceholder")}
                        value={number}
                        onChange={(e) => setNumber(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      {t("rentalsFleetPhotoLink")}
                    </label>
                    <input
                      className={fieldClass}
                      placeholder={t("rentalsFleetImagePlaceholder")}
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Rental pricing */}
              <div className="border-t border-[#F0E5DC] pt-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
                  <h3 className="text-sm font-bold text-[#142B49]">
                    {t("rentalsFleetPricing")}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      {t("rentalsFleetPricePerDay")}
                    </label>
                    <input
                      className={fieldClass}
                      inputMode="decimal"
                      placeholder={t("rentalsFleetDailyPricePlaceholder")}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                      {t("rentalsFleetIncludedKm")}
                    </label>
                    <input
                      className={fieldClass}
                      inputMode="numeric"
                      placeholder={t("rentalsFleetKilometresPlaceholder")}
                      value={km}
                      onChange={(e) => setKm(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Rental options */}
              <div className="border-t border-[#F0E5DC] pt-5">
                <div className="mb-3 flex items-center gap-2">
                  <span className="h-5 w-1 rounded-full bg-[#F47B20]" />
                  <h3 className="text-sm font-bold text-[#142B49]">
                    {t("rentalsFleetOptions")}
                  </h3>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition hover:border-[#F47B20] hover:bg-orange-50">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[#F47B20]"
                      checked={withDriver}
                      onChange={(e) => setWithDriver(e.target.checked)}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#142B49]">
                        {t("rentalsFleetWithDriver")}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {t("rentalsFleetVehicleWithDriver")}
                      </p>
                    </div>
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition hover:border-[#F47B20] hover:bg-orange-50">
                    <input
                      type="checkbox"
                      className="h-4 w-4 accent-[#F47B20]"
                      checked={selfDrive}
                      onChange={(e) => setSelfDrive(e.target.checked)}
                    />
                    <div>
                      <p className="text-sm font-semibold text-[#142B49]">
                        {t("rentalsFleetSelfDrive")}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">
                        {t("rentalsFleetCustomerDrives")}
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Price preview */}
              {preview && (
                <div className="overflow-hidden rounded-2xl border border-orange-200 bg-gradient-to-r from-[#FFF3E8] to-[#FFFAF6]">
                  <div className="flex items-center gap-2 border-b border-orange-100 px-4 py-3">
                    <span className="text-lg">💰</span>
                    <p className="text-sm font-bold text-[#142B49]">
                      {t("rentalsFleetPriceBreakdown")}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-4">
                    <div>
                      <p className="text-xs text-gray-500">
                        {t("rentalsFleetCustomerPays")}
                      </p>
                      <p className="mt-1 text-lg font-bold text-[#D96510]">
                        {formatPaise(preview.userPaysPaise)}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        {t("rentalsFleetPerDay")}
                      </p>
                    </div>

                    <div className="border-l border-orange-200 pl-4">
                      <p className="text-xs text-gray-500">
                        {t("rentalsFleetYourEarnings")}
                      </p>
                      <p className="mt-1 text-lg font-bold text-green-700">
                        {formatPaise(preview.youEarnPaise)}
                      </p>
                      <p className="text-[11px] text-gray-500">
                        {t("rentalsFleetPerDay")}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ERP note */}
              <div className="flex items-start gap-2 rounded-xl border border-orange-100 bg-[#FFFAF6] p-3">
                <span className="text-base">ℹ️</span>
                <p className="text-xs leading-5 text-gray-600">
                  {t("rentalsFleetErpNote")}
                </p>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-3.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
              >
                <span>＋</span>
                {t("rentalsFleetAddVehicle")}
              </button>
            </form>
          </section>

          {/* My vehicles */}
          <section className="flex h-full flex-col overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
            <div className="border-b border-[#F0E5DC] bg-gradient-to-r from-[#FFFAF6] to-white px-5 py-4 sm:px-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-xl">
                    🚙
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[#142B49]">
                      {t("rentalsFleetMyVehicles")}
                    </h2>
                    <p className="mt-0.5 text-xs text-gray-500">
                      {t("rentalsFleetRegisteredVehicles")}
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-orange-100 px-3 py-1.5 text-xs font-bold text-[#D96510]">
                  {rows.length} {t("rentalsFleetVehiclesCount")}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col space-y-3 p-4 sm:p-5">
              {rows.length === 0 ? (
                <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-dashed border-orange-200 bg-[#FFFAF6] px-4 py-12 text-center">
                  <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0E3] text-2xl">
                    🚗
                  </div>
                  <h3 className="text-sm font-bold text-[#142B49]">
                    {t("rentalsFleetNoVehicles")}
                  </h3>
                  <p className="mx-auto mt-2 max-w-xs text-xs leading-5 text-gray-500">
                    {t("rentalsFleetNoVehiclesDescription")}
                  </p>
                </div>
              ) : (
                rows.map((row) => (
                  <div
                    key={row.id}
                    className="flex items-center gap-3 rounded-2xl border border-[#F0E5DC] bg-white p-4 transition-all hover:border-orange-200 hover:bg-[#FFFAF6]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
                      🚘
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#142B49]">
                        {row.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {t("rentalsFleetDailyRentalPrice")}
                      </p>
                    </div>

                    <div className="shrink-0 text-right">
                      <p className="text-sm font-bold text-[#D96510]">
                        {formatPaise(row.pricePaise)}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        / {t("rentalsFleetDay")}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
