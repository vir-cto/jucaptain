// // // "use client";

// // // import type {
// // //   ServiceType,
// // //   ServiceDetailsStepData,
// // //   JuRideServiceDetails,
// // //   JuRentalsServiceDetails,
// // //   JuPackersServiceDetails,
// // //   JuLogisticsServiceDetails,
// // // } from "@/types/captain-registration";

// // // interface Props {
// // //   selectedServices: ServiceType[];
// // //   value: ServiceDetailsStepData;
// // //   onChange: (v: ServiceDetailsStepData) => void;
// // //   onNext: () => void;
// // //   onBack: () => void;
// // // }

// // // export function ServiceDetailsStep({
// // //   selectedServices,
// // //   value,
// // //   onChange,
// // //   onNext,
// // //   onBack,
// // // }: Props) {
// // //   const updateRide = (patch: Partial<JuRideServiceDetails>) => {
// // //     onChange({
// // //       ...value,
// // //       juride: {
// // //         vehicleType: "BIKE",
// // //         availableServices: [],
// // //         ...(value.juride || {}),
// // //         ...patch,
// // //       },
// // //     });
// // //   };

// // //   const updateRentals = (patch: Partial<JuRentalsServiceDetails>) => {
// // //     onChange({
// // //       ...value,
// // //       jurentals: {
// // //         rentalVehicleCategory: "",
// // //         rentalOptions: [],
// // //         preferredVehicleTypes: [],
// // //         ...(value.jurentals || {}),
// // //         ...patch,
// // //       },
// // //     });
// // //   };

// // //   const updatePackers = (patch: Partial<JuPackersServiceDetails>) => {
// // //     onChange({
// // //       ...value,
// // //       jupackers: {
// // //         movingVehicleType: "",
// // //         teamSize: "",
// // //         goodsHandling: [],
// // //         packingUnpacking: false,
// // //         bothCityIntercity: false,
// // //         ...(value.jupackers || {}),
// // //         ...patch,
// // //       },
// // //     });
// // //   };

// // //   const updateLogistics = (patch: Partial<JuLogisticsServiceDetails>) => {
// // //     onChange({
// // //       ...value,
// // //       julogistics: {
// // //         providerType: "PERSONAL",
// // //         parcelCategory: "",
// // //         maxWeightKg: 0,
// // //         deliveryArea: "",
// // //         preferredDeliveryMode: [],
// // //         ...(value.julogistics || {}),
// // //         ...patch,
// // //       },
// // //     });
// // //   };

// // //   return (
// // //     <div className="space-y-8">
// // //       <div>
// // //         <h2 className="text-xl font-bold">Service Specific Details</h2>
// // //         <p className="mt-1 text-sm text-gray-500">
// // //           Configuration only for the services you selected.
// // //         </p>
// // //       </div>

// // //       {/* JuRide */}
// // //       {selectedServices.includes("JURIDE") && (
// // //         <section className="space-y-4 rounded-2xl border bg-white p-5">
// // //           <h3 className="flex items-center gap-2 font-semibold text-blue-700">
// // //             <span>🚗</span> JuRide – Service Details
// // //           </h3>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               JuRide Vehicle *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.juride?.vehicleType || ""}
// // //               onChange={(e) =>
// // //                 updateRide({
// // //                   vehicleType: e.target.value as JuRideServiceDetails["vehicleType"],
// // //                 })
// // //               }
// // //             >
// // //               <option value="">Select Vehicle Type</option>
// // //               <option value="BIKE">Bike</option>
// // //               <option value="AUTO">Auto</option>
// // //               <option value="CAR">Car</option>
// // //               <option value="LUXURY_CAR">Luxury Car</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Available JuRide Services *
// // //             </label>
// // //             {[
// // //               { id: "RIDE", label: "Ride (Passenger Ride)" },
// // //               { id: "JUCART", label: "JuCart (Small Items)" },
// // //               { id: "JUPARCEL_BELOW_10KG", label: "JuParcel below 10 kg" },
// // //             ].map((svc) => (
// // //               <label key={svc.id} className="mb-2 flex items-center gap-2">
// // //                 <input
// // //                   type="checkbox"
// // //                   checked={
// // //                     value.juride?.availableServices?.includes(svc.id as any) ||
// // //                     false
// // //                   }
// // //                   onChange={(e) => {
// // //                     const current = value.juride?.availableServices || [];
// // //                     const next = e.target.checked
// // //                       ? [...current, svc.id as any]
// // //                       : current.filter((s) => s !== svc.id);
// // //                     updateRide({ availableServices: next });
// // //                   }}
// // //                 />
// // //                 <span className="text-sm">{svc.label}</span>
// // //               </label>
// // //             ))}
// // //           </div>
// // //         </section>
// // //       )}

// // //       {/* Ju Rentals */}
// // //       {selectedServices.includes("JURENTALS") && (
// // //         <section className="space-y-4 rounded-2xl border bg-white p-5">
// // //           <h3 className="flex items-center gap-2 font-semibold text-orange-700">
// // //             <span>🔑</span> Ju Rentals – Service Details
// // //           </h3>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Rental Vehicle Category *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.jurentals?.rentalVehicleCategory || ""}
// // //               onChange={(e) =>
// // //                 updateRentals({ rentalVehicleCategory: e.target.value })
// // //               }
// // //             >
// // //               <option value="">Select Category</option>
// // //               <option value="HATCHBACK">Hatchback</option>
// // //               <option value="SEDAN">Sedan</option>
// // //               <option value="SUV">SUV</option>
// // //               <option value="LUXURY">Luxury</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Rental Options *
// // //             </label>
// // //             {[
// // //               { id: "WITH_DRIVER", label: "With Driver (Commercial)" },
// // //               { id: "SELF_DRIVE", label: "Self Drive" },
// // //               { id: "BOTH", label: "Both" },
// // //             ].map((opt) => (
// // //               <label key={opt.id} className="mb-2 flex items-center gap-2">
// // //                 <input
// // //                   type="checkbox"
// // //                   checked={
// // //                     value.jurentals?.rentalOptions?.includes(opt.id as any) ||
// // //                     false
// // //                   }
// // //                   onChange={(e) => {
// // //                     const current = value.jurentals?.rentalOptions || [];
// // //                     const next = e.target.checked
// // //                       ? [...current, opt.id as any]
// // //                       : current.filter((o) => o !== opt.id);
// // //                     updateRentals({ rentalOptions: next });
// // //                   }}
// // //                 />
// // //                 <span className="text-sm">{opt.label}</span>
// // //               </label>
// // //             ))}
// // //           </div>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Preferred Vehicle Type
// // //             </label>
// // //             {["HATCHBACK", "SEDAN", "SUV", "LUXURY"].map((t) => (
// // //               <label key={t} className="mb-2 flex items-center gap-2">
// // //                 <input
// // //                   type="checkbox"
// // //                   checked={
// // //                     value.jurentals?.preferredVehicleTypes?.includes(
// // //                       t as any
// // //                     ) || false
// // //                   }
// // //                   onChange={(e) => {
// // //                     const current =
// // //                       value.jurentals?.preferredVehicleTypes || [];
// // //                     const next = e.target.checked
// // //                       ? [...current, t as any]
// // //                       : current.filter((x) => x !== t);
// // //                     updateRentals({ preferredVehicleTypes: next });
// // //                   }}
// // //                 />
// // //                 <span className="text-sm">{t}</span>
// // //               </label>
// // //             ))}
// // //           </div>
// // //         </section>
// // //       )}

// // //       {/* Ju Packers & Movers */}
// // //       {selectedServices.includes("JUPACKERS") && (
// // //         <section className="space-y-4 rounded-2xl border bg-white p-5">
// // //           <h3 className="flex items-center gap-2 font-semibold text-red-700">
// // //             <span>📦</span> Ju Packers & Movers – Service Details
// // //           </h3>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Moving Vehicle Type *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.jupackers?.movingVehicleType || ""}
// // //               onChange={(e) =>
// // //                 updatePackers({ movingVehicleType: e.target.value })
// // //               }
// // //             >
// // //               <option value="">Select Vehicle Type</option>
// // //               <option value="MINI_TRUCK">Mini Truck</option>
// // //               <option value="1T">1 Ton</option>
// // //               <option value="2T">2 Ton</option>
// // //               <option value="LARGER">Larger</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Team Size Requirement *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.jupackers?.teamSize || ""}
// // //               onChange={(e) => updatePackers({ teamSize: e.target.value })}
// // //             >
// // //               <option value="">Select Team Size</option>
// // //               <option value="2">2 Members</option>
// // //               <option value="3-4">3-4 Members</option>
// // //               <option value="5+">5+ Members</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Goods Handling Capability *
// // //             </label>
// // //             {[
// // //               { id: "HOME_SHIFTING", label: "Home Shifting" },
// // //               { id: "OFFICE_SHIFTING", label: "Office Shifting" },
// // //               {
// // //                 id: "HEAVY_ITEMS",
// // //                 label: "Heavy Items (e.g. Furniture, Appliances)",
// // //               },
// // //             ].map((item) => (
// // //               <label key={item.id} className="mb-2 flex items-center gap-2">
// // //                 <input
// // //                   type="checkbox"
// // //                   checked={
// // //                     value.jupackers?.goodsHandling?.includes(item.id as any) ||
// // //                     false
// // //                   }
// // //                   onChange={(e) => {
// // //                     const current = value.jupackers?.goodsHandling || [];
// // //                     const next = e.target.checked
// // //                       ? [...current, item.id as any]
// // //                       : current.filter((g) => g !== item.id);
// // //                     updatePackers({ goodsHandling: next });
// // //                   }}
// // //                 />
// // //                 <span className="text-sm">{item.label}</span>
// // //               </label>
// // //             ))}
// // //           </div>

// // //           <label className="flex items-center gap-2">
// // //             <input
// // //               type="checkbox"
// // //               checked={value.jupackers?.packingUnpacking || false}
// // //               onChange={(e) =>
// // //                 updatePackers({ packingUnpacking: e.target.checked })
// // //               }
// // //             />
// // //             <span className="text-sm">Packing & Unpacking</span>
// // //           </label>

// // //           <label className="flex items-center gap-2">
// // //             <input
// // //               type="checkbox"
// // //               checked={value.jupackers?.bothCityIntercity || false}
// // //               onChange={(e) =>
// // //                 updatePackers({ bothCityIntercity: e.target.checked })
// // //               }
// // //             />
// // //             <span className="text-sm">Both City & Intercity</span>
// // //           </label>
// // //         </section>
// // //       )}

// // //       {/* Ju Logistics / Parcel */}
// // //       {selectedServices.includes("JULOGISTICS") && (
// // //         <section className="space-y-4 rounded-2xl border bg-white p-5">
// // //           <h3 className="flex items-center gap-2 font-semibold text-green-700">
// // //             <span>🚚</span> Ju Logistics / Parcel – Service Details
// // //           </h3>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Provider Type *
// // //             </label>
// // //             <div className="flex gap-4">
// // //               <label className="flex items-center gap-2">
// // //                 <input
// // //                   type="radio"
// // //                   name="providerType"
// // //                   checked={value.julogistics?.providerType === "PERSONAL"}
// // //                   onChange={() => updateLogistics({ providerType: "PERSONAL" })}
// // //                 />
// // //                 Personal
// // //               </label>
// // //               <label className="flex items-center gap-2">
// // //                 <input
// // //                   type="radio"
// // //                   name="providerType"
// // //                   checked={value.julogistics?.providerType === "BUSINESS"}
// // //                   onChange={() => updateLogistics({ providerType: "BUSINESS" })}
// // //                 />
// // //                 Business
// // //               </label>
// // //             </div>
// // //           </div>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Parcel Category *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.julogistics?.parcelCategory || ""}
// // //               onChange={(e) =>
// // //                 updateLogistics({ parcelCategory: e.target.value })
// // //               }
// // //             >
// // //               <option value="">Select Parcel Category</option>
// // //               <option value="DOCUMENTS">Documents</option>
// // //               <option value="ELECTRONICS">Electronics</option>
// // //               <option value="FURNITURE">Furniture</option>
// // //               <option value="APPLIANCES">Appliances</option>
// // //               <option value="BOXES">Boxes</option>
// // //               <option value="COMMERCIAL">Commercial Goods</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Maximum Weight You Handle *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.julogistics?.maxWeightKg || ""}
// // //               onChange={(e) =>
// // //                 updateLogistics({ maxWeightKg: Number(e.target.value) })
// // //               }
// // //             >
// // //               <option value="">Select Maximum Weight</option>
// // //               <option value="10">Up to 10 kg</option>
// // //               <option value="50">Up to 50 kg</option>
// // //               <option value="500">Up to 500 kg</option>
// // //               <option value="1000">Up to 1 Ton</option>
// // //               <option value="2000">Up to 2 Ton</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-1 block text-sm font-medium">
// // //               Delivery Area *
// // //             </label>
// // //             <select
// // //               className="w-full rounded-xl border p-3"
// // //               value={value.julogistics?.deliveryArea || ""}
// // //               onChange={(e) =>
// // //                 updateLogistics({ deliveryArea: e.target.value })
// // //               }
// // //             >
// // //               <option value="">Select Delivery Area</option>
// // //               <option value="LOCAL">Local / City</option>
// // //               <option value="STATE">Within State</option>
// // //               <option value="INTERSTATE">Inter State</option>
// // //             </select>
// // //           </div>

// // //           <div>
// // //             <label className="mb-2 block text-sm font-medium">
// // //               Preferred Delivery Mode
// // //             </label>
// // //             {[
// // //               { id: "WITHIN_CITY", label: "Within City" },
// // //               { id: "WITHIN_STATE", label: "Within State" },
// // //               { id: "INTER_STATE", label: "Inter State" },
// // //             ].map((mode) => (
// // //               <label key={mode.id} className="mb-2 flex items-center gap-2">
// // //                 <input
// // //                   type="checkbox"
// // //                   checked={
// // //                     value.julogistics?.preferredDeliveryMode?.includes(
// // //                       mode.id as any
// // //                     ) || false
// // //                   }
// // //                   onChange={(e) => {
// // //                     const current =
// // //                       value.julogistics?.preferredDeliveryMode || [];
// // //                     const next = e.target.checked
// // //                       ? [...current, mode.id as any]
// // //                       : current.filter((m) => m !== mode.id);
// // //                     updateLogistics({ preferredDeliveryMode: next });
// // //                   }}
// // //                 />
// // //                 <span className="text-sm">{mode.label}</span>
// // //               </label>
// // //             ))}
// // //           </div>
// // //         </section>
// // //       )}

// // //       <div className="flex gap-3 pt-4">
// // //         <button
// // //           onClick={onBack}
// // //           className="flex-1 rounded-xl border py-3 font-medium"
// // //         >
// // //           Back
// // //         </button>
// // //         <button
// // //           onClick={onNext}
// // //           className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white"
// // //         >
// // //           Continue →
// // //         </button>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // src/components/registration/ServiceDetailsStep.tsx
// // "use client";

// // import type {
// //   ServiceType,
// //   ServiceDetailsStepData,
// //   JuRideServiceDetails,
// //   JuRideVehicleType,
// //   JuRideAvailableService,
// //   JuRentalsServiceDetails,
// //   JuPackersServiceDetails,
// //   JuLogisticsServiceDetails,
// // } from "@/types/captain-registration";

// // interface Props {
// //   selectedServices: ServiceType[];
// //   value: ServiceDetailsStepData;
// //   onChange: (v: ServiceDetailsStepData) => void;
// //   onNext: () => void;
// //   onBack: () => void;
// // }

// // /* ---------- Vehicle options for JuRide (from document) ---------- */
// // const JURIDE_VEHICLE_TYPES: { value: JuRideVehicleType; label: string }[] = [
// //   { value: "BIKE", label: "Bike / Scooter" },
// //   { value: "AUTO", label: "Auto Rickshaw" },
// //   { value: "CAR", label: "Car (Hatchback / Sedan)" },
// //   { value: "LUXURY_CAR", label: "Luxury Car" },
// // ];

// // /* ---------- Available services based on vehicle (exact rule) ---------- */
// // const getAvailableServicesForVehicle = (
// //   vehicleType: JuRideVehicleType | ""
// // ): { value: JuRideAvailableService; label: string }[] => {
// //   switch (vehicleType) {
// //     case "BIKE":
// //       return [
// //         { value: "RIDE", label: "Ride (Passenger)" },
// //         { value: "JUCART", label: "JuCart (Small Items)" },
// //         { value: "JUPARCEL_BELOW_10KG", label: "JuParcel (below 10 kg)" },
// //       ];
// //     case "AUTO":
// //       return [
// //         { value: "RIDE", label: "Ride (Passenger)" },
// //         { value: "JUPARCEL_BELOW_20KG", label: "JuParcel (below 20 kg)" },
// //       ];
// //     case "CAR":
// //     case "LUXURY_CAR":
// //       return [{ value: "RIDE", label: "Ride (Passenger)" }];
// //     default:
// //       return [];
// //   }
// // };

// // const PACKERS_CAPABILITIES = [
// //   { value: "LOCAL", label: "Local Shifting" },
// //   { value: "INTERCITY", label: "Intercity" },
// //   { value: "PACKING", label: "Packing Service" },
// //   { value: "LOADING", label: "Loading / Unloading" },
// // ] as const;

// // export function ServiceDetailsStep({
// //   selectedServices,
// //   value,
// //   onChange,
// //   onNext,
// //   onBack,
// // }: Props) {
// //   const hasJuride = selectedServices.includes("JURIDE");
// //   const hasRentals = selectedServices.includes("JURENTALS");
// //   const hasPackers = selectedServices.includes("JUPACKERS");
// //   const hasLogistics = selectedServices.includes("JULOGISTICS");

// //   const updateJuride = (patch: Partial<JuRideServiceDetails>) => {
// //     onChange({
// //       ...value,
// //       juride: {
// //         vehicleType: value.juride?.vehicleType || "BIKE",
// //         availableServices: value.juride?.availableServices || [],
// //         ...value.juride,
// //         ...patch,
// //       },
// //     });
// //   };

// //   const updateRentals = (patch: Partial<JuRentalsServiceDetails>) => {
// //     onChange({
// //       ...value,
// //       jurentals: {
// //         rentalMode: value.jurentals?.rentalMode || "WITH_DRIVER",
// //         ...value.jurentals,
// //         ...patch,
// //       },
// //     });
// //   };

// //   const updatePackers = (patch: Partial<JuPackersServiceDetails>) => {
// //     onChange({
// //       ...value,
// //       jupackers: {
// //         packersCapabilities: value.jupackers?.packersCapabilities || [],
// //         ...value.jupackers,
// //         ...patch,
// //       },
// //     });
// //   };

// //   const updateLogistics = (patch: Partial<JuLogisticsServiceDetails>) => {
// //     onChange({
// //       ...value,
// //       julogistics: {
// //         providerType: value.julogistics?.providerType || "INDIVIDUAL",
// //         ...value.julogistics,
// //         ...patch,
// //       },
// //     });
// //   };

// //   // When vehicle changes → reset availableServices to only valid ones
// //   const handleVehicleChange = (newVehicle: JuRideVehicleType) => {
// //     const allowed = getAvailableServicesForVehicle(newVehicle).map((s) => s.value);
// //     const current = value.juride?.availableServices || [];
// //     const filtered = current.filter((s) => allowed.includes(s));

// //     updateJuride({
// //       vehicleType: newVehicle,
// //       availableServices: filtered.length > 0 ? filtered : allowed, // auto-select all valid if empty
// //     });
// //   };

// //   const toggleRideService = (service: JuRideAvailableService) => {
// //     const current = value.juride?.availableServices || [];
// //     const next = current.includes(service)
// //       ? current.filter((s) => s !== service)
// //       : [...current, service];
// //     updateJuride({ availableServices: next });
// //   };

// //   // Validation
// //   const canProceed = (() => {
// //     if (hasJuride) {
// //       if (!value.juride?.vehicleType) return false;
// //       if (!value.juride?.availableServices?.length) return false;
// //     }
// //     if (hasRentals && !value.jurentals?.rentalMode) return false;
// //     if (hasPackers && !(value.jupackers?.packersCapabilities?.length)) return false;
// //     if (hasLogistics && !value.julogistics?.providerType) return false;
// //     return true;
// //   })();

// //   const currentVehicle = value.juride?.vehicleType || "";
// //   const availableOptions = getAvailableServicesForVehicle(currentVehicle);

// //   return (
// //     <div className="space-y-6">
// //       <div>
// //         <h2 className="text-xl font-bold">Service Details</h2>
// //         <p className="mt-1 text-sm text-gray-500">
// //           Tell us more about the services you selected.
// //         </p>
// //       </div>

// //       {/* ── JURIDE ─────────────────────────────────────── */}
// //       {hasJuride && (
// //         <div className="rounded-xl border bg-white p-4 space-y-4">
// //           <h3 className="font-semibold text-blue-700">JuRide Details</h3>

// //           {/* Vehicle Type */}
// //           <div>
// //             <label className="block text-sm font-medium mb-1">
// //               Vehicle Type *
// //             </label>
// //             <select
// //               value={currentVehicle}
// //               onChange={(e) =>
// //                 handleVehicleChange(e.target.value as JuRideVehicleType)
// //               }
// //               className="w-full rounded-lg border px-3 py-2"
// //             >
// //               <option value="">Select vehicle type</option>
// //               {JURIDE_VEHICLE_TYPES.map((v) => (
// //                 <option key={v.value} value={v.value}>
// //                   {v.label}
// //                 </option>
// //               ))}
// //             </select>
// //           </div>

// //           {/* Dynamic Available Services (depends on vehicle) */}
// //           {currentVehicle && (
// //             <div>
// //               <label className="block text-sm font-medium mb-2">
// //                 Available Services *
// //               </label>
// //               <div className="space-y-2">
// //                 {availableOptions.map((svc) => {
// //                   const checked =
// //                     value.juride?.availableServices?.includes(svc.value) ?? false;
// //                   return (
// //                     <label
// //                       key={svc.value}
// //                       className="flex items-center gap-3 cursor-pointer"
// //                     >
// //                       <input
// //                         type="checkbox"
// //                         checked={checked}
// //                         onChange={() => toggleRideService(svc.value)}
// //                         className="h-4 w-4 rounded border-gray-300"
// //                       />
// //                       <span className="text-sm">{svc.label}</span>
// //                     </label>
// //                   );
// //                 })}
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {/* ── RENTALS ────────────────────────────────────── */}
// //       {hasRentals && (
// //         <div className="rounded-xl border bg-white p-4 space-y-4">
// //           <h3 className="font-semibold text-orange-700">JuRentals Details</h3>

// //           <div>
// //             <label className="block text-sm font-medium mb-1">
// //               Rental Mode *
// //             </label>
// //             <select
// //               value={value.jurentals?.rentalMode || ""}
// //               onChange={(e) =>
// //                 updateRentals({
// //                   rentalMode: e.target.value as JuRentalsServiceDetails["rentalMode"],
// //                 })
// //               }
// //               className="w-full rounded-lg border px-3 py-2"
// //             >
// //               <option value="">Select mode</option>
// //               <option value="SELF_DRIVE">Self Drive</option>
// //               <option value="WITH_DRIVER">With Driver</option>
// //               <option value="BOTH">Both</option>
// //             </select>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium mb-1">Fuel Policy</label>
// //             <select
// //               value={value.jurentals?.rentalFuelPolicy || ""}
// //               onChange={(e) =>
// //                 updateRentals({
// //                   rentalFuelPolicy: e.target
// //                     .value as JuRentalsServiceDetails["rentalFuelPolicy"],
// //                 })
// //               }
// //               className="w-full rounded-lg border px-3 py-2"
// //             >
// //               <option value="">Select fuel policy</option>
// //               <option value="FULL_TO_FULL">Full to Full</option>
// //               <option value="AS_IS">As is</option>
// //               <option value="INCLUDED">Fuel Included</option>
// //             </select>
// //           </div>
// //         </div>
// //       )}

// //       {/* ── PACKERS ────────────────────────────────────── */}
// //       {hasPackers && (
// //         <div className="rounded-xl border bg-white p-4 space-y-4">
// //           <h3 className="font-semibold text-red-700">
// //             JuPackers & Movers Details
// //           </h3>

// //           <div>
// //             <label className="block text-sm font-medium mb-2">
// //               Capabilities *
// //             </label>
// //             <div className="flex flex-wrap gap-2">
// //               {PACKERS_CAPABILITIES.map((c) => {
// //                 const selected =
// //                   value.jupackers?.packersCapabilities?.includes(c.value) ?? false;
// //                 return (
// //                   <button
// //                     key={c.value}
// //                     type="button"
// //                     onClick={() => {
// //                       const current = value.jupackers?.packersCapabilities || [];
// //                       const next = selected
// //                         ? current.filter((x) => x !== c.value)
// //                         : [...current, c.value];
// //                       updatePackers({ packersCapabilities: next });
// //                     }}
// //                     className={`rounded-full px-3 py-1 text-sm border ${
// //                       selected
// //                         ? "bg-blue-600 text-white border-blue-600"
// //                         : "bg-white text-gray-700"
// //                     }`}
// //                   >
// //                     {c.label}
// //                   </button>
// //                 );
// //               })}
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* ── LOGISTICS ──────────────────────────────────── */}
// //       {hasLogistics && (
// //         <div className="rounded-xl border bg-white p-4 space-y-4">
// //           <h3 className="font-semibold text-green-700">JuLogistics Details</h3>

// //           <div>
// //             <label className="block text-sm font-medium mb-1">
// //               Provider Type *
// //             </label>
// //             <select
// //               value={value.julogistics?.providerType || ""}
// //               onChange={(e) =>
// //                 updateLogistics({
// //                   providerType: e.target
// //                     .value as JuLogisticsServiceDetails["providerType"],
// //                 })
// //               }
// //               className="w-full rounded-lg border px-3 py-2"
// //             >
// //               <option value="">Select type</option>
// //               <option value="INDIVIDUAL">Individual</option>
// //               <option value="FLEET_OWNER">Fleet Owner</option>
// //               <option value="COMPANY">Company</option>
// //               <option value="PERSONAL">Personal</option>
// //               <option value="BUSINESS">Business</option>
// //             </select>
// //           </div>
// //         </div>
// //       )}

// //       <div className="flex gap-3">
// //         <button
// //           onClick={onBack}
// //           className="flex-1 rounded-xl border py-3 font-medium"
// //         >
// //           Back
// //         </button>
// //         <button
// //           disabled={!canProceed}
// //           onClick={onNext}
// //           className="flex-1 rounded-xl bg-blue-600 py-3 font-semibold text-white disabled:opacity-50"
// //         >
// //           Continue
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }













// // "use client";
// // import { useState } from "react";
// // import { VEHICLE_LABEL, type VehicleClass } from "@/lib/service-vehicle-map";
// // import type { PackersScope, PackersTruck, RentalFleetItem, RentalMode, StepProps } from "@/types/captain-registration";
// // import { uploadCaptainFile } from "./DocumentsStep";

// // const input = "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm";
// // const SKILLS = ["AC installation", "Carpentry", "Heavy lifting", "Packing", "Furniture dismantling"];
// // const CLASSES: VehicleClass[] = ["BIKE", "AUTO", "CAR", "TRUCK"];
// // const emptyTruck = (): PackersTruck => ({ registrationNumber: "", capacityKg: 0, rcUrl: "", driverName: "", dlNumber: "", dlUrl: "" });

// // export default function ServiceDetailsStep({ draft, onChange }: StepProps) {
// //   const [busy, setBusy] = useState<string | null>(null);
// //   const [error, setError] = useState<string | null>(null);

// //   if (draft.mode === "RENTALS") {
// //     const r = draft.rentals;
// //     const toggle = (m: RentalMode) => onChange({ rentals: { ...r, modes: r.modes.includes(m) ? r.modes.filter((x) => x !== m) : [...r.modes, m] } });
// //     const setFleet = (fleet: RentalFleetItem[]) => onChange({ rentals: { ...r, fleet } });
// //     return (
// //       <div className="space-y-4">
// //         <h2 className="text-lg font-semibold">Rental setup</h2>
// //         <div className="flex gap-2">
// //           {([["WITH_DRIVER", "With driver"], ["SELF_DRIVE", "Self-drive"]] as const).map(([m, label]) => (
// //             <button key={m} type="button" onClick={() => toggle(m)}
// //               className={`flex-1 rounded-lg border p-3 text-sm ${r.modes.includes(m) ? "border-black ring-2 ring-black" : "border-gray-300"}`}>{label}</button>
// //           ))}
// //         </div>
// //         <div className="space-y-3">
// //           <div className="text-sm font-medium">Fleet</div>
// //           {r.fleet.map((f, i) => (
// //             <div key={i} className="space-y-2 rounded-xl border border-gray-300 p-3">
// //               <select className={input} value={f.vehicleClass} onChange={(e) => setFleet(r.fleet.map((x, j) => (j === i ? { ...x, vehicleClass: e.target.value as VehicleClass } : x)))}>
// //                 {CLASSES.map((c) => <option key={c} value={c}>{VEHICLE_LABEL[c]}</option>)}
// //               </select>
// //               <input className={input} placeholder="Registration number" value={f.registrationNumber} onChange={(e) => setFleet(r.fleet.map((x, j) => (j === i ? { ...x, registrationNumber: e.target.value.toUpperCase() } : x)))} />
// //               <div className="flex gap-2">
// //                 <input className={input} placeholder="Make" value={f.make} onChange={(e) => setFleet(r.fleet.map((x, j) => (j === i ? { ...x, make: e.target.value } : x)))} />
// //                 <input className={input} placeholder="Model" value={f.model} onChange={(e) => setFleet(r.fleet.map((x, j) => (j === i ? { ...x, model: e.target.value } : x)))} />
// //               </div>
// //               <button type="button" className="text-xs text-red-600" onClick={() => setFleet(r.fleet.filter((_, j) => j !== i))}>Remove</button>
// //             </div>
// //           ))}
// //           <button type="button" className="rounded-lg border border-dashed border-gray-400 px-3 py-2 text-sm"
// //             onClick={() => setFleet([...r.fleet, { vehicleClass: "CAR", registrationNumber: "", make: "", model: "" }])}>+ Add vehicle</button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   // PACKERS & MOVERS
// //   const p = draft.packers;
// //   const setP = (patch: Partial<typeof p>) => onChange({ packers: { ...p, ...patch } });
// //   const setTruck = (i: number, patch: Partial<PackersTruck>) => setP({ fleet: p.fleet.map((t, j) => (j === i ? { ...t, ...patch } : t)) });
// //   const upload = async (i: number, key: "rcUrl" | "dlUrl", file?: File | null) => {
// //     if (!file) return;
// //     setBusy(`${i}-${key}`); setError(null);
// //     try { setTruck(i, { [key]: await uploadCaptainFile(file, `truck${i}-${key}`) }); }
// //     catch (e) { setError(e instanceof Error ? e.message : "Upload failed"); }
// //     finally { setBusy(null); }
// //   };
// //   const intercity = p.scope === "INTERCITY" || p.scope === "BOTH";

// //   return (
// //     <div className="space-y-4">
// //       <h2 className="text-lg font-semibold">Packers & Movers setup</h2>
// //       {error && <p className="rounded-lg bg-red-50 p-2 text-sm text-red-700">{error}</p>}
// //       <div className="grid grid-cols-3 gap-2">
// //         {([["LOCAL", "Local city"], ["INTERCITY", "Intercity"], ["BOTH", "Both"]] as Array<[PackersScope, string]>).map(([v, label]) => (
// //           <button key={v} type="button" onClick={() => setP({ scope: v })}
// //             className={`rounded-lg border p-2 text-sm ${p.scope === v ? "border-black ring-2 ring-black" : "border-gray-300"}`}>{label}</button>
// //         ))}
// //       </div>
// //       {intercity && <input className={input} placeholder="GSTIN (required for intercity)" value={p.gstin} maxLength={15} onChange={(e) => setP({ gstin: e.target.value.toUpperCase() })} />}
// //       <div className="flex gap-2">
// //         <input className={input} type="number" min={0} placeholder="Crew size" value={p.crewSize || ""} onChange={(e) => setP({ crewSize: Number(e.target.value) })} />
// //         <input className={input} type="number" min={0} placeholder="Helpers" value={p.helperCount || ""} onChange={(e) => setP({ helperCount: Number(e.target.value) })} />
// //       </div>
// //       <div className="flex flex-wrap gap-2">
// //         {SKILLS.map((s) => (
// //           <button key={s} type="button" onClick={() => setP({ skills: p.skills.includes(s) ? p.skills.filter((x) => x !== s) : [...p.skills, s] })}
// //             className={`rounded-full border px-3 py-1 text-xs ${p.skills.includes(s) ? "border-black bg-black text-white" : "border-gray-300"}`}>{s}</button>
// //         ))}
// //       </div>

// //       <div className="space-y-3">
// //         <div className="text-sm font-medium">Trucks and drivers</div>
// //         {p.fleet.map((t, i) => (
// //           <div key={i} className="space-y-2 rounded-xl border border-gray-300 p-3">
// //             <input className={input} placeholder="Truck registration number" value={t.registrationNumber} onChange={(e) => setTruck(i, { registrationNumber: e.target.value.toUpperCase() })} />
// //             <input className={input} type="number" min={0} placeholder="Capacity (kg)" value={t.capacityKg || ""} onChange={(e) => setTruck(i, { capacityKg: Number(e.target.value) })} />
// //             <input className={input} placeholder="Driver name" value={t.driverName} onChange={(e) => setTruck(i, { driverName: e.target.value })} />
// //             <input className={input} placeholder="Commercial DL number" value={t.dlNumber} onChange={(e) => setTruck(i, { dlNumber: e.target.value.toUpperCase() })} />
// //             <label className="flex items-center justify-between text-sm">RC {t.rcUrl ? "✓" : ""}
// //               <input type="file" accept="image/*,application/pdf" disabled={busy === `${i}-rcUrl`} onChange={(e) => upload(i, "rcUrl", e.target.files?.[0])} className="text-xs" /></label>
// //             <label className="flex items-center justify-between text-sm">Driver DL {t.dlUrl ? "✓" : ""}
// //               <input type="file" accept="image/*,application/pdf" disabled={busy === `${i}-dlUrl`} onChange={(e) => upload(i, "dlUrl", e.target.files?.[0])} className="text-xs" /></label>
// //             <button type="button" className="text-xs text-red-600" onClick={() => setP({ fleet: p.fleet.filter((_, j) => j !== i) })}>Remove truck</button>
// //           </div>
// //         ))}
// //         <button type="button" className="rounded-lg border border-dashed border-gray-400 px-3 py-2 text-sm" onClick={() => setP({ fleet: [...p.fleet, emptyTruck()] })}>+ Add truck</button>
// //       </div>
// //     </div>
// //   );
// // }









// "use client";

// import { useState } from "react";
// import {
//   RIDE_CLASSES,
//   VEHICLE_LABEL,
//   type VehicleClass,
// } from "@/lib/service-vehicle-map";
// import type {
//   PackersScope,
//   PackersTruck,
//   RentalFleetItem,
//   RentalMode,
//   StepProps,
//   TruckType,
// } from "@/types/captain-registration";
// import { uploadCaptainFile } from "./DocumentsStep";

// const input =
//   "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-3.5 py-3 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

// const label =
//   "mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]";

// const TRUCKS: TruckType[] = ["3W", "4W", "CONTAINER"];

// const emptyTruck = (): PackersTruck => ({
//   registrationNumber: "",
//   capacityKg: 0,
//   truckType: "",
//   baseRupees: 0,
//   perKmRupees: 0,
//   rcUrl: "",
//   driverName: "",
//   dlNumber: "",
//   dlUrl: "",
// });

// export default function ServiceDetailsStep({ draft, onChange }: StepProps) {
//   const [busy, setBusy] = useState<string | null>(null);
//   const [error, setError] = useState<string | null>(null);

//   const pinYard = () => {
//     navigator.geolocation.getCurrentPosition(
//       (pos) =>
//         onChange({
//           yardLat: pos.coords.latitude,
//           yardLng: pos.coords.longitude,
//         }),
//       () => setError("Allow location, then try the yard button again.")
//     );
//   };

//   const yard = (
//     <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
//       <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-4">
//         <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//           📍
//         </div>

//         <div>
//           <h3 className="text-sm font-black text-[#142B49]">
//             Business Location
//           </h3>
//           <p className="mt-0.5 text-[11px] text-[#99918A]">
//             Enter your business and yard details
//           </p>
//         </div>
//       </div>

//       <div className="space-y-4 p-4">
//         <div>
//           <label className={label}>Business Name</label>
//           <input
//             className={input}
//             placeholder="Business name"
//             value={draft.businessName}
//             onChange={(e) => onChange({ businessName: e.target.value })}
//           />
//         </div>

//         <div>
//           <label className={label}>Yard Address</label>
//           <input
//             className={input}
//             placeholder="Yard address"
//             value={draft.yardAddress}
//             onChange={(e) => onChange({ yardAddress: e.target.value })}
//           />
//         </div>

//         <button
//           type="button"
//           className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F4B183] bg-[#FFF7F0] px-3 py-3 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
//           onClick={pinYard}
//         >
//           <span>📍</span>
//           Use my current location as the yard
//         </button>

//         {draft.yardLat != null && (
//           <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
//             <span>✓</span>
//             Yard location saved.
//           </p>
//         )}
//       </div>
//     </div>
//   );

//   if (draft.mode === "RENTALS") {
//     const r = draft.rentals;

//     const toggle = (m: RentalMode) =>
//       onChange({
//         rentals: {
//           ...r,
//           modes: r.modes.includes(m)
//             ? r.modes.filter((x) => x !== m)
//             : [...r.modes, m],
//         },
//       });

//     const setFleet = (fleet: RentalFleetItem[]) =>
//       onChange({ rentals: { ...r, fleet } });

//     return (
//       <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-7">
//         {/* Header */}
//         <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
//           <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
//           <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

//           <div className="relative flex items-center gap-4">
//             <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl">
//               🚗
//             </div>

//             <div>
//               <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
//                 SERVICE DETAILS
//               </p>
//               <h2 className="text-xl font-black tracking-tight sm:text-2xl">
//                 Rental Shop
//               </h2>
//               <p className="mt-1 text-xs text-white/70">
//                 Configure your rental business and fleet.
//               </p>
//             </div>
//           </div>
//         </div>

//         {error && (
//           <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
//             {error}
//           </p>
//         )}

//         {yard}

//         {/* Rental Mode */}
//         <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//           <div className="mb-4">
//             <h3 className="text-sm font-black text-[#142B49]">
//               Rental Mode
//             </h3>
//             <p className="mt-1 text-[11px] text-[#99918A]">
//               Select how customers can rent your vehicles.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             {(
//               [
//                 ["WITH_DRIVER", "With driver", "🚘"],
//                 ["SELF_DRIVE", "Self-drive", "🔑"],
//               ] as const
//             ).map(([m, text, icon]) => (
//               <button
//                 key={m}
//                 type="button"
//                 onClick={() => toggle(m)}
//                 className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition active:scale-[0.98] ${
//                   r.modes.includes(m)
//                     ? "border-[#F47B20] bg-[#FFF7F0] text-[#C9560A] shadow-sm"
//                     : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183] hover:bg-white"
//                 }`}
//               >
//                 <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
//                   {icon}
//                 </span>

//                 <span className="flex-1 text-xs font-extrabold">
//                   {text}
//                 </span>

//                 {r.modes.includes(m) && (
//                   <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F47B20] text-[10px] font-black text-white">
//                     ✓
//                   </span>
//                 )}
//               </button>
//             ))}
//           </div>
//         </section>

//         {/* Rental Fleet */}
//         <section className="space-y-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <h3 className="text-sm font-black text-[#142B49]">
//                 Rental Fleet
//               </h3>
//               <p className="mt-1 text-[11px] text-[#99918A]">
//                 Manage your available rental vehicles.
//               </p>
//             </div>

//             <span className="rounded-full border border-[#F6D5BE] bg-[#FFF2E8] px-3 py-1.5 text-[10px] font-black text-[#C9560A]">
//               {r.fleet.length} Vehicles
//             </span>
//           </div>

//           {r.fleet.map((f, i) => (
//             <div
//               key={i}
//               className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm transition hover:border-[#F4B183]"
//             >
//               <div className="flex items-center justify-between border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
//                 <div className="flex items-center gap-3">
//                   <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//                     🚙
//                   </span>
//                   <div>
//                     <p className="text-sm font-black text-[#142B49]">
//                       Vehicle {i + 1}
//                     </p>
//                     <p className="text-[10px] text-[#99918A]">
//                       Rental vehicle details
//                     </p>
//                   </div>
//                 </div>

//                 <button
//                   type="button"
//                   className="rounded-lg px-3 py-2 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
//                   onClick={() =>
//                     setFleet(r.fleet.filter((_, j) => j !== i))
//                   }
//                 >
//                   Remove
//                 </button>
//               </div>

//               <div className="space-y-4 p-4">
//                 <div>
//                   <label className={label}>Vehicle Class</label>
//                   <select
//                     className={input}
//                     value={f.vehicleClass}
//                     onChange={(e) =>
//                       setFleet(
//                         r.fleet.map((x, j) =>
//                           j === i
//                             ? {
//                                 ...x,
//                                 vehicleClass: e.target.value as VehicleClass,
//                               }
//                             : x
//                         )
//                       )
//                     }
//                   >
//                     {RIDE_CLASSES.map((c) => (
//                       <option key={c} value={c}>
//                         {VEHICLE_LABEL[c]}
//                       </option>
//                     ))}
//                   </select>
//                 </div>

//                 <div>
//                   <label className={label}>Registration Number</label>
//                   <input
//                     className={input}
//                     placeholder="Registration number"
//                     value={f.registrationNumber}
//                     onChange={(e) =>
//                       setFleet(
//                         r.fleet.map((x, j) =>
//                           j === i
//                             ? {
//                                 ...x,
//                                 registrationNumber: e.target.value.toUpperCase(),
//                               }
//                             : x
//                         )
//                       )
//                     }
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                   <div>
//                     <label className={label}>Make</label>
//                     <input
//                       className={input}
//                       placeholder="Make"
//                       value={f.make}
//                       onChange={(e) =>
//                         setFleet(
//                           r.fleet.map((x, j) =>
//                             j === i ? { ...x, make: e.target.value } : x
//                           )
//                         )
//                       }
//                     />
//                   </div>

//                   <div>
//                     <label className={label}>Model</label>
//                     <input
//                       className={input}
//                       placeholder="Model"
//                       value={f.model}
//                       onChange={(e) =>
//                         setFleet(
//                           r.fleet.map((x, j) =>
//                             j === i ? { ...x, model: e.target.value } : x
//                           )
//                         )
//                       }
//                     />
//                   </div>
//                 </div>

//                 <div>
//                   <label className={label}>Rent Per Day (₹)</label>
//                   <input
//                     className={input}
//                     type="number"
//                     min={1}
//                     placeholder="Rent per day, rupees"
//                     value={f.pricePerDayRupees || ""}
//                     onChange={(e) =>
//                       setFleet(
//                         r.fleet.map((x, j) =>
//                           j === i
//                             ? {
//                                 ...x,
//                                 pricePerDayRupees: Number(e.target.value),
//                               }
//                             : x
//                         )
//                       )
//                     }
//                   />
//                 </div>

//                 {/* Vehicle Photo */}
//                 <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
//                   <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
//                     <span className="flex items-center justify-between">
//                       <span>Vehicle Photo</span>
//                       {f.imageUrl && (
//                         <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
//                           ✓ Uploaded
//                         </span>
//                       )}
//                     </span>

//                     <input
//                       type="file"
//                       accept="image/*"
//                       className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766]"
//                       onChange={async (e) => {
//                         const file = e.target.files?.[0];
//                         if (!file) return;

//                         const imageUrl = await uploadCaptainFile(
//                           file,
//                           `rental-${i}`
//                         );

//                         setFleet(
//                           r.fleet.map((x, j) =>
//                             j === i ? { ...x, imageUrl } : x
//                           )
//                         );
//                       }}
//                     />
//                   </label>
//                 </div>
//               </div>
//             </div>
//           ))}

//           <button
//             type="button"
//             className="w-full rounded-xl border-2 border-dashed border-[#F4B183] bg-[#FFF7F0] px-3 py-4 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
//             onClick={() =>
//               setFleet([
//                 ...r.fleet,
//                 {
//                   vehicleClass: "CAB_NON_AC",
//                   registrationNumber: "",
//                   make: "",
//                   model: "",
//                   pricePerDayRupees: 0,
//                   imageUrl: "",
//                 },
//               ])
//             }
//           >
//             <span className="mr-2 text-base">+</span>
//             Add Vehicle
//           </button>
//         </section>
//       </div>
//     );
//   }

//   const p = draft.packers;

//   const setP = (patch: Partial<typeof p>) =>
//     onChange({ packers: { ...p, ...patch } });

//   const setTruck = (i: number, patch: Partial<PackersTruck>) =>
//     setP({
//       fleet: p.fleet.map((t, j) =>
//         j === i ? { ...t, ...patch } : t
//       ),
//     });

//   const upload = async (
//     i: number,
//     key: "rcUrl" | "dlUrl",
//     file?: File | null
//   ) => {
//     if (!file) return;

//     setBusy(`${i}-${key}`);
//     setError(null);

//     try {
//       setTruck(i, {
//         [key]: await uploadCaptainFile(file, `truck${i}-${key}`),
//       });
//     } catch (e) {
//       setError(e instanceof Error ? e.message : "Upload failed");
//     } finally {
//       setBusy(null);
//     }
//   };

//   const logistics = draft.mode === "LOGISTICS";

//   return (
//     <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-7">
//       {/* Header */}
//       <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
//         <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
//         <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

//         <div className="relative flex items-center gap-4">
//           <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl">
//             {logistics ? "🚚" : "📦"}
//           </div>

//           <div>
//             <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
//               SERVICE DETAILS
//             </p>
//             <h2 className="text-xl font-black tracking-tight sm:text-2xl">
//               {logistics ? "Logistics Company" : "Packers Company"}
//             </h2>
//             <p className="mt-1 text-xs text-white/70">
//               Configure your business and vehicle details.
//             </p>
//           </div>
//         </div>
//       </div>

//       {error && (
//         <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
//           {error}
//         </p>
//       )}

//       {yard}

//       {/* Packers Scope */}
//       {!logistics && (
//         <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//           <div className="mb-4">
//             <h3 className="text-sm font-black text-[#142B49]">
//               Service Coverage
//             </h3>
//             <p className="mt-1 text-[11px] text-[#99918A]">
//               Choose the areas your packing service covers.
//             </p>
//           </div>

//           <div className="grid grid-cols-3 gap-2">
//             {(["LOCAL", "INTERCITY", "BOTH"] as PackersScope[]).map((v) => (
//               <button
//                 key={v}
//                 type="button"
//                 onClick={() => setP({ scope: v })}
//                 className={`rounded-xl border-2 px-2 py-3.5 text-xs font-extrabold transition active:scale-[0.98] ${
//                   p.scope === v
//                     ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-sm"
//                     : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183]"
//                 }`}
//               >
//                 {v}
//               </button>
//             ))}
//           </div>
//         </section>
//       )}

//       {/* GSTIN */}
//       {(logistics ||
//         p.scope === "INTERCITY" ||
//         p.scope === "BOTH") && (
//         <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//           <label className={label}>GSTIN</label>
//           <input
//             className={input}
//             placeholder="GSTIN"
//             value={p.gstin}
//             maxLength={15}
//             onChange={(e) =>
//               setP({ gstin: e.target.value.toUpperCase() })
//             }
//           />
//         </section>
//       )}

//       {/* Crew Details */}
//       {!logistics && (
//         <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
//           <div className="mb-4">
//             <h3 className="text-sm font-black text-[#142B49]">
//               Crew Details
//             </h3>
//             <p className="mt-1 text-[11px] text-[#99918A]">
//               Enter your packing team information.
//             </p>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <div>
//               <label className={label}>Crew Size</label>
//               <input
//                 className={input}
//                 type="number"
//                 min={1}
//                 placeholder="Crew size"
//                 value={p.crewSize || ""}
//                 onChange={(e) =>
//                   setP({ crewSize: Number(e.target.value) })
//                 }
//               />
//             </div>

//             <div>
//               <label className={label}>Helpers</label>
//               <input
//                 className={input}
//                 type="number"
//                 min={0}
//                 placeholder="Helpers"
//                 value={p.helperCount || ""}
//                 onChange={(e) =>
//                   setP({ helperCount: Number(e.target.value) })
//                 }
//               />
//             </div>
//           </div>
//         </section>
//       )}

//       {/* Truck Fleet */}
//       <section className="space-y-4">
//         <div className="flex items-center justify-between">
//           <div>
//             <h3 className="text-sm font-black text-[#142B49]">
//               Vehicle Fleet
//             </h3>
//             <p className="mt-1 text-[11px] text-[#99918A]">
//               Manage your registered vehicles and documents.
//             </p>
//           </div>

//           <span className="rounded-full border border-[#F6D5BE] bg-[#FFF2E8] px-3 py-1.5 text-[10px] font-black text-[#C9560A]">
//             {p.fleet.length} Vehicles
//           </span>
//         </div>

//         {p.fleet.map((t, i) => (
//           <div
//             key={i}
//             className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm transition hover:border-[#F4B183]"
//           >
//             {/* Vehicle header */}
//             <div className="flex items-center justify-between border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
//               <div className="flex items-center gap-3">
//                 <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
//                   🚛
//                 </span>
//                 <div>
//                   <p className="text-sm font-black text-[#142B49]">
//                     Vehicle {i + 1}
//                   </p>
//                   <p className="text-[10px] text-[#99918A]">
//                     Fleet vehicle details
//                   </p>
//                 </div>
//               </div>

//               <button
//                 type="button"
//                 className="rounded-lg px-3 py-2 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
//                 onClick={() =>
//                   setP({
//                     fleet: p.fleet.filter((_, j) => j !== i),
//                   })
//                 }
//               >
//                 Remove
//               </button>
//             </div>

//             <div className="space-y-4 p-4">
//               <div>
//                 <label className={label}>Registration Number</label>
//                 <input
//                   className={input}
//                   placeholder="Registration number"
//                   value={t.registrationNumber}
//                   onChange={(e) =>
//                     setTruck(i, {
//                       registrationNumber: e.target.value.toUpperCase(),
//                     })
//                   }
//                 />
//               </div>

//               {/* Truck Type */}
//               <div>
//                 <label className={label}>Truck Type</label>
//                 <div className="grid grid-cols-3 gap-2">
//                   {TRUCKS.map((kind) => (
//                     <button
//                       key={kind}
//                       type="button"
//                       onClick={() => setTruck(i, { truckType: kind })}
//                       className={`rounded-xl border-2 px-2 py-3 text-xs font-extrabold transition active:scale-[0.98] ${
//                         t.truckType === kind
//                           ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A]"
//                           : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183]"
//                       }`}
//                     >
//                       {kind}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* Capacity */}
//               <div>
//                 <label className={label}>Capacity (KG)</label>
//                 <input
//                   className={input}
//                   type="number"
//                   min={1}
//                   placeholder="Capacity kg"
//                   value={t.capacityKg || ""}
//                   onChange={(e) =>
//                     setTruck(i, { capacityKg: Number(e.target.value) })
//                   }
//                 />
//               </div>

//               {/* Pricing */}
//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 <div>
//                   <label className={label}>Base Price (₹)</label>
//                   <input
//                     className={input}
//                     type="number"
//                     min={1}
//                     placeholder="Base price, rupees"
//                     value={t.baseRupees || ""}
//                     onChange={(e) =>
//                       setTruck(i, { baseRupees: Number(e.target.value) })
//                     }
//                   />
//                 </div>

//                 <div>
//                   <label className={label}>Per KM (₹)</label>
//                   <input
//                     className={input}
//                     type="number"
//                     min={0}
//                     placeholder="Per km, rupees"
//                     value={t.perKmRupees || ""}
//                     onChange={(e) =>
//                       setTruck(i, { perKmRupees: Number(e.target.value) })
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Driver Details */}
//               <div className="space-y-3 border-t border-[#E9E2DC] pt-4">
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4]">
//                     👨‍✈️
//                   </span>
//                   <h4 className="text-xs font-black text-[#142B49]">
//                     Driver Details
//                   </h4>
//                 </div>

//                 <div>
//                   <label className={label}>Driver Name</label>
//                   <input
//                     className={input}
//                     placeholder="Driver name"
//                     value={t.driverName}
//                     onChange={(e) =>
//                       setTruck(i, { driverName: e.target.value })
//                     }
//                   />
//                 </div>

//                 <div>
//                   <label className={label}>Driving Licence Number</label>
//                   <input
//                     className={input}
//                     placeholder="DL number"
//                     value={t.dlNumber}
//                     onChange={(e) =>
//                       setTruck(i, {
//                         dlNumber: e.target.value.toUpperCase(),
//                       })
//                     }
//                   />
//                 </div>
//               </div>

//               {/* Document Uploads */}
//               <div className="space-y-3 border-t border-[#E9E2DC] pt-4">
//                 <div className="flex items-center gap-2">
//                   <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4]">
//                     📑
//                   </span>
//                   <h4 className="text-xs font-black text-[#142B49]">
//                     Vehicle Documents
//                   </h4>
//                 </div>

//                 {/* RC Upload */}
//                 <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
//                   <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
//                     <span className="flex items-center justify-between gap-2">
//                       <span>Registration Certificate (RC)</span>
//                       {t.rcUrl && (
//                         <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
//                           ✓ Uploaded
//                         </span>
//                       )}
//                     </span>

//                     <input
//                       type="file"
//                       accept="image/*,application/pdf"
//                       className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766]"
//                       onChange={(e) =>
//                         upload(i, "rcUrl", e.target.files?.[0])
//                       }
//                     />
//                   </label>
//                 </div>

//                 {/* DL Upload */}
//                 <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
//                   <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
//                     <span className="flex items-center justify-between gap-2">
//                       <span>Driving Licence (DL)</span>
//                       {t.dlUrl && (
//                         <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
//                           ✓ Uploaded
//                         </span>
//                       )}
//                     </span>

//                     <input
//                       type="file"
//                       accept="image/*,application/pdf"
//                       disabled={busy === `${i}-dlUrl`}
//                       className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766] disabled:opacity-50"
//                       onChange={(e) =>
//                         upload(i, "dlUrl", e.target.files?.[0])
//                       }
//                     />

//                     {busy === `${i}-dlUrl` && (
//                       <span className="flex items-center gap-2 text-[10px] font-semibold text-[#D96510]">
//                         <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#F4B183] border-t-[#D96510]" />
//                         Uploading...
//                       </span>
//                     )}
//                   </label>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}

//         <button
//           type="button"
//           className="w-full rounded-xl border-2 border-dashed border-[#F4B183] bg-[#FFF7F0] px-3 py-4 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
//           onClick={() =>
//             setP({ fleet: [...p.fleet, emptyTruck()] })
//           }
//         >
//           <span className="mr-2 text-base">+</span>
//           Add Vehicle
//         </button>
//       </section>
//     </div>
//   );
// }






















"use client";

import { useState } from "react";
import {
  RIDE_CLASSES,
  VEHICLE_LABEL,
  type VehicleClass,
} from "@/lib/service-vehicle-map";
import type {
  PackersScope,
  PackersTruck,
  RentalFleetItem,
  RentalMode,
  StepProps,
  TruckType,
} from "@/types/captain-registration";
import { uploadCaptainFile } from "./DocumentsStep";
import { useLanguage } from "@/i18n/LanguageContext";

const input =
  "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-3.5 py-3 text-sm font-semibold text-[#142B49] outline-none transition placeholder:font-normal placeholder:text-[#AAA39D] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

const label =
  "mb-1.5 block text-[11px] font-extrabold uppercase tracking-wider text-[#142B49]";

const TRUCKS: TruckType[] = ["3W", "4W", "CONTAINER"];

const emptyTruck = (): PackersTruck => ({
  registrationNumber: "",
  capacityKg: 0,
  truckType: "",
  baseRupees: 0,
  perKmRupees: 0,
  rcUrl: "",
  driverName: "",
  dlNumber: "",
  dlUrl: "",
});

export default function ServiceDetailsStep({ draft, onChange }: StepProps) {
  const { t } = useLanguage();

  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const pinYard = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        onChange({
          yardLat: pos.coords.latitude,
          yardLng: pos.coords.longitude,
        }),
      () => setError(t("serviceDetailsLocationError"))
    );
  };

  const yard = (
    <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm">
      <div className="flex items-center gap-3 border-b border-[#F0E5DC] bg-[#FFFAF6] p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
          📍
        </div>

        <div>
          <h3 className="text-sm font-black text-[#142B49]">
            {t("serviceDetailsBusinessLocation")}
          </h3>
          <p className="mt-0.5 text-[11px] text-[#99918A]">
            {t("serviceDetailsBusinessLocationDescription")}
          </p>
        </div>
      </div>

      <div className="space-y-4 p-4">
        <div>
          <label className={label}>
            {t("serviceDetailsBusinessName")}
          </label>
          <input
            className={input}
            placeholder={t("serviceDetailsBusinessNamePlaceholder")}
            value={draft.businessName}
            onChange={(e) => onChange({ businessName: e.target.value })}
          />
        </div>

        <div>
          <label className={label}>
            {t("serviceDetailsYardAddress")}
          </label>
          <input
            className={input}
            placeholder={t("serviceDetailsYardAddressPlaceholder")}
            value={draft.yardAddress}
            onChange={(e) => onChange({ yardAddress: e.target.value })}
          />
        </div>

        <button
          type="button"
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#F4B183] bg-[#FFF7F0] px-3 py-3 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
          onClick={pinYard}
        >
          <span>📍</span>
          {t("serviceDetailsUseCurrentLocation")}
        </button>

        {draft.yardLat != null && (
          <p className="flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
            <span>✓</span>
            {t("serviceDetailsYardLocationSaved")}
          </p>
        )}
      </div>
    </div>
  );

  if (draft.mode === "RENTALS") {
    const r = draft.rentals;

    const toggle = (m: RentalMode) =>
      onChange({
        rentals: {
          ...r,
          modes: r.modes.includes(m)
            ? r.modes.filter((x) => x !== m)
            : [...r.modes, m],
        },
      });

    const setFleet = (fleet: RentalFleetItem[]) =>
      onChange({ rentals: { ...r, fleet } });

    const rentalModes = [
      {
        id: "WITH_DRIVER" as const,
        text: t("serviceDetailsWithDriver"),
        icon: "🚘",
      },
      {
        id: "SELF_DRIVE" as const,
        text: t("serviceDetailsSelfDrive"),
        icon: "🔑",
      },
    ];

    return (
      <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-7">
        {/* Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

          <div className="relative flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl">
              🚗
            </div>

            <div>
              <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
                {t("serviceDetailsHeader")}
              </p>
              <h2 className="text-xl font-black tracking-tight sm:text-2xl">
                {t("serviceDetailsRentalShop")}
              </h2>
              <p className="mt-1 text-xs text-white/70">
                {t("serviceDetailsRentalDescription")}
              </p>
            </div>
          </div>
        </div>

        {error && (
          <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
            {error}
          </p>
        )}

        {yard}

        {/* Rental Mode */}
        <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4">
            <h3 className="text-sm font-black text-[#142B49]">
              {t("serviceDetailsRentalMode")}
            </h3>
            <p className="mt-1 text-[11px] text-[#99918A]">
              {t("serviceDetailsRentalModeDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {rentalModes.map(({ id, text, icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => toggle(id)}
                className={`flex items-center gap-3 rounded-xl border-2 p-4 text-left transition active:scale-[0.98] ${
                  r.modes.includes(id)
                    ? "border-[#F47B20] bg-[#FFF7F0] text-[#C9560A] shadow-sm"
                    : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183] hover:bg-white"
                }`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  {icon}
                </span>

                <span className="flex-1 text-xs font-extrabold">
                  {text}
                </span>

                {r.modes.includes(id) && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#F47B20] text-[10px] font-black text-white">
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
        </section>

        {/* Rental Fleet */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-black text-[#142B49]">
                {t("serviceDetailsRentalFleet")}
              </h3>
              <p className="mt-1 text-[11px] text-[#99918A]">
                {t("serviceDetailsRentalFleetDescription")}
              </p>
            </div>

            <span className="rounded-full border border-[#F6D5BE] bg-[#FFF2E8] px-3 py-1.5 text-[10px] font-black text-[#C9560A]">
              {r.fleet.length} {t("serviceDetailsVehicles")}
            </span>
          </div>

          {r.fleet.map((f, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm transition hover:border-[#F4B183]"
            >
              <div className="flex items-center justify-between border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
                    🚙
                  </span>
                  <div>
                    <p className="text-sm font-black text-[#142B49]">
                      {t("serviceDetailsVehicle")} {i + 1}
                    </p>
                    <p className="text-[10px] text-[#99918A]">
                      {t("serviceDetailsRentalVehicleDetails")}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  className="rounded-lg px-3 py-2 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
                  onClick={() =>
                    setFleet(r.fleet.filter((_, j) => j !== i))
                  }
                >
                  {t("serviceDetailsRemove")}
                </button>
              </div>

              <div className="space-y-4 p-4">
                <div>
                  <label className={label}>
                    {t("serviceDetailsVehicleClass")}
                  </label>
                  <select
                    className={input}
                    value={f.vehicleClass}
                    onChange={(e) =>
                      setFleet(
                        r.fleet.map((x, j) =>
                          j === i
                            ? {
                                ...x,
                                vehicleClass: e.target.value as VehicleClass,
                              }
                            : x
                        )
                      )
                    }
                  >
                    {RIDE_CLASSES.map((c) => (
                      <option key={c} value={c}>
                        {VEHICLE_LABEL[c]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={label}>
                    {t("serviceDetailsRegistrationNumber")}
                  </label>
                  <input
                    className={input}
                    placeholder={t("serviceDetailsRegistrationPlaceholder")}
                    value={f.registrationNumber}
                    onChange={(e) =>
                      setFleet(
                        r.fleet.map((x, j) =>
                          j === i
                            ? {
                                ...x,
                                registrationNumber: e.target.value.toUpperCase(),
                              }
                            : x
                        )
                      )
                    }
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className={label}>
                      {t("serviceDetailsMake")}
                    </label>
                    <input
                      className={input}
                      placeholder={t("serviceDetailsMake")}
                      value={f.make}
                      onChange={(e) =>
                        setFleet(
                          r.fleet.map((x, j) =>
                            j === i ? { ...x, make: e.target.value } : x
                          )
                        )
                      }
                    />
                  </div>

                  <div>
                    <label className={label}>
                      {t("serviceDetailsModel")}
                    </label>
                    <input
                      className={input}
                      placeholder={t("serviceDetailsModel")}
                      value={f.model}
                      onChange={(e) =>
                        setFleet(
                          r.fleet.map((x, j) =>
                            j === i ? { ...x, model: e.target.value } : x
                          )
                        )
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className={label}>
                    {t("serviceDetailsRentPerDay")} (₹)
                  </label>
                  <input
                    className={input}
                    type="number"
                    min={1}
                    placeholder={t("serviceDetailsRentPlaceholder")}
                    value={f.pricePerDayRupees || ""}
                    onChange={(e) =>
                      setFleet(
                        r.fleet.map((x, j) =>
                          j === i
                            ? {
                                ...x,
                                pricePerDayRupees: Number(e.target.value),
                              }
                            : x
                        )
                      )
                    }
                  />
                </div>

                {/* Vehicle Photo */}
                <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
                  <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
                    <span className="flex items-center justify-between">
                      <span>{t("serviceDetailsVehiclePhoto")}</span>
                      {f.imageUrl && (
                        <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                          ✓ {t("serviceDetailsUploaded")}
                        </span>
                      )}
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766]"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;

                        try {
                          const imageUrl = await uploadCaptainFile(
                            file,
                            `rental-${i}`
                          );

                          setFleet(
                            r.fleet.map((x, j) =>
                              j === i ? { ...x, imageUrl } : x
                            )
                          );
                        } catch {
                          setError(t("serviceDetailsUploadFailed"));
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>
          ))}

          <button
            type="button"
            className="w-full rounded-xl border-2 border-dashed border-[#F4B183] bg-[#FFF7F0] px-3 py-4 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
            onClick={() =>
              setFleet([
                ...r.fleet,
                {
                  vehicleClass: "CAB_NON_AC",
                  registrationNumber: "",
                  make: "",
                  model: "",
                  pricePerDayRupees: 0,
                  imageUrl: "",
                },
              ])
            }
          >
            <span className="mr-2 text-base">+</span>
            {t("serviceDetailsAddVehicle")}
          </button>
        </section>
      </div>
    );
  }

  const p = draft.packers;

  const setP = (patch: Partial<typeof p>) =>
    onChange({ packers: { ...p, ...patch } });

  const setTruck = (i: number, patch: Partial<PackersTruck>) =>
    setP({
      fleet: p.fleet.map((truck, j) =>
        j === i ? { ...truck, ...patch } : truck
      ),
    });

  const upload = async (
    i: number,
    key: "rcUrl" | "dlUrl",
    file?: File | null
  ) => {
    if (!file) return;

    setBusy(`${i}-${key}`);
    setError(null);

    try {
      setTruck(i, {
        [key]: await uploadCaptainFile(file, `truck${i}-${key}`),
      });
    } catch {
      setError(t("serviceDetailsUploadFailed"));
    } finally {
      setBusy(null);
    }
  };

  const logistics = draft.mode === "LOGISTICS";

  return (
    <div className="mx-auto w-full max-w-5xl space-y-6 sm:space-y-7">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234766] p-5 text-white shadow-lg sm:p-6">
        <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/5" />
        <div className="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-[#F47B20]/10" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-2xl">
            {logistics ? "🚚" : "📦"}
          </div>

          <div>
            <p className="mb-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FDBA74]">
              {t("serviceDetailsHeader")}
            </p>
            <h2 className="text-xl font-black tracking-tight sm:text-2xl">
              {logistics
                ? t("serviceDetailsLogisticsCompany")
                : t("serviceDetailsPackersCompany")}
            </h2>
            <p className="mt-1 text-xs text-white/70">
              {t("serviceDetailsBusinessVehicleDescription")}
            </p>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {yard}

      {/* Packers Scope */}
      {!logistics && (
        <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4">
            <h3 className="text-sm font-black text-[#142B49]">
              {t("serviceDetailsServiceCoverage")}
            </h3>
            <p className="mt-1 text-[11px] text-[#99918A]">
              {t("serviceDetailsCoverageDescription")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["LOCAL", "INTERCITY", "BOTH"] as PackersScope[]).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setP({ scope: v })}
                className={`rounded-xl border-2 px-2 py-3.5 text-xs font-extrabold transition active:scale-[0.98] ${
                  p.scope === v
                    ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A] shadow-sm"
                    : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183]"
                }`}
              >
                {v === "LOCAL"
                  ? t("serviceDetailsLocal")
                  : v === "INTERCITY"
                    ? t("serviceDetailsIntercity")
                    : t("serviceDetailsBoth")}
              </button>
            ))}
          </div>
        </section>
      )}

      {/* GSTIN */}
      {(logistics ||
        p.scope === "INTERCITY" ||
        p.scope === "BOTH") && (
        <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
          <label className={label}>GSTIN</label>
          <input
            className={input}
            placeholder="GSTIN"
            value={p.gstin}
            maxLength={15}
            onChange={(e) =>
              setP({ gstin: e.target.value.toUpperCase() })
            }
          />
        </section>
      )}

      {/* Crew Details */}
      {!logistics && (
        <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-sm sm:p-5">
          <div className="mb-4">
            <h3 className="text-sm font-black text-[#142B49]">
              {t("serviceDetailsCrewDetails")}
            </h3>
            <p className="mt-1 text-[11px] text-[#99918A]">
              {t("serviceDetailsCrewDescription")}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className={label}>
                {t("serviceDetailsCrewSize")}
              </label>
              <input
                className={input}
                type="number"
                min={1}
                placeholder={t("serviceDetailsCrewSize")}
                value={p.crewSize || ""}
                onChange={(e) =>
                  setP({ crewSize: Number(e.target.value) })
                }
              />
            </div>

            <div>
              <label className={label}>
                {t("serviceDetailsHelpers")}
              </label>
              <input
                className={input}
                type="number"
                min={0}
                placeholder={t("serviceDetailsHelpers")}
                value={p.helperCount || ""}
                onChange={(e) =>
                  setP({ helperCount: Number(e.target.value) })
                }
              />
            </div>
          </div>
        </section>
      )}

      {/* Truck Fleet */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-black text-[#142B49]">
              {t("serviceDetailsVehicleFleet")}
            </h3>
            <p className="mt-1 text-[11px] text-[#99918A]">
              {t("serviceDetailsFleetDescription")}
            </p>
          </div>

          <span className="rounded-full border border-[#F6D5BE] bg-[#FFF2E8] px-3 py-1.5 text-[10px] font-black text-[#C9560A]">
            {p.fleet.length} {t("serviceDetailsVehicles")}
          </span>
        </div>

        {p.fleet.map((truck, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-sm transition hover:border-[#F4B183]"
          >
            {/* Vehicle header */}
            <div className="flex items-center justify-between border-b border-[#F0E5DC] bg-[#FFFAF6] px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF0E4] text-lg">
                  🚛
                </span>
                <div>
                  <p className="text-sm font-black text-[#142B49]">
                    {t("serviceDetailsVehicle")} {i + 1}
                  </p>
                  <p className="text-[10px] text-[#99918A]">
                    {t("serviceDetailsFleetVehicleDetails")}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className="rounded-lg px-3 py-2 text-[11px] font-bold text-red-600 transition hover:bg-red-50"
                onClick={() =>
                  setP({
                    fleet: p.fleet.filter((_, j) => j !== i),
                  })
                }
              >
                {t("serviceDetailsRemove")}
              </button>
            </div>

            <div className="space-y-4 p-4">
              <div>
                <label className={label}>
                  {t("serviceDetailsRegistrationNumber")}
                </label>
                <input
                  className={input}
                  placeholder={t("serviceDetailsRegistrationPlaceholder")}
                  value={truck.registrationNumber}
                  onChange={(e) =>
                    setTruck(i, {
                      registrationNumber: e.target.value.toUpperCase(),
                    })
                  }
                />
              </div>

              {/* Truck Type */}
              <div>
                <label className={label}>
                  {t("serviceDetailsTruckType")}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {TRUCKS.map((kind) => (
                    <button
                      key={kind}
                      type="button"
                      onClick={() => setTruck(i, { truckType: kind })}
                      className={`rounded-xl border-2 px-2 py-3 text-xs font-extrabold transition active:scale-[0.98] ${
                        truck.truckType === kind
                          ? "border-[#F47B20] bg-[#FFF2E8] text-[#C9560A]"
                          : "border-[#E9E2DC] bg-[#FFFAF6] text-[#55504B] hover:border-[#F4B183]"
                      }`}
                    >
                      {kind}
                    </button>
                  ))}
                </div>
              </div>

              {/* Capacity */}
              <div>
                <label className={label}>
                  {t("serviceDetailsCapacity")} (KG)
                </label>
                <input
                  className={input}
                  type="number"
                  min={1}
                  placeholder={t("serviceDetailsCapacityPlaceholder")}
                  value={truck.capacityKg || ""}
                  onChange={(e) =>
                    setTruck(i, { capacityKg: Number(e.target.value) })
                  }
                />
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className={label}>
                    {t("serviceDetailsBasePrice")} (₹)
                  </label>
                  <input
                    className={input}
                    type="number"
                    min={1}
                    placeholder={t("serviceDetailsBasePricePlaceholder")}
                    value={truck.baseRupees || ""}
                    onChange={(e) =>
                      setTruck(i, { baseRupees: Number(e.target.value) })
                    }
                  />
                </div>

                <div>
                  <label className={label}>
                    {t("serviceDetailsPerKm")} (₹)
                  </label>
                  <input
                    className={input}
                    type="number"
                    min={0}
                    placeholder={t("serviceDetailsPerKmPlaceholder")}
                    value={truck.perKmRupees || ""}
                    onChange={(e) =>
                      setTruck(i, { perKmRupees: Number(e.target.value) })
                    }
                  />
                </div>
              </div>

              {/* Driver Details */}
              <div className="space-y-3 border-t border-[#E9E2DC] pt-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4]">
                    👨‍✈️
                  </span>
                  <h4 className="text-xs font-black text-[#142B49]">
                    {t("serviceDetailsDriverDetails")}
                  </h4>
                </div>

                <div>
                  <label className={label}>
                    {t("serviceDetailsDriverName")}
                  </label>
                  <input
                    className={input}
                    placeholder={t("serviceDetailsDriverName")}
                    value={truck.driverName}
                    onChange={(e) =>
                      setTruck(i, { driverName: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className={label}>
                    {t("serviceDetailsDrivingLicence")}
                  </label>
                  <input
                    className={input}
                    placeholder={t("serviceDetailsDLPlaceholder")}
                    value={truck.dlNumber}
                    onChange={(e) =>
                      setTruck(i, {
                        dlNumber: e.target.value.toUpperCase(),
                      })
                    }
                  />
                </div>
              </div>

              {/* Document Uploads */}
              <div className="space-y-3 border-t border-[#E9E2DC] pt-4">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF0E4]">
                    📑
                  </span>
                  <h4 className="text-xs font-black text-[#142B49]">
                    {t("serviceDetailsVehicleDocuments")}
                  </h4>
                </div>

                {/* RC Upload */}
                <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
                  <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
                    <span className="flex items-center justify-between gap-2">
                      <span>
                        {t("serviceDetailsRegistrationCertificate")}
                      </span>
                      {truck.rcUrl && (
                        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                          ✓ {t("serviceDetailsUploaded")}
                        </span>
                      )}
                    </span>

                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766]"
                      onChange={(e) =>
                        upload(i, "rcUrl", e.target.files?.[0])
                      }
                    />
                  </label>
                </div>

                {/* DL Upload */}
                <div className="rounded-xl border border-dashed border-[#F4B183] bg-[#FFF7F0] p-4">
                  <label className="flex flex-col gap-3 text-xs font-bold text-[#142B49]">
                    <span className="flex items-center justify-between gap-2">
                      <span>
                        {t("serviceDetailsDrivingLicenceShort")}
                      </span>
                      {truck.dlUrl && (
                        <span className="shrink-0 rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                          ✓ {t("serviceDetailsUploaded")}
                        </span>
                      )}
                    </span>

                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      disabled={busy === `${i}-dlUrl`}
                      className="w-full text-xs text-[#77716B] file:mr-3 file:rounded-lg file:border-0 file:bg-[#142B49] file:px-3 file:py-2 file:text-xs file:font-bold file:text-white hover:file:bg-[#234766] disabled:opacity-50"
                      onChange={(e) =>
                        upload(i, "dlUrl", e.target.files?.[0])
                      }
                    />

                    {busy === `${i}-dlUrl` && (
                      <span className="flex items-center gap-2 text-[10px] font-semibold text-[#D96510]">
                        <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#F4B183] border-t-[#D96510]" />
                        {t("serviceDetailsUploading")}
                      </span>
                    )}
                  </label>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          type="button"
          className="w-full rounded-xl border-2 border-dashed border-[#F4B183] bg-[#FFF7F0] px-3 py-4 text-xs font-extrabold text-[#D96510] transition hover:border-[#D96510] hover:bg-[#FFF0E4] active:scale-[0.99]"
          onClick={() =>
            setP({ fleet: [...p.fleet, emptyTruck()] })
          }
        >
          <span className="mr-2 text-base">+</span>
          {t("serviceDetailsAddVehicle")}
        </button>
      </section>
    </div>
  );
}
