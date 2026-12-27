
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import {
// //   doc,
// //   onSnapshot,
// //   serverTimestamp,
// //   updateDoc,
// // } from "firebase/firestore";
// // import { db } from "@/lib/firebase";
// // import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// // import { CaptainShell } from "@/components/captain/CaptainShell";

// // interface Props {
// //   service: "ride" | "rentals" | "packers" | "logistics";
// // }

// // const VEHICLE_TYPES = [
// //   { id: "BIKE", label: "Bike / 2-Wheeler", icon: "🏍️" },
// //   { id: "AUTO", label: "Auto / 3-Wheeler", icon: "🛺" },
// //   { id: "CAR", label: "Cab / 4-Wheeler Car", icon: "🚗" },
// //   { id: "TRUCK", label: "Truck / Commercial", icon: "🚚" },
// // ] as const;

// // const TRUCK_SUBCATEGORIES = [
// //   { id: "3_WHEELER", label: "3-Wheeler Loader" },
// //   { id: "4_WHEELER", label: "4-Wheeler (Mini Truck / 1T)" },
// //   { id: "CONTAINER", label: "Closed Container / 2T+" },
// // ] as const;

// // const inputClass =
// //   "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#142B49] outline-none transition placeholder:text-[#A69B91] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

// // const labelClass =
// //   "mb-2 block text-xs font-bold uppercase tracking-wide text-[#68615B]";

// // function InfoCard({
// //   label,
// //   value,
// //   icon,
// //   mono = false,
// //   className = "",
// // }: {
// //   label: string;
// //   value: any;
// //   icon: string;
// //   mono?: boolean;
// //   className?: string;
// // }) {
// //   return (
// //     <div
// //       className={`group min-w-0 rounded-2xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F3C9A9] hover:shadow-[0_6px_18px_rgba(20,43,73,0.06)] ${className}`}
// //     >
// //       <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl transition group-hover:bg-[#FFE9D8]">
// //         {icon}
// //       </div>

// //       <p className="text-[10px] font-bold uppercase tracking-wider text-[#999087]">
// //         {label}
// //       </p>

// //       <p
// //         className={`mt-1.5 break-words text-sm font-bold text-[#142B49] ${
// //           mono ? "font-mono uppercase tracking-wide" : ""
// //         }`}
// //       >
// //         {value || "Not provided"}
// //       </p>
// //     </div>
// //   );
// // }

// // function SectionHeading({
// //   icon,
// //   title,
// //   subtitle,
// // }: {
// //   icon: string;
// //   title: string;
// //   subtitle?: string;
// // }) {
// //   return (
// //     <div className="mb-5 flex items-center gap-3">
// //       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl">
// //         {icon}
// //       </div>

// //       <div className="min-w-0">
// //         <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
// //           {title}
// //         </h3>

// //         {subtitle && (
// //           <p className="mt-1 text-xs leading-relaxed text-[#898078]">
// //             {subtitle}
// //           </p>
// //         )}
// //       </div>
// //     </div>
// //   );
// // }

// // export function VehicleDetailsView({ service }: Props) {
// //   const router = useRouter();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [data, setData] = useState<Record<string, any> | null>(null);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");
// //   const [saving, setSaving] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);

// //   const [form, setForm] = useState({
// //     vehicleType: "BIKE",
// //     truckSubcategory: "4_WHEELER",
// //     vehicleModel: "",
// //     vehicleNumber: "",
// //     vehicleColor: "",
// //     vehicleYear: "",
// //     drivingLicenseNumber: "",
// //   });

// //   useEffect(() => subscribeCaptainId(setCaptainId), []);

// //   useEffect(() => {
// //     if (!captainId) return;

// //     return onSnapshot(
// //       doc(db, "captains", captainId),
// //       (snap) => {
// //         if (!snap.exists()) {
// //           setError("Captain profile not found");
// //           return;
// //         }

// //         const docData = snap.data();
// //         setData(docData);
// //         setError("");

// //         setForm({
// //           vehicleType: docData.vehicleType || "BIKE",
// //           truckSubcategory: docData.truckSubcategory || "4_WHEELER",
// //           vehicleModel: docData.vehicleModel || "",
// //           vehicleNumber:
// //             docData.vehicleNumber || docData.registrationNumber || "",
// //           vehicleColor: docData.vehicleColor || "",
// //           vehicleYear: docData.vehicleYear || "",
// //           drivingLicenseNumber:
// //             docData.drivingLicenseNumber || docData.licenseNumber || "",
// //         });
// //       },
// //       (e) => setError(e.message)
// //     );
// //   }, [captainId]);

// //   const handleStartEdit = () => {
// //     if (!data) return;

// //     setForm({
// //       vehicleType: data.vehicleType || "BIKE",
// //       truckSubcategory: data.truckSubcategory || "4_WHEELER",
// //       vehicleModel: data.vehicleModel || "",
// //       vehicleNumber:
// //         data.vehicleNumber || data.registrationNumber || "",
// //       vehicleColor: data.vehicleColor || "",
// //       vehicleYear: data.vehicleYear || "",
// //       drivingLicenseNumber:
// //         data.drivingLicenseNumber || data.licenseNumber || "",
// //     });

// //     setError("");
// //     setSuccess("");
// //     setIsEditing(true);
// //   };

// //   const handleCancel = () => {
// //     setIsEditing(false);
// //     setError("");
// //   };

// //   const handleSave = async (e: React.FormEvent) => {
// //     e.preventDefault();

// //     if (!captainId || !data) return;

// //     if (!form.vehicleNumber.trim()) {
// //       setError("Vehicle registration number is required");
// //       return;
// //     }

// //     if (!form.vehicleModel.trim()) {
// //       setError("Vehicle model is required");
// //       return;
// //     }

// //     setSaving(true);
// //     setError("");
// //     setSuccess("");

// //     try {
// //       const prevType = data.vehicleType || "BIKE";
// //       const isTypeChanged = prevType !== form.vehicleType;

// //       // Previous vehicle details snapshot for audit
// //       const previousVehicleDetails = {
// //         vehicleType: data.vehicleType,
// //         vehicleModel: data.vehicleModel,
// //         vehicleNumber: data.vehicleNumber,
// //         vehicleColor: data.vehicleColor,
// //         vehicleYear: data.vehicleYear,
// //       };

// //       const updatedVehicleDetails = {
// //         vehicleType: form.vehicleType,
// //         truckSubcategory:
// //           form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
// //         vehicleModel: form.vehicleModel.trim(),
// //         vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
// //         vehicleColor: form.vehicleColor.trim(),
// //         vehicleYear: form.vehicleYear,
// //         drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),
// //       };

// //       // Preserve selectedServices, allowedServices and primaryService.
// //       // Only update vehicle configuration.
// //       await updateDoc(doc(db, "captains", captainId), {
// //         vehicleType: form.vehicleType,
// //         allowedVehicles: [form.vehicleType],
// //         currentVehicleType: form.vehicleType,
// //         requestedVehicleType: form.vehicleType,
// //         truckSubcategory:
// //           form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
// //         vehicleModel: form.vehicleModel.trim(),
// //         vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
// //         vehicleColor: form.vehicleColor.trim(),
// //         vehicleYear: form.vehicleYear,
// //         drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),

// //         // Audit and change lifecycle tracking
// //         vehicleChangeStatus: isTypeChanged ? "UPDATED" : "CONFIRMED",
// //         previousVehicleDetails,
// //         updatedVehicleDetails,
// //         vehicleVerificationStatus: "ACTIVE",

// //         updatedAt: serverTimestamp(),
// //       });

// //       setSuccess(
// //         "Vehicle details updated successfully! Dispatch eligibility refreshed."
// //       );
// //       setIsEditing(false);
// //     } catch (err: any) {
// //       console.error(err);
// //       setError(err?.message || "Failed to update vehicle details");
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const v = data?.vehicleDetails || data || {};

// //   const vehicleIcon =
// //     v.vehicleType === "AUTO"
// //       ? "🛺"
// //       : v.vehicleType === "CAR"
// //       ? "🚗"
// //       : v.vehicleType === "TRUCK"
// //       ? "🚚"
// //       : "🏍️";

// //   const approvedServices =
// //     data?.selectedServices || data?.allowedServices || [];

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="profile"
// //       title="Vehicle Details"
// //       subtitle={
// //         isEditing
// //           ? "Edit registered vehicle"
// //           : "Your registered vehicle information"
// //       }
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}/profile`)}
// //     >
// //       <div className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip pb-12 pt-3 sm:space-y-6 sm:pt-5">

// //         {/* PAGE INTRODUCTION */}
// //         <section className="relative isolate overflow-hidden rounded-[24px] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-5 text-white shadow-[0_10px_28px_rgba(20,43,73,0.12)] sm:p-7">
// //           <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-16 right-1/3 h-36 w-36 rounded-full bg-white/[0.05] blur-2xl" />

// //           <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
// //             <div className="flex min-w-0 items-center gap-4">
// //               <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl shadow-inner sm:h-16 sm:w-16">
// //                 {vehicleIcon}
// //               </div>

// //               <div className="min-w-0">
// //                 <p className="text-[10px] font-black tracking-[0.16em] text-[#FFB477] sm:text-xs">
// //                   {service === "packers" ? "JUONE PACKERS PARTNER" : "JU CAPTAIN"}
// //                 </p>

// //                 <h2 className="mt-1 text-xl font-black tracking-tight text-white sm:text-2xl">
// //                   {isEditing ? "Update Your Vehicle" : "Your Vehicle"}
// //                 </h2>

// //                 <p className="mt-1 text-xs leading-relaxed text-white/70 sm:text-sm">
// //                   {isEditing
// //                     ? "Keep your vehicle information up to date"
// //                     : "Vehicle information used for dispatch eligibility"}
// //                 </p>
// //               </div>
// //             </div>

// //             {!isEditing && data && (
// //               <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-2 text-[10px] font-bold text-emerald-100">
// //                 <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
// //                 Registered Vehicle
// //               </span>
// //             )}

// //             {isEditing && (
// //               <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-3 py-2 text-[10px] font-bold text-[#FFCB9F]">
// //                 ✏️ Editing Mode
// //               </span>
// //             )}
// //           </div>
// //         </section>

// //         {/* ERROR */}
// //         {error && (
// //           <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
// //             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-100">
// //               ⚠️
// //             </span>
// //             <span className="pt-1 leading-relaxed">{error}</span>
// //           </div>
// //         )}

// //         {/* SUCCESS */}
// //         {success && (
// //           <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
// //             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
// //               ✓
// //             </span>
// //             <span className="pt-1 leading-relaxed">{success}</span>
// //           </div>
// //         )}

// //         {/* LOADING */}
// //         {!data && !error && (
// //           <div className="rounded-2xl border border-[#E9E2DC] bg-white py-14 text-center shadow-sm">
// //             <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE0CC] border-t-[#F47B20]" />
// //             <p className="text-sm font-semibold text-[#555555]">
// //               Loading vehicle details...
// //             </p>
// //           </div>
// //         )}

// //         {/* VIEW MODE */}
// //         {data && !isEditing && (
// //           <div className="w-full space-y-5">

// //             {/* VEHICLE INFORMATION */}
// //             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6">
// //               <SectionHeading
// //                 icon="🚘"
// //                 title="Vehicle Information"
// //                 subtitle="Your currently registered vehicle details"
// //               />

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
// //                 <InfoCard
// //                   label="Vehicle Type"
// //                   value={v.vehicleType || "BIKE"}
// //                   icon="🚗"
// //                 />

// //                 {service === "packers" && v.vehicleType === "TRUCK" && (
// //                   <InfoCard
// //                     label="Truck Subcategory"
// //                     value={v.truckSubcategory || data.truckSubcategory}
// //                     icon="📦"
// //                   />
// //                 )}

// //                 <InfoCard
// //                   label="Registration Number"
// //                   value={v.vehicleNumber || v.registrationNumber}
// //                   icon="🔢"
// //                   mono
// //                 />

// //                 <InfoCard
// //                   label="Model Name"
// //                   value={v.vehicleModel}
// //                   icon="🚙"
// //                 />

// //                 <InfoCard
// //                   label="Manufacturing Year"
// //                   value={v.vehicleYear}
// //                   icon="📅"
// //                 />

// //                 <InfoCard
// //                   label="Vehicle Color"
// //                   value={v.vehicleColor}
// //                   icon="🎨"
// //                 />

// //                 <InfoCard
// //                   label="Driving License Number"
// //                   value={v.drivingLicenseNumber || data.drivingLicenseNumber}
// //                   icon="🪪"
// //                   mono
// //                 />
// //               </div>
// //             </section>

// //             {/* INSURANCE */}
// //             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6">
// //               <SectionHeading
// //                 icon="🛡️"
// //                 title="Vehicle Insurance"
// //                 subtitle="Your vehicle insurance policy information"
// //               />

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
// //                 <InfoCard
// //                   label="Policy Number"
// //                   value={data.insurancePolicyNumber}
// //                   icon="📄"
// //                   mono
// //                 />

// //                 <InfoCard
// //                   label="Insurance Provider"
// //                   value={data.insuranceProvider}
// //                   icon="🏢"
// //                 />

// //                 <InfoCard
// //                   label="Expiry Date"
// //                   value={data.insuranceExpiryDate}
// //                   icon="📅"
// //                 />
// //               </div>
// //             </section>

// //             {/* VEHICLE PHOTOGRAPHS */}
// //             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6">
// //               <SectionHeading
// //                 icon="📸"
// //                 title="Vehicle Photographs"
// //                 subtitle="Three required views of your vehicle"
// //               />

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
// //                 {[
// //                   {
// //                     title: "Front View",
// //                     icon: "🚘",
// //                     uploaded: data.vehicleFrontPhotoUrl,
// //                   },
// //                   {
// //                     title: "Rear (Plate)",
// //                     icon: "🔢",
// //                     uploaded: data.vehicleRearPhotoUrl,
// //                   },
// //                   {
// //                     title: "Side Angle",
// //                     icon: "📐",
// //                     uploaded: data.vehicleSidePhotoUrl,
// //                   },
// //                 ].map((photo) => (
// //                   <div
// //                     key={photo.title}
// //                     className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-4 text-center transition-all duration-200 hover:border-[#F6C29F] hover:shadow-sm"
// //                   >
// //                     <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-2xl shadow-sm">
// //                       {photo.icon}
// //                     </div>

// //                     <p className="text-xs font-extrabold text-[#142B49]">
// //                       {photo.title}
// //                     </p>

// //                     <span
// //                       className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
// //                         photo.uploaded
// //                           ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
// //                           : "border border-amber-200 bg-amber-50 text-amber-700"
// //                       }`}
// //                     >
// //                       <span className="h-1.5 w-1.5 rounded-full bg-current" />
// //                       {photo.uploaded ? "Uploaded" : "Pending"}
// //                     </span>
// //                   </div>
// //                 ))}
// //               </div>
// //             </section>

// //             {/* APPROVED SERVICE ASSIGNMENT */}
// //             <section className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-4 sm:p-5">
// //               <div className="flex flex-wrap items-center gap-3">
// //                 <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-xl shadow-sm">
// //                   🔒
// //                 </div>

// //                 <div className="min-w-0 flex-1">
// //                   <h3 className="text-sm font-extrabold text-[#142B49]">
// //                     Approved Service Assignment
// //                   </h3>
// //                   <p className="mt-0.5 text-xs text-[#898078]">
// //                     Your authorized service information
// //                   </p>
// //                 </div>

// //                 <span className="rounded-full border border-[#EBD6C4] bg-white px-3 py-1 text-[10px] font-bold text-[#A45B22]">
// //                   READ ONLY
// //                 </span>
// //               </div>

// //               <div className="mt-4 grid gap-3 sm:grid-cols-2">
// //                 <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
// //                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
// //                     Primary Service
// //                   </p>

// //                   <p className="mt-2 text-sm font-extrabold text-[#142B49]">
// //                     {data.primaryService || "JUPACKERS"}
// //                   </p>
// //                 </div>

// //                 <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
// //                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
// //                     Approved Services
// //                   </p>

// //                   <p className="mt-2 break-words text-sm font-extrabold text-[#142B49]">
// //                     {Array.isArray(approvedServices) && approvedServices.length
// //                       ? approvedServices.join(", ")
// //                       : "None"}
// //                   </p>
// //                 </div>
// //               </div>

// //               <p className="mt-3 rounded-xl border border-[#E9E2DC] bg-white/80 p-3 text-xs leading-relaxed text-[#77716B]">
// //                 Vehicle changes update dispatch eligibility for this approved
// //                 service only. Service transfers require Admin authorization.
// //               </p>
// //             </section>

// //             {/* EDIT BUTTON */}
// //             <div className="flex justify-stretch sm:justify-end">
// //               <button
// //                 type="button"
// //                 onClick={handleStartEdit}
// //                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(217,101,16,0.16)] transition hover:bg-[#D96510] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 sm:w-auto"
// //               >
// //                 <span>✏️</span>
// //                 Edit Vehicle Details
// //               </button>
// //             </div>
// //           </div>
// //         )}

// //         {/* EDIT MODE */}
// //         {data && isEditing && (
// //           <form
// //             onSubmit={handleSave}
// //             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6"
// //           >
// //             <div>
// //               <SectionHeading
// //                 icon="⚙️"
// //                 title="Edit Vehicle Details"
// //                 subtitle="Update your registered vehicle information"
// //               />

// //               <label className={labelClass}>Vehicle Type *</label>

// //               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
// //                 {VEHICLE_TYPES.map((t) => (
// //                   <button
// //                     key={t.id}
// //                     type="button"
// //                     onClick={() =>
// //                       setForm({ ...form, vehicleType: t.id })
// //                     }
// //                     className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
// //                       form.vehicleType === t.id
// //                         ? "border-[#F47B20] bg-[#FFF3E8] text-[#C9560A] ring-1 ring-[#F47B20] shadow-sm"
// //                         : "border-[#E9E2DC] bg-white text-[#555555] hover:border-[#F6C29F] hover:bg-[#FFFAF6]"
// //                     }`}
// //                   >
// //                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] text-2xl">
// //                       {t.icon}
// //                     </span>

// //                     <span className="flex-1 text-sm font-bold">
// //                       {t.label}
// //                     </span>

// //                     {form.vehicleType === t.id && (
// //                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs font-bold text-white">
// //                         ✓
// //                       </span>
// //                     )}
// //                   </button>
// //                 ))}
// //               </div>
// //             </div>

// //             {/* TRUCK SUBCATEGORY */}
// //             {form.vehicleType === "TRUCK" && (
// //               <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
// //                 <label className={labelClass}>Truck Subcategory</label>

// //                 <div className="space-y-2">
// //                   {TRUCK_SUBCATEGORIES.map((sub) => (
// //                     <label
// //                       key={sub.id}
// //                       className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
// //                         form.truckSubcategory === sub.id
// //                           ? "border-[#F47B20] bg-[#FFF3E8]"
// //                           : "border-[#E9E2DC] bg-white hover:border-[#F6C29F]"
// //                       }`}
// //                     >
// //                       <input
// //                         type="radio"
// //                         name="truckSubcategory"
// //                         checked={form.truckSubcategory === sub.id}
// //                         onChange={() =>
// //                           setForm({
// //                             ...form,
// //                             truckSubcategory: sub.id,
// //                           })
// //                         }
// //                         className="h-4 w-4 accent-[#F47B20]"
// //                       />

// //                       <span className="font-semibold text-[#333333]">
// //                         {sub.label}
// //                       </span>
// //                     </label>
// //                   ))}
// //                 </div>
// //               </div>
// //             )}

// //             {/* REGISTRATION NUMBER */}
// //             <div>
// //               <label className={labelClass}>Registration Number *</label>
// //               <input
// //                 type="text"
// //                 className={inputClass + " font-mono uppercase"}
// //                 placeholder="e.g. AP09FB3202"
// //                 value={form.vehicleNumber}
// //                 onChange={(e) =>
// //                   setForm({
// //                     ...form,
// //                     vehicleNumber: e.target.value
// //                       .toUpperCase()
// //                       .replace(/\s/g, ""),
// //                   })
// //                 }
// //                 required
// //               />
// //             </div>

// //             {/* VEHICLE MODEL */}
// //             <div>
// //               <label className={labelClass}>Vehicle Model *</label>
// //               <input
// //                 type="text"
// //                 className={inputClass}
// //                 placeholder="e.g. Bajaj RE, Honda Activa, Tata Ace"
// //                 value={form.vehicleModel}
// //                 onChange={(e) =>
// //                   setForm({ ...form, vehicleModel: e.target.value })
// //                 }
// //                 required
// //               />
// //             </div>

// //             {/* YEAR AND COLOR */}
// //             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
// //               <div>
// //                 <label className={labelClass}>Manufacturing Year</label>
// //                 <select
// //                   className={inputClass}
// //                   value={form.vehicleYear}
// //                   onChange={(e) =>
// //                     setForm({ ...form, vehicleYear: e.target.value })
// //                   }
// //                 >
// //                   <option value="">Select Year</option>
// //                   {Array.from({ length: 15 }, (_, i) => 2026 - i).map(
// //                     (y) => (
// //                       <option key={y} value={String(y)}>
// //                         {y}
// //                       </option>
// //                     )
// //                   )}
// //                 </select>
// //               </div>

// //               <div>
// //                 <label className={labelClass}>Vehicle Color</label>
// //                 <input
// //                   type="text"
// //                   className={inputClass}
// //                   placeholder="e.g. Blue"
// //                   value={form.vehicleColor}
// //                   onChange={(e) =>
// //                     setForm({ ...form, vehicleColor: e.target.value })
// //                   }
// //                 />
// //               </div>
// //             </div>

// //             {/* DRIVING LICENSE */}
// //             <div>
// //               <label className={labelClass}>
// //                 Driving License Number
// //               </label>
// //               <input
// //                 type="text"
// //                 className={inputClass + " font-mono uppercase"}
// //                 placeholder="e.g. AP09 20170001234"
// //                 value={form.drivingLicenseNumber}
// //                 onChange={(e) =>
// //                   setForm({
// //                     ...form,
// //                     drivingLicenseNumber: e.target.value.toUpperCase(),
// //                   })
// //                 }
// //               />
// //             </div>

// //             {/* ACTION BUTTONS */}
// //             <div className="flex flex-col gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-end">
// //               <button
// //                 type="button"
// //                 onClick={handleCancel}
// //                 disabled={saving}
// //                 className="rounded-xl border border-[#E5D8CE] bg-white px-8 py-3.5 text-sm font-bold text-[#555555] transition hover:bg-[#FFFAF6] disabled:opacity-50"
// //               >
// //                 Cancel
// //               </button>

// //               <button
// //                 type="submit"
// //                 disabled={saving}
// //                 className="flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
// //               >
// //                 {saving ? (
// //                   <>
// //                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
// //                     Saving...
// //                   </>
// //                 ) : (
// //                   "Save Vehicle Details"
// //                 )}
// //               </button>
// //             </div>
// //           </form>
// //         )}
// //       </div>
// //     </CaptainShell>
// //   );
// // }




// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   doc,
//   onSnapshot,
//   serverTimestamp,
//   updateDoc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import { subscribeCaptainId } from "@/lib/resolveCaptainId";
// import { CaptainShell } from "@/components/captain/CaptainShell";

// interface Props {
//   service: "ride" | "rentals" | "packers" | "logistics";
// }

// const VEHICLE_TYPES = [
//   { id: "BIKE", label: "Bike / 2-Wheeler", icon: "🏍️" },
//   { id: "AUTO", label: "Auto / 3-Wheeler", icon: "🛺" },
//   { id: "CAR", label: "Cab / 4-Wheeler Car", icon: "🚗" },
//   { id: "TRUCK", label: "Truck / Commercial", icon: "🚚" },
// ] as const;

// const TRUCK_SUBCATEGORIES = [
//   { id: "3_WHEELER", label: "3-Wheeler Loader" },
//   { id: "4_WHEELER", label: "4-Wheeler (Mini Truck / 1T)" },
//   { id: "CONTAINER", label: "Closed Container / 2T+" },
// ] as const;

// const inputClass =
//   "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#142B49] outline-none transition placeholder:text-[#A69B91] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

// const labelClass =
//   "mb-2 block text-xs font-bold uppercase tracking-wide text-[#68615B]";

// function InfoCard({
//   label,
//   value,
//   icon,
//   mono = false,
//   className = "",
// }: {
//   label: string;
//   value: any;
//   icon: string;
//   mono?: boolean;
//   className?: string;
// }) {
//   return (
//     <div
//       className={`group min-w-0 rounded-2xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F3C9A9] hover:shadow-[0_6px_18px_rgba(20,43,73,0.06)] ${className}`}
//     >
//       <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl transition group-hover:bg-[#FFE9D8]">
//         {icon}
//       </div>

//       <p className="text-[10px] font-bold uppercase tracking-wider text-[#999087]">
//         {label}
//       </p>

//       <p
//         className={`mt-1.5 break-words text-sm font-bold text-[#142B49] ${
//           mono ? "font-mono uppercase tracking-wide" : ""
//         }`}
//       >
//         {value || "Not provided"}
//       </p>
//     </div>
//   );
// }

// function SectionHeading({
//   icon,
//   title,
//   subtitle,
// }: {
//   icon: string;
//   title: string;
//   subtitle?: string;
// }) {
//   return (
//     <div className="mb-5 flex items-center gap-3">
//       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl">
//         {icon}
//       </div>

//       <div className="min-w-0">
//         <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
//           {title}
//         </h3>

//         {subtitle && (
//           <p className="mt-1 text-xs leading-relaxed text-[#898078]">
//             {subtitle}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

// export function VehicleDetailsView({ service }: Props) {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [data, setData] = useState<Record<string, any> | null>(null);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);

//   const [form, setForm] = useState({
//     vehicleType: "BIKE",
//     truckSubcategory: "4_WHEELER",
//     vehicleModel: "",
//     vehicleNumber: "",
//     vehicleColor: "",
//     vehicleYear: "",
//     drivingLicenseNumber: "",
//   });

//   useEffect(() => subscribeCaptainId(setCaptainId), []);

//   useEffect(() => {
//     if (!captainId) return;

//     return onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         if (!snap.exists()) {
//           setError("Captain profile not found");
//           return;
//         }

//         const docData = snap.data();
//         setData(docData);
//         setError("");

//         setForm({
//           vehicleType: docData.vehicleType || "BIKE",
//           truckSubcategory: docData.truckSubcategory || "4_WHEELER",
//           vehicleModel: docData.vehicleModel || "",
//           vehicleNumber:
//             docData.vehicleNumber || docData.registrationNumber || "",
//           vehicleColor: docData.vehicleColor || "",
//           vehicleYear: docData.vehicleYear || "",
//           drivingLicenseNumber:
//             docData.drivingLicenseNumber || docData.licenseNumber || "",
//         });
//       },
//       (e) => setError(e.message)
//     );
//   }, [captainId]);

//   const handleStartEdit = () => {
//     if (!data) return;

//     setForm({
//       vehicleType: data.vehicleType || "BIKE",
//       truckSubcategory: data.truckSubcategory || "4_WHEELER",
//       vehicleModel: data.vehicleModel || "",
//       vehicleNumber:
//         data.vehicleNumber || data.registrationNumber || "",
//       vehicleColor: data.vehicleColor || "",
//       vehicleYear: data.vehicleYear || "",
//       drivingLicenseNumber:
//         data.drivingLicenseNumber || data.licenseNumber || "",
//     });

//     setError("");
//     setSuccess("");
//     setIsEditing(true);
//   };

//   const handleCancel = () => {
//     setIsEditing(false);
//     setError("");
//   };

//   const handleSave = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!captainId || !data) return;

//     if (!form.vehicleNumber.trim()) {
//       setError("Vehicle registration number is required");
//       return;
//     }

//     if (!form.vehicleModel.trim()) {
//       setError("Vehicle model is required");
//       return;
//     }

//     setSaving(true);
//     setError("");
//     setSuccess("");

//     try {
//       const prevType = data.vehicleType || "BIKE";
//       const isTypeChanged = prevType !== form.vehicleType;

//       // Previous vehicle details snapshot for audit
//       const previousVehicleDetails = {
//         vehicleType: data.vehicleType,
//         vehicleModel: data.vehicleModel,
//         vehicleNumber: data.vehicleNumber,
//         vehicleColor: data.vehicleColor,
//         vehicleYear: data.vehicleYear,
//       };

//       const updatedVehicleDetails = {
//         vehicleType: form.vehicleType,
//         truckSubcategory:
//           form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
//         vehicleModel: form.vehicleModel.trim(),
//         vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
//         vehicleColor: form.vehicleColor.trim(),
//         vehicleYear: form.vehicleYear,
//         drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),
//       };

//       // Preserve selectedServices, allowedServices and primaryService.
//       // Only update vehicle configuration.
//       await updateDoc(doc(db, "captains", captainId), {
//         vehicleType: form.vehicleType,
//         allowedVehicles: [form.vehicleType],
//         currentVehicleType: form.vehicleType,
//         requestedVehicleType: form.vehicleType,
//         truckSubcategory:
//           form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
//         vehicleModel: form.vehicleModel.trim(),
//         vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
//         vehicleColor: form.vehicleColor.trim(),
//         vehicleYear: form.vehicleYear,
//         drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),

//         // Audit and change lifecycle tracking
//         vehicleChangeStatus: isTypeChanged ? "UPDATED" : "CONFIRMED",
//         previousVehicleDetails,
//         updatedVehicleDetails,
//         vehicleVerificationStatus: "ACTIVE",

//         updatedAt: serverTimestamp(),
//       });

//       setSuccess(
//         "Vehicle details updated successfully! Dispatch eligibility refreshed."
//       );
//       setIsEditing(false);
//     } catch (err: any) {
//       console.error(err);
//       setError(err?.message || "Failed to update vehicle details");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const v = data?.vehicleDetails || data || {};

//   const vehicleIcon =
//     v.vehicleType === "AUTO"
//       ? "🛺"
//       : v.vehicleType === "CAR"
//       ? "🚗"
//       : v.vehicleType === "TRUCK"
//       ? "🚚"
//       : "🏍️";

//   const approvedServices =
//     data?.selectedServices || data?.allowedServices || [];

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="profile"
//       title="Vehicle Details"
//       subtitle={
//         isEditing
//           ? "Edit registered vehicle"
//           : "Your registered vehicle information"
//       }
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}/profile`)}
//     >
//       <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip pb-12 pt-2 sm:space-y-5 sm:pt-4">

//         {/* COMPACT PAGE INTRODUCTION */}
//         <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-3 text-white shadow-[0_6px_20px_rgba(20,43,73,0.10)] sm:rounded-[22px] sm:p-5">
//           <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F47B20]/15 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-16 right-1/3 h-28 w-28 rounded-full bg-white/[0.05] blur-2xl" />

//           <div className="relative flex items-center gap-2.5 sm:gap-4">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xl shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
//               {vehicleIcon}
//             </div>

//             <div className="min-w-0 flex-1">
//               <p className="text-[9px] font-black tracking-[0.15em] text-[#FFB477] sm:text-[10px] sm:tracking-[0.16em]">
//                 {service === "packers" ? "JUONE PACKERS PARTNER" : "JU CAPTAIN"}
//               </p>

//               <h2 className="mt-0.5 text-base font-black leading-tight tracking-tight text-white sm:mt-1 sm:text-xl">
//                 {isEditing ? "Update Your Vehicle" : "Your Vehicle"}
//               </h2>

//               <p className="mt-0.5 text-[10px] leading-4 text-white/70 sm:mt-1 sm:text-xs sm:leading-5">
//                 {isEditing
//                   ? "Keep your vehicle information up to date"
//                   : "Vehicle information used for dispatch eligibility"}
//               </p>
//             </div>
//           </div>

//           {!isEditing && data && (
//             <div className="relative mt-2.5 sm:mt-3">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1.5 text-[9px] font-bold text-emerald-100 sm:px-3 sm:text-[10px]">
//                 <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
//                 Registered Vehicle
//               </span>
//             </div>
//           )}

//           {isEditing && (
//             <div className="relative mt-2.5 sm:mt-3">
//               <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1.5 text-[9px] font-bold text-[#FFCB9F] sm:px-3 sm:text-[10px]">
//                 ✏️ Editing Mode
//               </span>
//             </div>
//           )}
//         </section>

//         {/* ERROR */}
//         {error && (
//           <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
//             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-100">
//               ⚠️
//             </span>
//             <span className="pt-1 leading-relaxed">{error}</span>
//           </div>
//         )}

//         {/* SUCCESS */}
//         {success && (
//           <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
//             <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
//               ✓
//             </span>
//             <span className="pt-1 leading-relaxed">{success}</span>
//           </div>
//         )}

//         {/* LOADING */}
//         {!data && !error && (
//           <div className="rounded-2xl border border-[#E9E2DC] bg-white py-14 text-center shadow-sm">
//             <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE0CC] border-t-[#F47B20]" />
//             <p className="text-sm font-semibold text-[#555555]">
//               Loading vehicle details...
//             </p>
//           </div>
//         )}

//         {/* VIEW MODE */}
//         {data && !isEditing && (
//           <div className="w-full space-y-4 sm:space-y-5">

//             {/* VEHICLE INFORMATION */}
//             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
//               <SectionHeading
//                 icon="🚘"
//                 title="Vehicle Information"
//                 subtitle="Your currently registered vehicle details"
//               />

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
//                 <InfoCard
//                   label="Vehicle Type"
//                   value={v.vehicleType || "BIKE"}
//                   icon="🚗"
//                 />

//                 {service === "packers" && v.vehicleType === "TRUCK" && (
//                   <InfoCard
//                     label="Truck Subcategory"
//                     value={v.truckSubcategory || data.truckSubcategory}
//                     icon="📦"
//                   />
//                 )}

//                 <InfoCard
//                   label="Registration Number"
//                   value={v.vehicleNumber || v.registrationNumber}
//                   icon="🔢"
//                   mono
//                 />

//                 <InfoCard
//                   label="Model Name"
//                   value={v.vehicleModel}
//                   icon="🚙"
//                 />

//                 <InfoCard
//                   label="Manufacturing Year"
//                   value={v.vehicleYear}
//                   icon="📅"
//                 />

//                 <InfoCard
//                   label="Vehicle Color"
//                   value={v.vehicleColor}
//                   icon="🎨"
//                 />

//                 <InfoCard
//                   label="Driving License Number"
//                   value={v.drivingLicenseNumber || data.drivingLicenseNumber}
//                   icon="🪪"
//                   mono
//                 />
//               </div>
//             </section>

//             {/* INSURANCE */}
//             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
//               <SectionHeading
//                 icon="🛡️"
//                 title="Vehicle Insurance"
//                 subtitle="Your vehicle insurance policy information"
//               />

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
//                 <InfoCard
//                   label="Policy Number"
//                   value={data.insurancePolicyNumber}
//                   icon="📄"
//                   mono
//                 />

//                 <InfoCard
//                   label="Insurance Provider"
//                   value={data.insuranceProvider}
//                   icon="🏢"
//                 />

//                 <InfoCard
//                   label="Expiry Date"
//                   value={data.insuranceExpiryDate}
//                   icon="📅"
//                 />
//               </div>
//             </section>

//             {/* VEHICLE PHOTOGRAPHS */}
//             <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
//               <SectionHeading
//                 icon="📸"
//                 title="Vehicle Photographs"
//                 subtitle="Three required views of your vehicle"
//               />

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
//                 {[
//                   {
//                     title: "Front View",
//                     icon: "🚘",
//                     uploaded: data.vehicleFrontPhotoUrl,
//                   },
//                   {
//                     title: "Rear (Plate)",
//                     icon: "🔢",
//                     uploaded: data.vehicleRearPhotoUrl,
//                   },
//                   {
//                     title: "Side Angle",
//                     icon: "📐",
//                     uploaded: data.vehicleSidePhotoUrl,
//                   },
//                 ].map((photo) => (
//                   <div
//                     key={photo.title}
//                     className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-4 text-center transition-all duration-200 hover:border-[#F6C29F] hover:shadow-sm"
//                   >
//                     <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-2xl shadow-sm">
//                       {photo.icon}
//                     </div>

//                     <p className="text-xs font-extrabold text-[#142B49]">
//                       {photo.title}
//                     </p>

//                     <span
//                       className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
//                         photo.uploaded
//                           ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
//                           : "border border-amber-200 bg-amber-50 text-amber-700"
//                       }`}
//                     >
//                       <span className="h-1.5 w-1.5 rounded-full bg-current" />
//                       {photo.uploaded ? "Uploaded" : "Pending"}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* APPROVED SERVICE ASSIGNMENT */}
//             <section className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-5">
//               <div className="flex flex-wrap items-center gap-3">
//                 <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-xl shadow-sm">
//                   🔒
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <h3 className="text-sm font-extrabold text-[#142B49]">
//                     Approved Service Assignment
//                   </h3>
//                   <p className="mt-0.5 text-xs text-[#898078]">
//                     Your authorized service information
//                   </p>
//                 </div>

//                 <span className="rounded-full border border-[#EBD6C4] bg-white px-3 py-1 text-[10px] font-bold text-[#A45B22]">
//                   READ ONLY
//                 </span>
//               </div>

//               <div className="mt-4 grid gap-3 sm:grid-cols-2">
//                 <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
//                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                     Primary Service
//                   </p>

//                   <p className="mt-2 text-sm font-extrabold text-[#142B49]">
//                     {data.primaryService || "JUPACKERS"}
//                   </p>
//                 </div>

//                 <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
//                   <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                     Approved Services
//                   </p>

//                   <p className="mt-2 break-words text-sm font-extrabold text-[#142B49]">
//                     {Array.isArray(approvedServices) && approvedServices.length
//                       ? approvedServices.join(", ")
//                       : "None"}
//                   </p>
//                 </div>
//               </div>

//               <p className="mt-3 rounded-xl border border-[#E9E2DC] bg-white/80 p-3 text-xs leading-relaxed text-[#77716B]">
//                 Vehicle changes update dispatch eligibility for this approved
//                 service only. Service transfers require Admin authorization.
//               </p>
//             </section>

//             {/* EDIT BUTTON */}
//             <div className="flex justify-stretch sm:justify-end">
//               <button
//                 type="button"
//                 onClick={handleStartEdit}
//                 className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(217,101,16,0.16)] transition hover:bg-[#D96510] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 sm:w-auto"
//               >
//                 <span>✏️</span>
//                 Edit Vehicle Details
//               </button>
//             </div>
//           </div>
//         )}

//         {/* EDIT MODE */}
//         {data && isEditing && (
//           <form
//             onSubmit={handleSave}
//             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6"
//           >
//             <div>
//               <SectionHeading
//                 icon="⚙️"
//                 title="Edit Vehicle Details"
//                 subtitle="Update your registered vehicle information"
//               />

//               <label className={labelClass}>Vehicle Type *</label>

//               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                 {VEHICLE_TYPES.map((t) => (
//                   <button
//                     key={t.id}
//                     type="button"
//                     onClick={() =>
//                       setForm({ ...form, vehicleType: t.id })
//                     }
//                     className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
//                       form.vehicleType === t.id
//                         ? "border-[#F47B20] bg-[#FFF3E8] text-[#C9560A] ring-1 ring-[#F47B20] shadow-sm"
//                         : "border-[#E9E2DC] bg-white text-[#555555] hover:border-[#F6C29F] hover:bg-[#FFFAF6]"
//                     }`}
//                   >
//                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] text-2xl">
//                       {t.icon}
//                     </span>

//                     <span className="flex-1 text-sm font-bold">
//                       {t.label}
//                     </span>

//                     {form.vehicleType === t.id && (
//                       <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs font-bold text-white">
//                         ✓
//                       </span>
//                     )}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* TRUCK SUBCATEGORY */}
//             {form.vehicleType === "TRUCK" && (
//               <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
//                 <label className={labelClass}>Truck Subcategory</label>

//                 <div className="space-y-2">
//                   {TRUCK_SUBCATEGORIES.map((sub) => (
//                     <label
//                       key={sub.id}
//                       className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
//                         form.truckSubcategory === sub.id
//                           ? "border-[#F47B20] bg-[#FFF3E8]"
//                           : "border-[#E9E2DC] bg-white hover:border-[#F6C29F]"
//                       }`}
//                     >
//                       <input
//                         type="radio"
//                         name="truckSubcategory"
//                         checked={form.truckSubcategory === sub.id}
//                         onChange={() =>
//                           setForm({
//                             ...form,
//                             truckSubcategory: sub.id,
//                           })
//                         }
//                         className="h-4 w-4 accent-[#F47B20]"
//                       />

//                       <span className="font-semibold text-[#333333]">
//                         {sub.label}
//                       </span>
//                     </label>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* REGISTRATION NUMBER */}
//             <div>
//               <label className={labelClass}>Registration Number *</label>
//               <input
//                 type="text"
//                 className={inputClass + " font-mono uppercase"}
//                 placeholder="e.g. AP09FB3202"
//                 value={form.vehicleNumber}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     vehicleNumber: e.target.value
//                       .toUpperCase()
//                       .replace(/\s/g, ""),
//                   })
//                 }
//                 required
//               />
//             </div>

//             {/* VEHICLE MODEL */}
//             <div>
//               <label className={labelClass}>Vehicle Model *</label>
//               <input
//                 type="text"
//                 className={inputClass}
//                 placeholder="e.g. Bajaj RE, Honda Activa, Tata Ace"
//                 value={form.vehicleModel}
//                 onChange={(e) =>
//                   setForm({ ...form, vehicleModel: e.target.value })
//                 }
//                 required
//               />
//             </div>

//             {/* YEAR AND COLOR */}
//             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
//               <div>
//                 <label className={labelClass}>Manufacturing Year</label>
//                 <select
//                   className={inputClass}
//                   value={form.vehicleYear}
//                   onChange={(e) =>
//                     setForm({ ...form, vehicleYear: e.target.value })
//                   }
//                 >
//                   <option value="">Select Year</option>
//                   {Array.from({ length: 15 }, (_, i) => 2026 - i).map(
//                     (y) => (
//                       <option key={y} value={String(y)}>
//                         {y}
//                       </option>
//                     )
//                   )}
//                 </select>
//               </div>

//               <div>
//                 <label className={labelClass}>Vehicle Color</label>
//                 <input
//                   type="text"
//                   className={inputClass}
//                   placeholder="e.g. Blue"
//                   value={form.vehicleColor}
//                   onChange={(e) =>
//                     setForm({ ...form, vehicleColor: e.target.value })
//                   }
//                 />
//               </div>
//             </div>

//             {/* DRIVING LICENSE */}
//             <div>
//               <label className={labelClass}>
//                 Driving License Number
//               </label>
//               <input
//                 type="text"
//                 className={inputClass + " font-mono uppercase"}
//                 placeholder="e.g. AP09 20170001234"
//                 value={form.drivingLicenseNumber}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     drivingLicenseNumber: e.target.value.toUpperCase(),
//                   })
//                 }
//               />
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="flex flex-col gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-end">
//               <button
//                 type="button"
//                 onClick={handleCancel}
//                 disabled={saving}
//                 className="rounded-xl border border-[#E5D8CE] bg-white px-8 py-3.5 text-sm font-bold text-[#555555] transition hover:bg-[#FFFAF6] disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {saving ? (
//                   <>
//                     <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
//                     Saving...
//                   </>
//                 ) : (
//                   "Save Vehicle Details"
//                 )}
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </CaptainShell>
//   );
// }
























"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { subscribeCaptainId } from "@/lib/resolveCaptainId";
import { CaptainShell } from "@/components/captain/CaptainShell";
import { useLanguage } from "@/i18n/LanguageContext";

interface Props {
  service: "ride" | "rentals" | "packers" | "logistics";
}

const inputClass =
  "w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] px-4 py-3 text-sm text-[#142B49] outline-none transition placeholder:text-[#A69B91] focus:border-[#F47B20] focus:bg-white focus:ring-4 focus:ring-[#F47B20]/10";

const labelClass =
  "mb-2 block text-xs font-bold uppercase tracking-wide text-[#68615B]";

function InfoCard({
  label,
  value,
  icon,
  mono = false,
}: {
  label: string;
  value: any;
  icon: string;
  mono?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <div className="group min-w-0 rounded-2xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F3C9A9] hover:shadow-[0_6px_18px_rgba(20,43,73,0.06)]">
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl transition group-hover:bg-[#FFE9D8]">
        {icon}
      </div>
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#999087]">
        {label}
      </p>
      <p
        className={`mt-1.5 break-words text-sm font-bold text-[#142B49] ${
          mono ? "font-mono uppercase tracking-wide" : ""
        }`}
      >
        {value || t("vehicleNotProvided")}
      </p>
    </div>
  );
}

function SectionHeading({
  icon,
  title,
  subtitle,
}: {
  icon: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFF3E8] text-xl">
        {icon}
      </div>
      <div className="min-w-0">
        <h3 className="text-sm font-extrabold text-[#142B49] sm:text-base">
          {title}
        </h3>
        {subtitle && (
          <p className="mt-1 text-xs leading-relaxed text-[#898078]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

export function VehicleDetailsView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const VEHICLE_TYPES = [
    { id: "BIKE", label: t("vehicleBike"), icon: "🏍️" },
    { id: "AUTO", label: t("vehicleAuto"), icon: "🛺" },
    { id: "CAR", label: t("vehicleCar"), icon: "🚗" },
    { id: "TRUCK", label: t("vehicleTruck"), icon: "🚚" },
  ] as const;

  const TRUCK_SUBCATEGORIES = [
    { id: "3_WHEELER", label: t("vehicleThreeWheelerLoader") },
    { id: "4_WHEELER", label: t("vehicleFourWheelerMiniTruck") },
    { id: "CONTAINER", label: t("vehicleClosedContainer") },
  ] as const;

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [data, setData] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [form, setForm] = useState({
    vehicleType: "BIKE",
    truckSubcategory: "4_WHEELER",
    vehicleModel: "",
    vehicleNumber: "",
    vehicleColor: "",
    vehicleYear: "",
    drivingLicenseNumber: "",
  });

  useEffect(() => subscribeCaptainId(setCaptainId), []);

  useEffect(() => {
    if (!captainId) return;

    return onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        if (!snap.exists()) {
          setError(t("vehicleProfileNotFound"));
          return;
        }

        const docData = snap.data();
        setData(docData);
        setError("");

        setForm({
          vehicleType: docData.vehicleType || "BIKE",
          truckSubcategory: docData.truckSubcategory || "4_WHEELER",
          vehicleModel: docData.vehicleModel || "",
          vehicleNumber:
            docData.vehicleNumber || docData.registrationNumber || "",
          vehicleColor: docData.vehicleColor || "",
          vehicleYear: docData.vehicleYear || "",
          drivingLicenseNumber:
            docData.drivingLicenseNumber || docData.licenseNumber || "",
        });
      },
      (e) => setError(e.message)
    );
  }, [captainId]);

  const handleStartEdit = () => {
    if (!data) return;

    setForm({
      vehicleType: data.vehicleType || "BIKE",
      truckSubcategory: data.truckSubcategory || "4_WHEELER",
      vehicleModel: data.vehicleModel || "",
      vehicleNumber: data.vehicleNumber || data.registrationNumber || "",
      vehicleColor: data.vehicleColor || "",
      vehicleYear: data.vehicleYear || "",
      drivingLicenseNumber:
        data.drivingLicenseNumber || data.licenseNumber || "",
    });

    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setError("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!captainId || !data) return;

    if (!form.vehicleNumber.trim()) {
      setError(t("vehicleRegistrationRequired"));
      return;
    }

    if (!form.vehicleModel.trim()) {
      setError(t("vehicleModelRequired"));
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const prevType = data.vehicleType || "BIKE";
      const isTypeChanged = prevType !== form.vehicleType;

      const previousVehicleDetails = {
        vehicleType: data.vehicleType,
        vehicleModel: data.vehicleModel,
        vehicleNumber: data.vehicleNumber,
        vehicleColor: data.vehicleColor,
        vehicleYear: data.vehicleYear,
      };

      const updatedVehicleDetails = {
        vehicleType: form.vehicleType,
        truckSubcategory:
          form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
        vehicleModel: form.vehicleModel.trim(),
        vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
        vehicleColor: form.vehicleColor.trim(),
        vehicleYear: form.vehicleYear,
        drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),
      };

      // Preserve selectedServices, allowedServices and primaryService.
      // Only update vehicle configuration.
      await updateDoc(doc(db, "captains", captainId), {
        vehicleType: form.vehicleType,
        allowedVehicles: [form.vehicleType],
        currentVehicleType: form.vehicleType,
        requestedVehicleType: form.vehicleType,
        truckSubcategory:
          form.vehicleType === "TRUCK" ? form.truckSubcategory : null,
        vehicleModel: form.vehicleModel.trim(),
        vehicleNumber: form.vehicleNumber.trim().toUpperCase(),
        vehicleColor: form.vehicleColor.trim(),
        vehicleYear: form.vehicleYear,
        drivingLicenseNumber: form.drivingLicenseNumber.trim().toUpperCase(),

        vehicleChangeStatus: isTypeChanged ? "UPDATED" : "CONFIRMED",
        previousVehicleDetails,
        updatedVehicleDetails,
        vehicleVerificationStatus: "ACTIVE",

        updatedAt: serverTimestamp(),
      });

      setSuccess(t("vehicleUpdateSuccess"));
      setIsEditing(false);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t("vehicleUpdateFailed"));
    } finally {
      setSaving(false);
    }
  };

  const v = data?.vehicleDetails || data || {};

  const vehicleIcon =
    v.vehicleType === "AUTO"
      ? "🛺"
      : v.vehicleType === "CAR"
        ? "🚗"
        : v.vehicleType === "TRUCK"
          ? "🚚"
          : "🏍️";

  const approvedServices =
    data?.selectedServices || data?.allowedServices || [];

  const vehicleTypeLabel =
    VEHICLE_TYPES.find((item) => item.id === v.vehicleType)?.label ||
    v.vehicleType ||
    "BIKE";

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("vehicleDetailsTitle")}
      subtitle={
        isEditing
          ? t("vehicleEditRegistered")
          : t("vehicleRegisteredInformation")
      }
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <div className="mx-0 w-full min-w-0 max-w-none space-y-4 overflow-x-clip pb-12 pt-2 sm:space-y-5 sm:pt-4">
        {/* PAGE INTRODUCTION */}
        <section className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#234765] p-3 text-white shadow-[0_6px_20px_rgba(20,43,73,0.10)] sm:rounded-[22px] sm:p-5">
          <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-[#F47B20]/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 right-1/3 h-28 w-28 rounded-full bg-white/[0.05] blur-2xl" />

          <div className="relative flex items-center gap-2.5 sm:gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-xl shadow-inner sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
              {vehicleIcon}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-black tracking-[0.15em] text-[#FFB477] sm:text-[10px] sm:tracking-[0.16em]">
                {service === "packers"
                  ? t("vehiclePackersPartner")
                  : t("vehicleCaptain")}
              </p>

              <h2 className="mt-0.5 text-base font-black leading-tight tracking-tight text-white sm:mt-1 sm:text-xl">
                {isEditing
                  ? t("vehicleUpdateYourVehicle")
                  : t("vehicleYourVehicle")}
              </h2>

              <p className="mt-0.5 text-[10px] leading-4 text-white/70 sm:mt-1 sm:text-xs sm:leading-5">
                {isEditing
                  ? t("vehicleKeepInformationUpdated")
                  : t("vehicleDispatchEligibilityDescription")}
              </p>
            </div>
          </div>

          {!isEditing && data && (
            <div className="relative mt-2.5 sm:mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-2.5 py-1.5 text-[9px] font-bold text-emerald-100 sm:px-3 sm:text-[10px]">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {t("vehicleRegistered")}
              </span>
            </div>
          )}

          {isEditing && (
            <div className="relative mt-2.5 sm:mt-3">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F47B20]/30 bg-[#F47B20]/15 px-2.5 py-1.5 text-[9px] font-bold text-[#FFCB9F] sm:px-3 sm:text-[10px]">
                ✏️ {t("vehicleEditingMode")}
              </span>
            </div>
          )}
        </section>

        {/* ERROR */}
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-red-100">
              ⚠️
            </span>
            <span className="pt-1 leading-relaxed">{error}</span>
          </div>
        )}

        {/* SUCCESS */}
        {success && (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-100">
              ✓
            </span>
            <span className="pt-1 leading-relaxed">{success}</span>
          </div>
        )}

        {/* LOADING */}
        {!data && !error && (
          <div className="rounded-2xl border border-[#E9E2DC] bg-white py-14 text-center shadow-sm">
            <div className="mx-auto mb-3 h-9 w-9 animate-spin rounded-full border-4 border-[#FCE0CC] border-t-[#F47B20]" />
            <p className="text-sm font-semibold text-[#555555]">
              {t("vehicleLoading")}
            </p>
          </div>
        )}

        {/* VIEW MODE */}
        {data && !isEditing && (
          <div className="w-full space-y-4 sm:space-y-5">
            {/* VEHICLE INFORMATION */}
            <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
              <SectionHeading
                icon="🚘"
                title={t("vehicleInformation")}
                subtitle={t("vehicleCurrentlyRegisteredDetails")}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <InfoCard
                  label={t("vehicleTypeLabel")}
                  value={vehicleTypeLabel}
                  icon="🚗"
                />

                {service === "packers" && v.vehicleType === "TRUCK" && (
                  <InfoCard
                    label={t("vehicleTruckSubcategory")}
                    value={
                      TRUCK_SUBCATEGORIES.find(
                        (item) =>
                          item.id ===
                          (v.truckSubcategory || data.truckSubcategory)
                      )?.label || v.truckSubcategory || data.truckSubcategory
                    }
                    icon="📦"
                  />
                )}

                <InfoCard
                  label={t("vehicleRegistrationNumber")}
                  value={v.vehicleNumber || v.registrationNumber}
                  icon="🔢"
                  mono
                />

                <InfoCard
                  label={t("vehicleModelName")}
                  value={v.vehicleModel}
                  icon="🚙"
                />

                <InfoCard
                  label={t("vehicleManufacturingYear")}
                  value={v.vehicleYear}
                  icon="📅"
                />

                <InfoCard
                  label={t("vehicleColor")}
                  value={v.vehicleColor}
                  icon="🎨"
                />

                <InfoCard
                  label={t("vehicleDrivingLicenseNumber")}
                  value={v.drivingLicenseNumber || data.drivingLicenseNumber}
                  icon="🪪"
                  mono
                />
              </div>
            </section>

            {/* INSURANCE */}
            <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
              <SectionHeading
                icon="🛡️"
                title={t("vehicleInsurance")}
                subtitle={t("vehicleInsurancePolicyInformation")}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <InfoCard
                  label={t("vehiclePolicyNumber")}
                  value={data.insurancePolicyNumber}
                  icon="📄"
                  mono
                />

                <InfoCard
                  label={t("vehicleInsuranceProvider")}
                  value={data.insuranceProvider}
                  icon="🏢"
                />

                <InfoCard
                  label={t("vehicleExpiryDate")}
                  value={data.insuranceExpiryDate}
                  icon="📅"
                />
              </div>
            </section>

            {/* VEHICLE PHOTOGRAPHS */}
            <section className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-5">
              <SectionHeading
                icon="📸"
                title={t("vehiclePhotographs")}
                subtitle={t("vehicleRequiredViews")}
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {[
                  {
                    title: t("vehicleFrontView"),
                    icon: "🚘",
                    uploaded: data.vehicleFrontPhotoUrl,
                  },
                  {
                    title: t("vehicleRearPlate"),
                    icon: "🔢",
                    uploaded: data.vehicleRearPhotoUrl,
                  },
                  {
                    title: t("vehicleSideAngle"),
                    icon: "📐",
                    uploaded: data.vehicleSidePhotoUrl,
                  },
                ].map((photo) => (
                  <div
                    key={photo.title}
                    className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-4 text-center transition-all duration-200 hover:border-[#F6C29F] hover:shadow-sm"
                  >
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-2xl shadow-sm">
                      {photo.icon}
                    </div>

                    <p className="text-xs font-extrabold text-[#142B49]">
                      {photo.title}
                    </p>

                    <span
                      className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-extrabold ${
                        photo.uploaded
                          ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                          : "border border-amber-200 bg-amber-50 text-amber-700"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {photo.uploaded
                        ? t("vehicleUploaded")
                        : t("vehiclePending")}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* APPROVED SERVICE ASSIGNMENT */}
            <section className="rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] p-3 sm:p-5">
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0E5DC] bg-white text-xl shadow-sm">
                  🔒
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-extrabold text-[#142B49]">
                    {t("vehicleApprovedServiceAssignment")}
                  </h3>
                  <p className="mt-0.5 text-xs text-[#898078]">
                    {t("vehicleAuthorizedServiceInformation")}
                  </p>
                </div>

                <span className="rounded-full border border-[#EBD6C4] bg-white px-3 py-1 text-[10px] font-bold text-[#A45B22]">
                  {t("vehicleReadOnly")}
                </span>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
                    {t("vehiclePrimaryService")}
                  </p>

                  <p className="mt-2 text-sm font-extrabold text-[#142B49]">
                    {data.primaryService || "JUPACKERS"}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E9E2DC] bg-white p-4">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
                    {t("vehicleApprovedServices")}
                  </p>

                  <p className="mt-2 break-words text-sm font-extrabold text-[#142B49]">
                    {Array.isArray(approvedServices) && approvedServices.length
                      ? approvedServices.join(", ")
                      : t("vehicleNone")}
                  </p>
                </div>
              </div>

              <p className="mt-3 rounded-xl border border-[#E9E2DC] bg-white/80 p-3 text-xs leading-relaxed text-[#77716B]">
                {t("vehicleServiceChangeNotice")}
              </p>
            </section>

            {/* EDIT BUTTON */}
            <div className="flex justify-stretch sm:justify-end">
              <button
                type="button"
                onClick={handleStartEdit}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-7 py-3.5 text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(217,101,16,0.16)] transition hover:bg-[#D96510] active:scale-[0.99] focus:outline-none focus:ring-4 focus:ring-[#F47B20]/20 sm:w-auto"
              >
                <span>✏️</span>
                {t("vehicleEditDetails")}
              </button>
            </div>
          </div>
        )}

        {/* EDIT MODE */}
        {data && isEditing && (
          <form
            onSubmit={handleSave}
            className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.04)] sm:p-6"
          >
            <div>
              <SectionHeading
                icon="⚙️"
                title={t("vehicleEditDetails")}
                subtitle={t("vehicleUpdateRegisteredInformation")}
              />

              <label className={labelClass}>
                {t("vehicleTypeLabel")} *
              </label>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {VEHICLE_TYPES.map((vehicle) => (
                  <button
                    key={vehicle.id}
                    type="button"
                    onClick={() =>
                      setForm({ ...form, vehicleType: vehicle.id })
                    }
                    className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                      form.vehicleType === vehicle.id
                        ? "border-[#F47B20] bg-[#FFF3E8] text-[#C9560A] ring-1 ring-[#F47B20] shadow-sm"
                        : "border-[#E9E2DC] bg-white text-[#555555] hover:border-[#F6C29F] hover:bg-[#FFFAF6]"
                    }`}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F0E5DC] bg-[#FFFAF6] text-2xl">
                      {vehicle.icon}
                    </span>

                    <span className="flex-1 text-sm font-bold">
                      {vehicle.label}
                    </span>

                    {form.vehicleType === vehicle.id && (
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#F47B20] text-xs font-bold text-white">
                        ✓
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* TRUCK SUBCATEGORY */}
            {form.vehicleType === "TRUCK" && (
              <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4">
                <label className={labelClass}>
                  {t("vehicleTruckSubcategory")}
                </label>

                <div className="space-y-2">
                  {TRUCK_SUBCATEGORIES.map((sub) => (
                    <label
                      key={sub.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                        form.truckSubcategory === sub.id
                          ? "border-[#F47B20] bg-[#FFF3E8]"
                          : "border-[#E9E2DC] bg-white hover:border-[#F6C29F]"
                      }`}
                    >
                      <input
                        type="radio"
                        name="truckSubcategory"
                        checked={form.truckSubcategory === sub.id}
                        onChange={() =>
                          setForm({
                            ...form,
                            truckSubcategory: sub.id,
                          })
                        }
                        className="h-4 w-4 accent-[#F47B20]"
                      />

                      <span className="font-semibold text-[#333333]">
                        {sub.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* REGISTRATION NUMBER */}
            <div>
              <label className={labelClass}>
                {t("vehicleRegistrationNumber")} *
              </label>
              <input
                type="text"
                className={inputClass + " font-mono uppercase"}
                placeholder={t("vehicleRegistrationPlaceholder")}
                value={form.vehicleNumber}
                onChange={(e) =>
                  setForm({
                    ...form,
                    vehicleNumber: e.target.value
                      .toUpperCase()
                      .replace(/\s/g, ""),
                  })
                }
                required
              />
            </div>

            {/* VEHICLE MODEL */}
            <div>
              <label className={labelClass}>
                {t("vehicleModelName")} *
              </label>
              <input
                type="text"
                className={inputClass}
                placeholder={t("vehicleModelPlaceholder")}
                value={form.vehicleModel}
                onChange={(e) =>
                  setForm({ ...form, vehicleModel: e.target.value })
                }
                required
              />
            </div>

            {/* YEAR AND COLOR */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  {t("vehicleManufacturingYear")}
                </label>
                <select
                  className={inputClass}
                  value={form.vehicleYear}
                  onChange={(e) =>
                    setForm({ ...form, vehicleYear: e.target.value })
                  }
                >
                  <option value="">{t("vehicleSelectYear")}</option>
                  {Array.from({ length: 15 }, (_, i) => 2026 - i).map(
                    (year) => (
                      <option key={year} value={String(year)}>
                        {year}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <label className={labelClass}>
                  {t("vehicleColor")}
                </label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder={t("vehicleColorPlaceholder")}
                  value={form.vehicleColor}
                  onChange={(e) =>
                    setForm({ ...form, vehicleColor: e.target.value })
                  }
                />
              </div>
            </div>

            {/* DRIVING LICENSE */}
            <div>
              <label className={labelClass}>
                {t("vehicleDrivingLicenseNumber")}
              </label>
              <input
                type="text"
                className={inputClass + " font-mono uppercase"}
                placeholder={t("vehicleLicensePlaceholder")}
                value={form.drivingLicenseNumber}
                onChange={(e) =>
                  setForm({
                    ...form,
                    drivingLicenseNumber: e.target.value.toUpperCase(),
                  })
                }
              />
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col gap-3 border-t border-[#E9E2DC] pt-5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="rounded-xl border border-[#E5D8CE] bg-white px-8 py-3.5 text-sm font-bold text-[#555555] transition hover:bg-[#FFFAF6] disabled:opacity-50"
              >
                {t("cancel")}
              </button>

              <button
                type="submit"
                disabled={saving}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-8 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    {t("vehicleSaving")}
                  </>
                ) : (
                  t("vehicleSaveDetails")
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </CaptainShell>
  );
}