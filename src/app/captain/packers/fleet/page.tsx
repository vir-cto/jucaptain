// // // // "use client";
// // // // import { FormEvent, useEffect, useState } from "react";
// // // // import { collection, doc, getDoc, onSnapshot, query, where } from "firebase/firestore";
// // // // import { getFunctions, httpsCallable } from "firebase/functions";
// // // // import { app, auth, db } from "@/lib/firebase";
// // // // import { onAuthStateChanged } from "firebase/auth";
// // // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // // import { formatPaise } from "@/utils/currency";

// // // // const COLLECTION = "packers_categories";
// // // // const MODULE_KEY = "RENTALS";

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








// // // "use client";
// // // import { FormEvent, useEffect, useState } from "react";
// // // import { collection, doc, getDoc, onSnapshot, query, setDoc, where } from "firebase/firestore";
// // // import { auth, db } from "@/lib/firebase";
// // // import { onAuthStateChanged } from "firebase/auth";
// // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // import { formatPaise } from "@/utils/currency";

// // // const COLLECTION = "packers_categories";
// // // const MODULE_KEY = "PACKERS";

// // // export default function FleetPage() {
// // //   const [uid, setUid] = useState("");
// // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // //   const [categoryId, setCategoryId] = useState("");
// // //   const [title, setTitle] = useState("");
// // //   const [number, setNumber] = useState("");
// // //   const [price, setPrice] = useState("");
// // //   const [withCrew, setWithCrew] = useState(false);
// // //   const [withoutCrew, setWithoutCrew] = useState(true);
// // //   const [rows, setRows] = useState<{ id: string; title: string; pricePaise: number }[]>([]);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);
// // //   useEffect(() => {
// // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // //       const row = (snap.data()?.byModule ?? {})[MODULE_KEY] ?? {};
// // //       setMoney({ commissionPercent: Number(row.commissionPercent ?? 0), platformFeePaise: Number(row.platformFeePaise ?? 0), gstPercent: Number(row.gstPercent ?? 0) });
// // //     });
// // //     return onSnapshot(query(collection(db, COLLECTION), where("status", "==", "ACTIVE")), (snap) => {
// // //       setCategories(snap.docs.map((d) => ({ id: d.id, name: String(d.data().name ?? d.id) })));
// // //     });
// // //   }, []);
// // //   useEffect(() => {
// // //     if (!uid) return;
// // //     return onSnapshot(query(collection(db, "captain_vehicles"), where("captainId", "==", uid)), (snap) => {
// // //       setRows(snap.docs.map((d) => ({ id: d.id, title: String(d.data().title ?? d.data().model ?? ""), pricePaise: Number(d.data().pricePaise ?? 0) })));
// // //     });
// // //   }, [uid]);

// // //   async function save(event: FormEvent) {
// // //     event.preventDefault();
// // //     if (!uid) return setError("Sign in first.");
// // //     if (!money) return setError("ERP has not set commission for this module.");
// // //     if (!categories.length) return setError("ERP has not added categories yet.");
// // //     setError("");
// // //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// // //       captainId: uid,
// // //       categoryId,
// // //       title,
// // //       pricePaise: Math.round(Number(price) * 100),
// // //       registrationNumber: number.toUpperCase(),
// // //       withDriver: withCrew,
// // //       selfDrive: withoutCrew,
// // //       ownerMode: MODULE_KEY,
// // //       reviewStatus: "SUBMITTED",
// // //       availability: "AVAILABLE",
// // //     });
// // //     setTitle(""); setPrice(""); setNumber("");
// // //   }

// // //   const preview = money && Number(price) > 0 ? quote(Math.round(Number(price) * 100), money) : null;
// // //   return (
// // //     <form onSubmit={save} className="mx-auto max-w-md space-y-3 p-4">
// // //       <h1 className="text-xl font-semibold">Vehicles</h1>
// // //       <p className="text-sm text-gray-500">Categories come from ERP. Your price is per day. Commission, platform fee, and GST are added from ERP.</p>
// // //       {error && <p className="text-sm text-red-600">{error}</p>}
// // //       <select className="w-full rounded-lg border px-3 py-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
// // //         <option value="">Category</option>
// // //         {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// // //       </select>
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Model" value={title} onChange={(e) => setTitle(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Vehicle number" value={number} onChange={(e) => setNumber(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Your price, rupees" value={price} onChange={(e) => setPrice(e.target.value)} required />
// // //       <label className="block text-sm"><input type="checkbox" checked={withCrew} onChange={(e) => setWithCrew(e.target.checked)} /> With driver</label>
// // //       <label className="block text-sm"><input type="checkbox" checked={withoutCrew} onChange={(e) => setWithoutCrew(e.target.checked)} /> Without driver</label>
// // //       {preview && <p className="rounded-lg bg-gray-50 p-3 text-sm">User pays {formatPaise(preview.userPaysPaise)}. You earn {formatPaise(preview.youEarnPaise)}.</p>}
// // //       <button className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white">Add vehicle</button>
// // //       <ul className="text-sm">{rows.map((row) => <li key={row.id}>{row.title} · {formatPaise(row.pricePaise)}</li>)}</ul>
// // //     </form>
// // //   );
// // // }























// // // "use client";
// // // import { FormEvent, useEffect, useState } from "react";
// // // import { collection, doc, getDoc, onSnapshot, query, setDoc, where } from "firebase/firestore";
// // // import { onAuthStateChanged } from "firebase/auth";
// // // import { auth, db } from "@/lib/firebase";
// // // import { quote, type ModuleMoney } from "@/lib/company-money";
// // // import { formatPaise } from "@/utils/currency";

// // // export default function PackersCatalogPage() {
// // //   const [uid, setUid] = useState("");
// // //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// // //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// // //   const [categoryId, setCategoryId] = useState("");
// // //   const [title, setTitle] = useState("");
// // //   const [vehicle, setVehicle] = useState("");
// // //   const [crew, setCrew] = useState("2");
// // //   const [price, setPrice] = useState("");
// // //   const [rows, setRows] = useState<{ id: string; title: string; pricePaise: number }[]>([]);
// // //   const [error, setError] = useState("");

// // //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);
// // //   useEffect(() => {
// // //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// // //       const row = (snap.data()?.byModule ?? {}).PACKERS ?? {};
// // //       setMoney({
// // //         commissionPercent: Number(row.commissionPercent ?? 0),
// // //         platformFeePaise: Number(row.platformFeePaise ?? 0),
// // //         gstPercent: Number(row.gstPercent ?? 0),
// // //       });
// // //     });
// // //     return onSnapshot(query(collection(db, "packers_categories"), where("status", "==", "ACTIVE")), (snap) => {
// // //       setCategories(snap.docs.map((d) => ({ id: d.id, name: String(d.data().name ?? d.id) })));
// // //     });
// // //   }, []);
// // //   useEffect(() => {
// // //     if (!uid) return;
// // //     return onSnapshot(query(collection(db, "captain_vehicles"), where("captainId", "==", uid), where("ownerMode", "==", "PACKERS")), (snap) => {
// // //       setRows(snap.docs.map((d) => ({ id: d.id, title: String(d.data().title ?? ""), pricePaise: Number(d.data().pricePaise ?? 0) })));
// // //     });
// // //   }, [uid]);

// // //   async function save(event: FormEvent) {
// // //     event.preventDefault();
// // //     if (!uid) return setError("Sign in first.");
// // //     if (!money) return setError("ERP has not set commission for this module.");
// // //     if (!categories.length) return setError("ERP has not added house sizes yet.");
// // //     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};
// // //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// // //       captainId: uid,
// // //       ownerMode: "PACKERS",
// // //       categoryId,
// // //       title,
// // //       vehicleLabel: vehicle,
// // //       crewSize: Number(crew),
// // //       pricePaise: Math.round(Number(price) * 100),
// // //       cityId: me.cityId ?? "",
// // //       yardLat: me.yardLat ?? null,
// // //       yardLng: me.yardLng ?? null,
// // //       reviewStatus: "SUBMITTED",
// // //       availability: "AVAILABLE",
// // //     });
// // //     setTitle(""); setVehicle(""); setPrice("");
// // //   }

// // //   const preview = money && Number(price) > 0 ? quote(Math.round(Number(price) * 100), money) : null;
// // //   return (
// // //     <form onSubmit={save} className="mx-auto max-w-md space-y-3 p-4">
// // //       <h1 className="text-xl font-semibold">Shift packages</h1>
// // //       <p className="text-sm text-gray-500">House sizes come from ERP. You set the package price, crew, and vehicle. Commission, platform fee, and GST stay in ERP.</p>
// // //       {error && <p className="text-sm text-red-600">{error}</p>}
// // //       <select className="w-full rounded-lg border px-3 py-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
// // //         <option value="">House size</option>
// // //         {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// // //       </select>
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Package name, for example 3 BHK with crew" value={title} onChange={(e) => setTitle(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Vehicle, for example 14 ft truck" value={vehicle} onChange={(e) => setVehicle(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Crew size" value={crew} onChange={(e) => setCrew(e.target.value)} required />
// // //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Package price, rupees" value={price} onChange={(e) => setPrice(e.target.value)} required />
// // //       {preview && <p className="rounded-lg bg-gray-50 p-3 text-sm">User pays {formatPaise(preview.userPaysPaise)}. You earn {formatPaise(preview.youEarnPaise)}.</p>}
// // //       <button className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white">Add package</button>
// // //       <ul className="text-sm">{rows.map((row) => <li key={row.id}>{row.title} · {formatPaise(row.pricePaise)}</li>)}</ul>
// // //     </form>
// // //   );
// // // }














// // "use client";
// // import { FormEvent, useEffect, useState } from "react";
// // import { collection, doc, getDoc, onSnapshot, query, setDoc, where } from "firebase/firestore";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { auth, db } from "@/lib/firebase";
// // import { quote, type ModuleMoney } from "@/lib/company-money";
// // import { formatPaise } from "@/utils/currency";

// // export default function PackersCatalogPage() {
// //   const [uid, setUid] = useState("");
// //   const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
// //   const [money, setMoney] = useState<ModuleMoney | null>(null);
// //   const [categoryId, setCategoryId] = useState("");
// //   const [title, setTitle] = useState("");
// //   const [vehicle, setVehicle] = useState("");
// //   const [crew, setCrew] = useState("3");
// //   const [price, setPrice] = useState("");
// //   const [rows, setRows] = useState<{ id: string; title: string; pricePaise: number; crew: number }[]>([]);
// //   const [error, setError] = useState("");

// //   useEffect(() => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")), []);
// //   useEffect(() => {
// //     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
// //       const row = (snap.data()?.byModule ?? {}).PACKERS ?? {};
// //       setMoney({ commissionPercent: Number(row.commissionPercent ?? 0), platformFeePaise: Number(row.platformFeePaise ?? 0), gstPercent: Number(row.gstPercent ?? 0) });
// //     });
// //     return onSnapshot(query(collection(db, "packers_categories"), where("status", "==", "ACTIVE")), (snap) => {
// //       setCategories(snap.docs.map((d) => ({ id: d.id, name: String(d.data().name ?? d.id) })));
// //     });
// //   }, []);
// //   useEffect(() => {
// //     if (!uid) return;
// //     return onSnapshot(query(collection(db, "captain_vehicles"), where("captainId", "==", uid), where("ownerMode", "==", "PACKERS")), (snap) => {
// //       setRows(snap.docs.map((d) => ({ id: d.id, title: String(d.data().title ?? ""), pricePaise: Number(d.data().pricePaise ?? 0), crew: Number(d.data().crewSize ?? 0) })));
// //     });
// //   }, [uid]);

// //   async function save(event: FormEvent) {
// //     event.preventDefault();
// //     if (!uid) return setError("Sign in first.");
// //     if (!money) return setError("ERP has not set the Packers commission.");
// //     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};
// //     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
// //       captainId: uid,
// //       ownerMode: "PACKERS",
// //       categoryId,
// //       title,
// //       vehicleLabel: vehicle,
// //       crewSize: Number(crew),
// //       pricePaise: Math.round(Number(price) * 100),
// //       cityId: me.cityId ?? "",
// //       yardLat: me.yardLat ?? null,
// //       yardLng: me.yardLng ?? null,
// //       reviewStatus: "SUBMITTED",
// //       availability: "AVAILABLE",
// //     });
// //     setTitle(""); setVehicle(""); setPrice("");
// //   }

// //   const preview = money && Number(price) > 0 ? quote(Math.round(Number(price) * 100), money) : null;
// //   return (
// //     <form onSubmit={save} className="mx-auto max-w-md space-y-3 p-4">
// //       <h1 className="text-xl font-semibold">Shift packages</h1>
// //       <p className="text-sm text-gray-500">House sizes come from ERP. You set the crew, the vehicle, and one package price.</p>
// //       {error && <p className="text-sm text-red-600">{error}</p>}
// //       <select className="w-full rounded-lg border px-3 py-2" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
// //         <option value="">House size</option>
// //         {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// //       </select>
// //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Package name" value={title} onChange={(e) => setTitle(e.target.value)} required />
// //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Vehicle, for example 14 ft truck" value={vehicle} onChange={(e) => setVehicle(e.target.value)} required />
// //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Crew size" value={crew} onChange={(e) => setCrew(e.target.value)} required />
// //       <input className="w-full rounded-lg border px-3 py-2" placeholder="Package price, rupees" value={price} onChange={(e) => setPrice(e.target.value)} required />
// //       {preview && <p className="rounded-lg bg-gray-50 p-3 text-sm">User pays {formatPaise(preview.userPaysPaise)}. You earn {formatPaise(preview.youEarnPaise)}.</p>}
// //       <button className="w-full rounded-lg bg-orange-500 py-3 text-sm font-semibold text-white">Add package</button>
// //       <ul className="text-sm">{rows.map((row) => <li key={row.id}>{row.title} · crew {row.crew} · {formatPaise(row.pricePaise)}</li>)}</ul>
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

// export default function PackersCatalogPage() {
//   const [uid, setUid] = useState("");
//   const [categories, setCategories] = useState<
//     { id: string; name: string }[]
//   >([]);
//   const [money, setMoney] = useState<ModuleMoney | null>(null);
//   const [categoryId, setCategoryId] = useState("");
//   const [title, setTitle] = useState("");
//   const [vehicle, setVehicle] = useState("");
//   const [crew, setCrew] = useState("3");
//   const [price, setPrice] = useState("");
//   const [rows, setRows] = useState<
//     { id: string; title: string; pricePaise: number; crew: number }[]
//   >([]);
//   const [error, setError] = useState("");

//   useEffect(
//     () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
//     []
//   );

//   useEffect(() => {
//     getDoc(doc(db, "system_config", "pricing")).then((snap) => {
//       const row = (snap.data()?.byModule ?? {}).PACKERS ?? {};

//       setMoney({
//         commissionPercent: Number(row.commissionPercent ?? 0),
//         platformFeePaise: Number(row.platformFeePaise ?? 0),
//         gstPercent: Number(row.gstPercent ?? 0),
//       });
//     });

//     return onSnapshot(
//       query(
//         collection(db, "categories"),
//         where("moduleId", "==", "PACKERS")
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
//         where("ownerMode", "==", "PACKERS")
//       ),
//       (snap) => {
//         setRows(
//           snap.docs.map((d) => ({
//             id: d.id,
//             title: String(d.data().title ?? ""),
//             pricePaise: Number(d.data().pricePaise ?? 0),
//             crew: Number(d.data().crewSize ?? 0),
//           }))
//         );
//       }
//     );
//   }, [uid]);

//   async function save(event: FormEvent) {
//     event.preventDefault();

//     if (!uid) return setError("Sign in first.");
//     if (!money) return setError("ERP has not set the Packers commission.");

//     const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

//     await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
//       captainId: uid,
//       ownerMode: "PACKERS",
//       categoryId,
//       title,
//       vehicleLabel: vehicle,
//       crewSize: Number(crew),
//       pricePaise: Math.round(Number(price) * 100),
//       cityId: me.cityId ?? "",
//       yardLat: me.yardLat ?? null,
//       yardLng: me.yardLng ?? null,
//       reviewStatus: "SUBMITTED",
//       availability: "AVAILABLE",
//     });

//     setTitle("");
//     setVehicle("");
//     setPrice("");
//   }

//   const preview =
//     money && Number(price) > 0
//       ? quote(Math.round(Number(price) * 100), money)
//       : null;

//   const inputClass =
//     "w-full min-w-0 rounded-xl border border-[#EADFD5] bg-white px-4 py-3.5 text-sm font-medium text-[#292524] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/10";

//   return (
//     <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6] px-4 py-5 sm:px-6 lg:px-8">
//       <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-24">

//         {/* PAGE HEADER */}
//         <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
//           <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
//           <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

//           <div className="relative flex items-center justify-between gap-5">
//             <div className="min-w-0">
//               <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
//                 JU Captain · Packers & Movers
//               </p>

//               <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
//                 Shift Packages
//               </h1>

//               <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
//                 Create and manage your house-shifting packages, vehicle details and crew pricing.
//               </p>
//             </div>

//             <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
//               📦
//             </div>
//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
//         </section>

//         {/* PAGE CONTENT */}
//         <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">

//           {/* ADD PACKAGE FORM */}
//           <section className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

//             <div className="flex items-center gap-4 border-b border-[#F0E5DC] bg-[#FFF8F2] p-5 sm:p-6">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                 🚚
//               </div>

//               <div className="min-w-0">
//                 <h2 className="text-lg font-black text-[#142B49]">
//                   Add New Package
//                 </h2>
//                 <p className="mt-1 text-xs text-[#888888]">
//                   Enter your shifting package details
//                 </p>
//               </div>
//             </div>

//             <form onSubmit={save} className="space-y-5 p-5 sm:p-7">

//               {/* DESCRIPTION */}
//               <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                 <p className="text-sm leading-6 text-[#777777]">
//                   House sizes come from ERP. You set the crew, the vehicle, and one package price.
//                 </p>
//               </div>

//               {error && (
//                 <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
//                   {error}
//                 </div>
//               )}

//               {/* HOUSE SIZE */}
//               <div className="space-y-2">
//                 <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
//                   House Size
//                 </label>

//                 <select
//                   className={inputClass}
//                   value={categoryId}
//                   onChange={(e) => setCategoryId(e.target.value)}
//                   required
//                 >
//                   <option value="">Select house size</option>
//                   {categories.map((c) => (
//                     <option key={c.id} value={c.id}>
//                       {c.name}
//                     </option>
//                   ))}
//                 </select>
//               </div>

//               {/* PACKAGE NAME */}
//               <div className="space-y-2">
//                 <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
//                   Package Name
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="e.g. Standard Home Shifting"
//                   value={title}
//                   onChange={(e) => setTitle(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* VEHICLE */}
//               <div className="space-y-2">
//                 <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
//                   Vehicle Details
//                 </label>

//                 <input
//                   className={inputClass}
//                   placeholder="Vehicle, for example 14 ft truck"
//                   value={vehicle}
//                   onChange={(e) => setVehicle(e.target.value)}
//                   required
//                 />
//               </div>

//               {/* CREW AND PRICE */}
//               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//                 <div className="space-y-2">
//                   <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
//                     Crew Size
//                   </label>

//                   <input
//                     className={inputClass}
//                     placeholder="Crew size"
//                     value={crew}
//                     onChange={(e) => setCrew(e.target.value)}
//                     required
//                   />
//                 </div>

//                 <div className="space-y-2">
//                   <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
//                     Package Price (₹)
//                   </label>

//                   <input
//                     className={inputClass}
//                     placeholder="Enter package price"
//                     value={price}
//                     onChange={(e) => setPrice(e.target.value)}
//                     required
//                   />
//                 </div>
//               </div>

//               {/* PRICE PREVIEW */}
//               {preview && (
//                 <div className="overflow-hidden rounded-2xl border border-[#F4D6C0] bg-[#FFF8F2]">
//                   <div className="border-b border-[#F4D6C0] px-4 py-3">
//                     <p className="text-xs font-extrabold uppercase tracking-wider text-[#D96510]">
//                       Package Price Preview
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-2 gap-3 p-4">
//                     <div className="min-w-0">
//                       <p className="text-xs text-[#888888]">
//                         User Pays
//                       </p>
//                       <p className="mt-1 break-words text-xl font-black text-[#142B49]">
//                         {formatPaise(preview.userPaysPaise)}
//                       </p>
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-xs text-[#888888]">
//                         You Earn
//                       </p>
//                       <p className="mt-1 break-words text-xl font-black text-emerald-700">
//                         {formatPaise(preview.youEarnPaise)}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* SUBMIT */}
//               <button
//                 type="submit"
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99]"
//               >
//                 <span className="text-lg">＋</span>
//                 Add Package
//               </button>
//             </form>
//           </section>

//           {/* EXISTING PACKAGES */}
//           <section className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

//             <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] bg-[#FFF8F2] p-5 sm:p-6">
//               <div className="flex min-w-0 items-center gap-3">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
//                   📋
//                 </div>

//                 <div className="min-w-0">
//                   <h2 className="text-lg font-black text-[#142B49]">
//                     My Packages
//                   </h2>
//                   <p className="mt-1 text-xs text-[#888888]">
//                     Your submitted package list
//                   </p>
//                 </div>
//               </div>

//               <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E4] px-3 text-sm font-black text-[#D96510]">
//                 {rows.length}
//               </span>
//             </div>

//             <div className="space-y-3 p-5 sm:p-6">

//               {rows.length === 0 ? (
//                 <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#EADFD5] bg-[#FFFAF6] px-5 py-12 text-center">
//                   <span className="text-4xl">📦</span>

//                   <h3 className="mt-4 text-sm font-extrabold text-[#142B49]">
//                     No packages added yet
//                   </h3>

//                   <p className="mt-2 max-w-xs text-xs leading-5 text-[#888888]">
//                     Your packages will appear here after you submit them.
//                   </p>
//                 </div>
//               ) : (
//                 rows.map((row) => (
//                   <div
//                     key={row.id}
//                     className="rounded-2xl border border-[#F0E5DC] bg-white p-4 transition hover:border-[#F4C9A9] hover:bg-[#FFFAF6]"
//                   >
//                     <div className="flex min-w-0 items-start justify-between gap-3">
//                       <div className="flex min-w-0 items-center gap-3">
//                         <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//                           🚚
//                         </div>

//                         <div className="min-w-0">
//                           <h3 className="break-words text-sm font-extrabold text-[#142B49]">
//                             {row.title}
//                           </h3>

//                           <p className="mt-1 text-xs text-[#888888]">
//                             Crew size: {row.crew}
//                           </p>
//                         </div>
//                       </div>

//                       <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
//                         Submitted
//                       </span>
//                     </div>

//                     <div className="mt-4 flex items-center justify-between border-t border-[#F0E5DC] pt-3">
//                       <span className="text-xs font-medium text-[#888888]">
//                         Package Price
//                       </span>

//                       <span className="text-lg font-black text-[#D96510]">
//                         {formatPaise(row.pricePaise)}
//                       </span>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//           </section>
//         </div>

//         <p className="pb-2 text-center text-[10px] font-medium text-[#AAAAAA]">
//           JU Captain · Packers & Movers
//         </p>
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

export default function PackersCatalogPage() {
  const { t } = useLanguage();

  const [uid, setUid] = useState("");
  const [categories, setCategories] = useState<
    { id: string; name: string }[]
  >([]);
  const [money, setMoney] = useState<ModuleMoney | null>(null);
  const [categoryId, setCategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [vehicle, setVehicle] = useState("");
  const [crew, setCrew] = useState("3");
  const [price, setPrice] = useState("");
  const [rows, setRows] = useState<
    { id: string; title: string; pricePaise: number; crew: number }[]
  >([]);
  const [error, setError] = useState("");

  useEffect(
    () => onAuthStateChanged(auth, (u) => setUid(u?.uid ?? "")),
    []
  );

  useEffect(() => {
    getDoc(doc(db, "system_config", "pricing")).then((snap) => {
      const row = (snap.data()?.byModule ?? {}).PACKERS ?? {};

      setMoney({
        commissionPercent: Number(row.commissionPercent ?? 0),
        platformFeePaise: Number(row.platformFeePaise ?? 0),
        gstPercent: Number(row.gstPercent ?? 0),
      });
    });

    return onSnapshot(
      query(
        collection(db, "categories"),
        where("moduleId", "==", "PACKERS")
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
        where("ownerMode", "==", "PACKERS")
      ),
      (snap) => {
        setRows(
          snap.docs.map((d) => ({
            id: d.id,
            title: String(d.data().title ?? ""),
            pricePaise: Number(d.data().pricePaise ?? 0),
            crew: Number(d.data().crewSize ?? 0),
          }))
        );
      }
    );
  }, [uid]);

  async function save(event: FormEvent) {
    event.preventDefault();

    if (!uid) return setError(t("packersCatalogSignInFirst"));
    if (!money) return setError(t("packersCatalogCommissionNotSet"));

    const me = (await getDoc(doc(db, "captains", uid))).data() ?? {};

    await setDoc(doc(db, "captain_vehicles", `${uid}_${Date.now()}`), {
      captainId: uid,
      ownerMode: "PACKERS",
      categoryId,
      title,
      vehicleLabel: vehicle,
      crewSize: Number(crew),
      pricePaise: Math.round(Number(price) * 100),
      cityId: me.cityId ?? "",
      yardLat: me.yardLat ?? null,
      yardLng: me.yardLng ?? null,
      reviewStatus: "SUBMITTED",
      availability: "AVAILABLE",
    });

    setTitle("");
    setVehicle("");
    setPrice("");
  }

  const preview =
    money && Number(price) > 0
      ? quote(Math.round(Number(price) * 100), money)
      : null;

  const inputClass =
    "w-full min-w-0 rounded-xl border border-[#EADFD5] bg-white px-4 py-3.5 text-sm font-medium text-[#292524] outline-none transition placeholder:text-[#A3A3A3] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/10";

  return (
    <main className="box-border min-h-screen w-full min-w-0 bg-[#FFFAF6] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1500px] space-y-7 pb-24">

        {/* PAGE HEADER */}
        <section className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-r from-[#142B49] via-[#193653] to-[#203F5D] p-6 text-white shadow-md sm:p-7 lg:p-8">
          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/5" />
          <div className="pointer-events-none absolute -bottom-24 right-1/3 h-56 w-56 rounded-full bg-[#F47B20]/15" />

          <div className="relative flex items-center justify-between gap-5">
            <div className="min-w-0">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#F4A261]">
                JU Captain · {t("packersCatalogServiceName")}
              </p>

              <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
                {t("packersCatalogPageTitle")}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
                {t("packersCatalogPageDescription")}
              </p>
            </div>

            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-4xl">
              📦
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#F47B20] to-[#D96510]" />
        </section>

        {/* PAGE CONTENT */}
        <div className="grid w-full min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">

          {/* ADD PACKAGE FORM */}
          <section className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

            <div className="flex items-center gap-4 border-b border-[#F0E5DC] bg-[#FFF8F2] p-5 sm:p-6">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                🚚
              </div>

              <div className="min-w-0">
                <h2 className="text-lg font-black text-[#142B49]">
                  {t("packersCatalogAddPackage")}
                </h2>
                <p className="mt-1 text-xs text-[#888888]">
                  {t("packersCatalogEnterDetails")}
                </p>
              </div>
            </div>

            <form onSubmit={save} className="space-y-5 p-5 sm:p-7">

              {/* DESCRIPTION */}
              <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                <p className="text-sm leading-6 text-[#777777]">
                  {t("packersCatalogPackageDescription")}
                </p>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              {/* HOUSE SIZE */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
                  {t("packersCatalogHouseSize")}
                </label>

                <select
                  className={inputClass}
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  required
                >
                  <option value="">{t("packersCatalogSelectHouseSize")}</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* PACKAGE NAME */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
                  {t("packersCatalogPackageName")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("packersCatalogPackageNamePlaceholder")}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* VEHICLE */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
                  {t("packersCatalogVehicleDetails")}
                </label>

                <input
                  className={inputClass}
                  placeholder={t("packersCatalogVehiclePlaceholder")}
                  value={vehicle}
                  onChange={(e) => setVehicle(e.target.value)}
                  required
                />
              </div>

              {/* CREW AND PRICE */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="space-y-2">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
                    {t("packersCatalogCrewSize")}
                  </label>

                  <input
                    className={inputClass}
                    placeholder={t("packersCatalogCrewSizePlaceholder")}
                    value={crew}
                    onChange={(e) => setCrew(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-[#555555]">
                    {t("packersCatalogPackagePrice")}
                  </label>

                  <input
                    className={inputClass}
                    placeholder={t("packersCatalogPricePlaceholder")}
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* PRICE PREVIEW */}
              {preview && (
                <div className="overflow-hidden rounded-2xl border border-[#F4D6C0] bg-[#FFF8F2]">
                  <div className="border-b border-[#F4D6C0] px-4 py-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#D96510]">
                      {t("packersCatalogPricePreview")}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 p-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#888888]">
                        {t("packersCatalogUserPays")}
                      </p>
                      <p className="mt-1 break-words text-xl font-black text-[#142B49]">
                        {formatPaise(preview.userPaysPaise)}
                      </p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-[#888888]">
                        {t("packersCatalogYouEarn")}
                      </p>
                      <p className="mt-1 break-words text-xl font-black text-emerald-700">
                        {formatPaise(preview.youEarnPaise)}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-5 py-4 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] active:scale-[0.99]"
              >
                <span className="text-lg">＋</span>
                {t("packersCatalogAddPackage")}
              </button>
            </form>
          </section>

          {/* EXISTING PACKAGES */}
          <section className="min-w-0 overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">

            <div className="flex items-center justify-between gap-3 border-b border-[#F0E5DC] bg-[#FFF8F2] p-5 sm:p-6">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF0E4] text-2xl">
                  📋
                </div>

                <div className="min-w-0">
                  <h2 className="text-lg font-black text-[#142B49]">
                    {t("packersCatalogMyPackages")}
                  </h2>
                  <p className="mt-1 text-xs text-[#888888]">
                    {t("packersCatalogSubmittedList")}
                  </p>
                </div>
              </div>

              <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF0E4] px-3 text-sm font-black text-[#D96510]">
                {rows.length}
              </span>
            </div>

            <div className="space-y-3 p-5 sm:p-6">

              {rows.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#EADFD5] bg-[#FFFAF6] px-5 py-12 text-center">
                  <span className="text-4xl">📦</span>

                  <h3 className="mt-4 text-sm font-extrabold text-[#142B49]">
                    {t("packersCatalogNoPackages")}
                  </h3>

                  <p className="mt-2 max-w-xs text-xs leading-5 text-[#888888]">
                    {t("packersCatalogNoPackagesDescription")}
                  </p>
                </div>
              ) : (
                rows.map((row) => (
                  <div
                    key={row.id}
                    className="rounded-2xl border border-[#F0E5DC] bg-white p-4 transition hover:border-[#F4C9A9] hover:bg-[#FFFAF6]"
                  >
                    <div className="flex min-w-0 items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                          🚚
                        </div>

                        <div className="min-w-0">
                          <h3 className="break-words text-sm font-extrabold text-[#142B49]">
                            {row.title}
                          </h3>

                          <p className="mt-1 text-xs text-[#888888]">
                            {t("packersCatalogCrewSize")}: {row.crew}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                        {t("packersCatalogSubmitted")}
                      </span>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#F0E5DC] pt-3">
                      <span className="text-xs font-medium text-[#888888]">
                        {t("packersCatalogPackagePrice")}
                      </span>

                      <span className="text-lg font-black text-[#D96510]">
                        {formatPaise(row.pricePaise)}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        <p className="pb-2 text-center text-[10px] font-medium text-[#AAAAAA]">
          JU Captain · {t("packersCatalogServiceName")}
        </p>
      </div>
    </main>
  );
}
