// // // src/components/registration/LocationStep.tsx
// // "use client";

// // import type { LocationStepData } from "@/types/captain-registration";

// // interface Props {
// //   value: LocationStepData;
// //   onChange: (v: LocationStepData) => void;
// //   onNext: () => void;
// // }

// // const POPULAR_CITIES = ["Hyderabad", "Secunderabad", "Vijayawada", "Visakhapatnam", "Warangal"];

// // export function LocationStep({ value, onChange, onNext }: Props) {
// //   const canContinue =
// //     value.serviceCity.trim().length > 1 &&
// //     value.serviceDistrict.trim().length > 1;

// //   return (
// //     <div className="space-y-6">
// //       {/* Step Header */}
// //       <div>
// //         <div className="flex items-center gap-2 mb-1.5">
// //           <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-blue-700 text-sm font-black">
// //             📍
// //           </span>
// //           <h2 className="text-xl font-black text-slate-900 tracking-tight">
// //             Operating Location
// //           </h2>
// //         </div>
// //         <p className="text-xs font-medium text-slate-500 leading-relaxed">
// //           Select where you are located and the primary city where you want to accept customer orders.
// //         </p>
// //       </div>

// //       {/* Inputs */}
// //       <div className="space-y-4">
// //         <div>
// //           <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-700">
// //             Service City <span className="text-rose-500">*</span>
// //           </label>
// //           <div className="relative">
// //             <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
// //               🏙️
// //             </span>
// //             <input
// //               className="w-full rounded-2xl border border-slate-300 py-3 pl-10 pr-4 text-sm font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
// //               placeholder="e.g. Hyderabad"
// //               value={value.serviceCity}
// //               onChange={(e) =>
// //                 onChange({ ...value, serviceCity: e.target.value })
// //               }
// //             />
// //           </div>

// //           {/* Quick chips */}
// //           <div className="mt-2 flex flex-wrap items-center gap-1.5">
// //             <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mr-1">
// //               Suggestions:
// //             </span>
// //             {POPULAR_CITIES.map((c) => (
// //               <button
// //                 key={c}
// //                 type="button"
// //                 onClick={() =>
// //                   onChange({
// //                     ...value,
// //                     serviceCity: c,
// //                     serviceDistrict: value.serviceDistrict || c,
// //                   })
// //                 }
// //                 className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition"
// //               >
// //                 {c}
// //               </button>
// //             ))}
// //           </div>
// //         </div>

// //         <div>
// //           <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-700">
// //             Service District <span className="text-rose-500">*</span>
// //           </label>
// //           <div className="relative">
// //             <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
// //               🗺️
// //             </span>
// //             <input
// //               className="w-full rounded-2xl border border-slate-300 py-3 pl-10 pr-4 text-sm font-bold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
// //               placeholder="e.g. Hyderabad District or Ranga Reddy"
// //               value={value.serviceDistrict}
// //               onChange={(e) =>
// //                 onChange({ ...value, serviceDistrict: e.target.value })
// //               }
// //             />
// //           </div>
// //         </div>
// //       </div>

// //       {/* Action Button */}
// //       <button
// //         type="button"
// //         disabled={!canContinue}
// //         onClick={onNext}
// //         className="w-full rounded-2xl bg-linear-to-r from-blue-600 to-indigo-600 py-3.5 text-sm font-black text-white shadow-md shadow-blue-500/20 hover:from-blue-700 hover:to-indigo-700 active:scale-[0.99] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
// //       >
// //         <span>Continue to Personal Info</span>
// //         <span>→</span>
// //       </button>
// //     </div>
// //   );
// // }






















// // "use client";
// // import { useEffect, useState } from "react";
// // import { collection, getDocs, query, where } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import type { StepProps } from "@/types/captain-registration";

// // interface City { id: string; name: string; stateId: string; districtId: string; isMetro: boolean }

// // export default function LocationStep({ draft, onChange }: StepProps) {
// //   const [cities, setCities] = useState<City[]>([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState<string | null>(null);

// //   useEffect(() => {
// //     getDocs(query(collection(db, "erp_cities"), where("active", "==", true)))
// //       .then((s) => setCities(s.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<City, "id">) })).sort((a, b) => a.name.localeCompare(b.name))))
// //       .catch(() => setError("Could not load cities. Check your connection and try again."))
// //       .finally(() => setLoading(false));
// //   }, []);

// //   const pick = (id: string) => {
// //     const c = cities.find((x) => x.id === id);
// //     onChange(c ? { cityId: c.id, cityName: c.name, districtId: c.districtId, stateId: c.stateId, isMetro: c.isMetro } : { cityId: "", cityName: "", districtId: "", stateId: "", isMetro: false });
// //   };

// //   return (
// //     <div className="space-y-3">
// //       <h2 className="text-lg font-semibold">Where will you work?</h2>
// //       {loading && <p className="text-sm text-gray-500">Loading cities…</p>}
// //       {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
// //       {!loading && !error && cities.length === 0 && <p className="text-sm text-gray-500">No cities are open yet. Please check back soon.</p>}
// //       <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm" value={draft.cityId} onChange={(e) => pick(e.target.value)}>
// //         <option value="">Select your city</option>
// //         {cities.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
// //       </select>
// //       <p className="text-xs text-gray-500">Only cities your company has opened appear here. Your fares and rules come from the city you pick.</p>
// //     </div>
// //   );
// // }








// "use client";

// import { useEffect, useState } from "react";
// import { collection, getDocs } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import type { StepProps } from "@/types/captain-registration";

// type Place = {
//   id: string;
//   name: string;
//   stateId?: string;
//   districtId?: string;
//   isMetro?: boolean;
// };

// export default function LocationStep({ draft, onChange }: StepProps) {
//   const [states, setStates] = useState<Place[]>([]);
//   const [districts, setDistricts] = useState<Place[]>([]);
//   const [cities, setCities] = useState<Place[]>([]);

//   useEffect(() => {
//     Promise.all([
//       getDocs(collection(db, "geo_states")),
//       getDocs(collection(db, "geo_districts")),
//       getDocs(collection(db, "geo_cities")),
//     ]).then(([stateSnap, districtSnap, citySnap]) => {
//       setStates(
//         stateSnap.docs.map((d) => ({
//           id: d.id,
//           name: String(d.data().stateName ?? d.data().name ?? d.id),
//         }))
//       );

//       setDistricts(
//         districtSnap.docs.map((d) => ({
//           id: d.id,
//           name: String(d.data().districtName ?? d.data().name ?? d.id),
//           stateId: String(d.data().stateId ?? ""),
//         }))
//       );

//       setCities(
//         citySnap.docs.map((d) => ({
//           id: d.id,
//           name: String(d.data().name ?? d.id),
//           districtId: String(d.data().districtId ?? ""),
//           stateId: String(d.data().stateId ?? ""),
//           isMetro: d.data().isMetro === true,
//         }))
//       );
//     });
//   }, []);

//   const selectedState = states.find((item) => item.id === draft.stateId);
//   const selectedDistrict = districts.find(
//     (item) => item.id === draft.districtId
//   );
//   const selectedCity = cities.find((item) => item.id === draft.cityId);

//   const selectClass =
//     "w-full appearance-none rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3.5 pr-11 text-sm font-medium text-[#242424] outline-none transition focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-[#F5F5F4] disabled:text-[#A8A29E]";

//   const fields = [
//     {
//       title: "State",
//       subtitle: "Select your home state",
//       placeholder: "Choose your state",
//       value: draft.stateId,
//       disabled: false,
//       options: states,
//     },
//     {
//       title: "District",
//       subtitle: "Select your district",
//       placeholder: "Choose your district",
//       value: draft.districtId,
//       disabled: !draft.stateId,
//       options: districts.filter(
//         (item) => item.stateId === draft.stateId
//       ),
//     },
//     {
//       title: "City",
//       subtitle: "Select your registered city",
//       placeholder: "Choose your city",
//       value: draft.cityId,
//       disabled: !draft.districtId,
//       options: cities.filter(
//         (item) => item.districtId === draft.districtId
//       ),
//     },
//   ];

//   const handleChange = (index: number, value: string) => {
//     if (index === 0) {
//       onChange({
//         stateId: value,
//         districtId: "",
//         cityId: "",
//         cityName: "",
//         isMetro: false,
//       });
//     } else if (index === 1) {
//       onChange({
//         districtId: value,
//         cityId: "",
//         cityName: "",
//         isMetro: false,
//       });
//     } else {
//       const city = cities.find((item) => item.id === value);

//       onChange(
//         city
//           ? {
//               cityId: city.id,
//               cityName: city.name,
//               districtId: city.districtId,
//               stateId: city.stateId,
//               isMetro: city.isMetro === true,
//             }
//           : { cityId: "" }
//       );
//     }
//   };

//   return (
//     <div className="w-full space-y-5">
//       {/* Location fields */}
//       <div className="space-y-4">
//         {fields.map((field, index) => (
//           <div key={field.title} className="space-y-2">
//             <div className="flex items-center justify-between gap-2">
//               <label className="text-sm font-bold text-[#101D32]">
//                 {field.title}
//               </label>

//               <span className="text-[10px] font-semibold text-[#99918B]">
//                 {String(index + 1).padStart(2, "0")} / 03
//               </span>
//             </div>

//             <p className="text-xs text-[#788496]">
//               {field.subtitle}
//             </p>

//             <div className="relative">
//               <select
//                 className={selectClass}
//                 disabled={field.disabled}
//                 value={field.value}
//                 onChange={(e) => handleChange(index, e.target.value)}
//               >
//                 <option value="">{field.placeholder}</option>

//                 {field.options.map((item) => (
//                   <option key={item.id} value={item.id}>
//                     {item.name}
//                   </option>
//                 ))}
//               </select>

//               <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#D96510]">
//                 ▼
//               </span>
//             </div>

//             {field.disabled && (
//               <p className="text-[11px] text-[#99918B]">
//                 Select the previous location first.
//               </p>
//             )}
//           </div>
//         ))}
//       </div>

//       {/* Selected location */}
//       {draft.cityId && (
//         <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//           <div className="flex items-center gap-2">
//             <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm text-[#D96510]">
//               ✓
//             </span>
//             <p className="text-sm font-bold text-[#101D32]">
//               Selected Location
//             </p>
//           </div>

//           <p className="mt-3 text-base font-extrabold text-[#242424]">
//             {selectedCity?.name || draft.cityName}
//           </p>

//           <p className="mt-1 text-xs text-[#788496]">
//             {[selectedDistrict?.name, selectedState?.name]
//               .filter(Boolean)
//               .join(", ")}
//           </p>

//           {draft.isMetro && (
//             <span className="mt-3 inline-flex rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1 text-[10px] font-bold text-[#D96510]">
//               Metro City
//             </span>
//           )}
//         </div>
//       )}
//     </div>
//   );
// }

























"use client";

import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { StepProps } from "@/types/captain-registration";
import { useLanguage } from "@/i18n/LanguageContext";

type Place = {
  id: string;
  name: string;
  stateId?: string;
  districtId?: string;
  isMetro?: boolean;
};

export default function LocationStep({ draft, onChange }: StepProps) {
  const { t } = useLanguage();

  const [states, setStates] = useState<Place[]>([]);
  const [districts, setDistricts] = useState<Place[]>([]);
  const [cities, setCities] = useState<Place[]>([]);

  useEffect(() => {
    Promise.all([
      getDocs(collection(db, "geo_states")),
      getDocs(collection(db, "geo_districts")),
      getDocs(collection(db, "geo_cities")),
    ]).then(([stateSnap, districtSnap, citySnap]) => {
      setStates(
        stateSnap.docs.map((d) => ({
          id: d.id,
          name: String(d.data().stateName ?? d.data().name ?? d.id),
        }))
      );

      setDistricts(
        districtSnap.docs.map((d) => ({
          id: d.id,
          name: String(d.data().districtName ?? d.data().name ?? d.id),
          stateId: String(d.data().stateId ?? ""),
        }))
      );

      setCities(
        citySnap.docs.map((d) => ({
          id: d.id,
          name: String(d.data().name ?? d.id),
          districtId: String(d.data().districtId ?? ""),
          stateId: String(d.data().stateId ?? ""),
          isMetro: d.data().isMetro === true,
        }))
      );
    });
  }, []);

  const selectedState = states.find((item) => item.id === draft.stateId);

  const selectedDistrict = districts.find(
    (item) => item.id === draft.districtId
  );

  const selectedCity = cities.find((item) => item.id === draft.cityId);

  const selectClass =
    "w-full appearance-none rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3.5 pr-11 text-sm font-medium text-[#242424] outline-none transition focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-orange-100 disabled:cursor-not-allowed disabled:bg-[#F5F5F4] disabled:text-[#A8A29E]";

  const fields = [
    {
      title: t("registrationLocationState"),
      subtitle: t("registrationLocationStateSubtitle"),
      placeholder: t("registrationLocationChooseState"),
      value: draft.stateId,
      disabled: false,
      options: states,
    },
    {
      title: t("registrationLocationDistrict"),
      subtitle: t("registrationLocationDistrictSubtitle"),
      placeholder: t("registrationLocationChooseDistrict"),
      value: draft.districtId,
      disabled: !draft.stateId,
      options: districts.filter(
        (item) => item.stateId === draft.stateId
      ),
    },
    {
      title: t("registrationLocationCity"),
      subtitle: t("registrationLocationCitySubtitle"),
      placeholder: t("registrationLocationChooseCity"),
      value: draft.cityId,
      disabled: !draft.districtId,
      options: cities.filter(
        (item) => item.districtId === draft.districtId
      ),
    },
  ];

  const handleChange = (index: number, value: string) => {
    if (index === 0) {
      onChange({
        stateId: value,
        districtId: "",
        cityId: "",
        cityName: "",
        isMetro: false,
      });
    } else if (index === 1) {
      onChange({
        districtId: value,
        cityId: "",
        cityName: "",
        isMetro: false,
      });
    } else {
      const city = cities.find((item) => item.id === value);

      onChange(
        city
          ? {
              cityId: city.id,
              cityName: city.name,
              districtId: city.districtId,
              stateId: city.stateId,
              isMetro: city.isMetro === true,
            }
          : { cityId: "" }
      );
    }
  };

  return (
    <div className="w-full space-y-5">
      {/* Location fields */}
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div key={field.title} className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-sm font-bold text-[#101D32]">
                {field.title}
              </label>

              <span className="text-[10px] font-semibold text-[#99918B]">
                {String(index + 1).padStart(2, "0")} / 03
              </span>
            </div>

            <p className="text-xs text-[#788496]">
              {field.subtitle}
            </p>

            <div className="relative">
              <select
                className={selectClass}
                disabled={field.disabled}
                value={field.value}
                onChange={(e) => handleChange(index, e.target.value)}
              >
                <option value="">{field.placeholder}</option>

                {field.options.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>

              <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm text-[#D96510]">
                ▼
              </span>
            </div>

            {field.disabled && (
              <p className="text-[11px] text-[#99918B]">
                {t("registrationLocationSelectPrevious")}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Selected location */}
      {draft.cityId && (
        <div className="rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4] text-sm text-[#D96510]">
              ✓
            </span>

            <p className="text-sm font-bold text-[#101D32]">
              {t("registrationLocationSelected")}
            </p>
          </div>

          <p className="mt-3 text-base font-extrabold text-[#242424]">
            {selectedCity?.name || draft.cityName}
          </p>

          <p className="mt-1 text-xs text-[#788496]">
            {[selectedDistrict?.name, selectedState?.name]
              .filter(Boolean)
              .join(", ")}
          </p>

          {draft.isMetro && (
            <span className="mt-3 inline-flex rounded-full border border-orange-200 bg-[#FFF3E8] px-3 py-1 text-[10px] font-bold text-[#D96510]">
              {t("registrationLocationMetro")}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
