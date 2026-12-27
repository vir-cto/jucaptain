
// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import type { FormEvent } from "react";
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

// // export function PersonalInformationView({ service }: Props) {
// //   const router = useRouter();

// //   const [captainId, setCaptainId] = useState<string | null>(null);
// //   const [data, setData] = useState<Record<string, any> | null>(null);
// //   const [error, setError] = useState("");
// //   const [success, setSuccess] = useState("");
// //   const [saving, setSaving] = useState(false);
// //   const [isEditing, setIsEditing] = useState(false);

// //   const [editForm, setEditForm] = useState({
// //     fullName: "",
// //     email: "",
// //     gender: "",
// //     address: "",
// //   });

// //   // Subscribe to captain ID
// //   useEffect(() => subscribeCaptainId(setCaptainId), []);

// //   // Listen to captain profile
// //   useEffect(() => {
// //     if (!captainId) return;

// //     return onSnapshot(
// //       doc(db, "captains", captainId),
// //       (snap) => {
// //         if (!snap.exists()) {
// //           setError("Profile not found");
// //           setData(null);
// //           return;
// //         }

// //         const docData = snap.data();

// //         setData(docData);
// //         setError("");

// //         setEditForm({
// //           fullName: docData.fullName || docData.name || "",
// //           email: docData.email || "",
// //           gender: docData.gender || "",
// //           address: docData.address || "",
// //         });
// //       },
// //       (e) => setError(e.message)
// //     );
// //   }, [captainId]);

// //   // Start editing
// //   const handleStartEdit = () => {
// //     if (!data) return;

// //     setEditForm({
// //       fullName: data.fullName || data.name || "",
// //       email: data.email || "",
// //       gender: data.gender || "",
// //       address: data.address || "",
// //     });

// //     setError("");
// //     setSuccess("");
// //     setIsEditing(true);
// //   };

// //   // Cancel editing
// //   const handleCancelEdit = () => {
// //     setIsEditing(false);
// //     setError("");
// //   };

// //   // Save profile
// //   const handleSave = async (e: FormEvent<HTMLFormElement>) => {
// //     e.preventDefault();

// //     if (!captainId) return;

// //     if (!editForm.fullName.trim()) {
// //       setError("Full name cannot be empty");
// //       return;
// //     }

// //     setSaving(true);
// //     setError("");
// //     setSuccess("");

// //     try {
// //       await updateDoc(doc(db, "captains", captainId), {
// //         fullName: editForm.fullName.trim(),
// //         name: editForm.fullName.trim(),
// //         email: editForm.email.trim().toLowerCase(),
// //         gender: editForm.gender,
// //         address: editForm.address.trim(),
// //         updatedAt: serverTimestamp(),
// //       });

// //       setSuccess("Personal information updated successfully!");
// //       setIsEditing(false);
// //     } catch (err: any) {
// //       console.error(err);
// //       setError(err?.message || "Failed to update profile details");
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const name = data?.fullName || data?.name || "Captain";

// //   const inputClass =
// //     "min-h-12 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

// //   const infoCard = (
// //     icon: string,
// //     label: string,
// //     value: string,
// //     extra?: React.ReactNode
// //   ) => (
// //     <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
// //       <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
// //         {icon}
// //       </span>

// //       <div className="min-w-0 flex-1">
// //         <p className="text-xs font-semibold text-[#888078]">
// //           {label}
// //         </p>

// //         <p className="mt-1 break-words text-sm font-bold leading-6 text-[#142B49]">
// //           {value}
// //         </p>

// //         {extra}
// //       </div>
// //     </div>
// //   );

// //   return (
// //     <CaptainShell
// //       service={service}
// //       activeNav="profile"
// //       title="Personal Information"
// //       subtitle={isEditing ? "Edit profile details" : "Registered account details"}
// //       showDutyToggle={false}
// //       onBack={() => router.push(`/captain/${service}/profile`)}
// //     >
// //       <main className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip pb-32 pt-3 sm:space-y-6 sm:pt-5">

// //         {/* PAGE INTRODUCTION */}
// //         <section className="relative isolate w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-5 text-white shadow-[0_8px_24px_rgba(20,43,73,0.12)] sm:rounded-[26px] sm:p-7 lg:p-8">
// //           <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
// //           <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-40 w-40 rounded-full bg-white/[0.06] blur-3xl" />

// //           <p className="text-xs font-black tracking-[0.18em] text-[#FFB477]">
// //             ACCOUNT SETTINGS
// //           </p>

// //           <div className="relative mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
// //             <div>
// //               <h1 className="text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
// //                 Personal Information
// //               </h1>

// //               <p className="mt-2 max-w-2xl text-sm leading-6 text-[#D6DFEA] sm:text-base">
// //                 View and manage your registered personal details.
// //               </p>
// //             </div>

// //             <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl">
// //               👤
// //             </div>
// //           </div>

// //           <div className="relative mt-5 h-1 w-14 rounded-full bg-[#F47B20]" />
// //         </section>

// //         {/* ERROR MESSAGE */}
// //         {error && (
// //           <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700">
// //             <span className="shrink-0 text-lg">⚠️</span>
// //             <p className="min-w-0 break-words">{error}</p>
// //           </div>
// //         )}

// //         {/* SUCCESS MESSAGE */}
// //         {success && (
// //           <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800">
// //             <span className="shrink-0 text-lg">✓</span>
// //             <p>{success}</p>
// //           </div>
// //         )}

// //         {/* LOADING STATE */}
// //         {!data && !error && (
// //           <div className="rounded-2xl border border-[#E9E2DC] bg-white py-16 text-center shadow-sm">
// //             <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />

// //             <p className="mt-4 text-sm font-medium text-[#888078]">
// //               Loading profile information...
// //             </p>
// //           </div>
// //         )}

// //         {/* PROFILE VIEW MODE */}
// //         {data && !isEditing && (
// //           <>
// //             {/* CAPTAIN IDENTITY CARD */}
// //             <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px]">

// //               <div className="border-b border-[#EEE7E1] bg-[#FFFAF6] px-5 py-4 sm:px-7">
// //                 <div className="flex flex-wrap items-center justify-between gap-3">
// //                   <div className="flex min-w-0 items-center gap-4">
// //                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E9E2DC] bg-white text-2xl shadow-sm sm:h-14 sm:w-14">
// //                       👤
// //                     </div>

// //                     <div className="min-w-0">
// //                       <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510] sm:text-xs">
// //                         {service === "packers"
// //                           ? "JUONE PACKERS PARTNER"
// //                           : "JUONE CAPTAIN"}
// //                       </p>

// //                       <h2 className="mt-1 truncate text-lg font-black text-[#142B49] sm:text-xl">
// //                         {name}
// //                       </h2>

// //                       <p className="mt-1 break-all text-[11px] text-[#888078] sm:text-xs">
// //                         Captain ID: {data.captainId || captainId}
// //                       </p>
// //                     </div>
// //                   </div>

// //                   <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 sm:text-xs">
// //                     ● Captain Account
// //                   </span>
// //                 </div>
// //               </div>

// //               {/* PERSONAL DETAILS */}
// //               <div className="space-y-5 p-4 sm:p-6 lg:p-7">
// //                 <div>
// //                   <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
// //                     REGISTERED DETAILS
// //                   </p>

// //                   <h3 className="mt-1 text-lg font-extrabold text-[#142B49]">
// //                     Personal Details
// //                   </h3>
// //                 </div>

// //                 <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">

// //                   {infoCard(
// //                     "👤",
// //                     "Full Name",
// //                     data.fullName || data.name || "Not provided"
// //                   )}

// //                   {infoCard(
// //                     "✉️",
// //                     "Email Address",
// //                     data.email || "Not provided"
// //                   )}

// //                   {infoCard(
// //                     "📱",
// //                     "Mobile Phone",
// //                     data.phoneNumber || data.phone || data.mobile || "Not provided",
// //                     <span className="mt-2 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
// //                       ✓ Verified
// //                     </span>
// //                   )}

// //                   {infoCard(
// //                     "🪪",
// //                     "Captain ID",
// //                     data.captainId || captainId || "Not provided"
// //                   )}

// //                   {infoCard(
// //                     "⚧",
// //                     "Gender",
// //                     data.gender || "Not provided"
// //                   )}

// //                   <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
// //                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
// //                       🛡️
// //                     </span>

// //                     <div className="min-w-0 flex-1">
// //                       <p className="text-xs font-semibold text-[#888078]">
// //                         Account Verification
// //                       </p>

// //                       <span className="mt-2 inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
// //                         {data.verificationStatus || data.status || "ACTIVE"}
// //                       </span>
// //                     </div>
// //                   </div>

// //                   <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:col-span-2 sm:p-5">
// //                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
// //                       📍
// //                     </span>

// //                     <div className="min-w-0 flex-1">
// //                       <p className="text-xs font-semibold text-[#888078]">
// //                         Residential Address
// //                       </p>

// //                       <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-[#142B49]">
// //                         {data.address || "Not provided"}
// //                       </p>
// //                     </div>
// //                   </div>

// //                 </div>
// //               </div>
// //             </section>

// //             {/* EDIT BUTTON */}
// //             <button
// //               type="button"
// //               onClick={handleStartEdit}
// //               className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] py-4 font-bold text-white shadow-[0_4px_12px_rgba(244,123,32,0.18)] transition-all duration-200 hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47B20]/40 focus:ring-offset-2 active:scale-[0.99]"
// //             >
// //               <span>✏️</span>
// //               Edit Personal Information
// //             </button>
// //           </>
// //         )}

// //         {/* EDIT MODE */}
// //         {data && isEditing && (
// //           <form
// //             onSubmit={handleSave}
// //             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px] sm:p-7 lg:p-8"
// //           >
// //             <div className="border-b border-[#EEE7E1] pb-4">
// //               <p className="text-xs font-extrabold tracking-widest text-[#D96510]">
// //                 PROFILE SETTINGS
// //               </p>

// //               <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
// //                 Edit Your Details
// //               </h3>

// //               <p className="mt-1 text-sm text-[#888078]">
// //                 Update your personal information below.
// //               </p>
// //             </div>

// //             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

// //               {/* FULL NAME */}
// //               <div className="min-w-0">
// //                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
// //                   Full Name <span className="text-red-500">*</span>
// //                 </label>

// //                 <input
// //                   type="text"
// //                   className={inputClass}
// //                   value={editForm.fullName}
// //                   onChange={(e) =>
// //                     setEditForm({
// //                       ...editForm,
// //                       fullName: e.target.value,
// //                     })
// //                   }
// //                   required
// //                 />
// //               </div>

// //               {/* EMAIL */}
// //               <div className="min-w-0">
// //                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
// //                   Email Address
// //                 </label>

// //                 <input
// //                   type="email"
// //                   className={inputClass}
// //                   value={editForm.email}
// //                   onChange={(e) =>
// //                     setEditForm({
// //                       ...editForm,
// //                       email: e.target.value,
// //                     })
// //                   }
// //                 />
// //               </div>

// //               {/* PHONE */}
// //               <div className="min-w-0">
// //                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
// //                   Mobile Phone
// //                 </label>

// //                 <input
// //                   type="text"
// //                   disabled
// //                   className="min-h-12 w-full cursor-not-allowed rounded-xl border border-[#E9E2DC] bg-[#F3F1EE] p-3.5 text-sm font-mono text-[#888078]"
// //                   value={data.phoneNumber || data.phone || data.mobile || ""}
// //                 />

// //                 <p className="mt-2 text-xs leading-relaxed text-[#888078]">
// //                   Mobile number changes require OTP verification via Support.
// //                 </p>
// //               </div>

// //               {/* GENDER */}
// //               <div className="min-w-0">
// //                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
// //                   Gender
// //                 </label>

// //                 <div className="grid grid-cols-3 gap-2">
// //                   {(["MALE", "FEMALE", "OTHER"] as const).map((g) => (
// //                     <button
// //                       key={g}
// //                       type="button"
// //                       onClick={() =>
// //                         setEditForm({ ...editForm, gender: g })
// //                       }
// //                       className={`min-h-11 rounded-xl border py-3 text-sm font-bold transition-all duration-200 ${
// //                         editForm.gender === g
// //                           ? "border-[#F47B20] bg-[#FFF0E4] text-[#D96510] ring-1 ring-[#F47B20]"
// //                           : "border-[#E9E2DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFFAF6]"
// //                       }`}
// //                     >
// //                       {g === "MALE"
// //                         ? "Male"
// //                         : g === "FEMALE"
// //                           ? "Female"
// //                           : "Other"}
// //                     </button>
// //                   ))}
// //                 </div>
// //               </div>

// //               {/* ADDRESS */}
// //               <div className="min-w-0 sm:col-span-2">
// //                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
// //                   Residential Address
// //                 </label>

// //                 <textarea
// //                   rows={3}
// //                   className="w-full resize-y rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm leading-relaxed text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15"
// //                   value={editForm.address}
// //                   onChange={(e) =>
// //                     setEditForm({
// //                       ...editForm,
// //                       address: e.target.value,
// //                     })
// //                   }
// //                   placeholder="House / Flat No, Street, Landmark"
// //                 />
// //               </div>

// //             </div>

// //             {/* FORM ACTIONS */}
// //             <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row">
// //               <button
// //                 type="button"
// //                 onClick={handleCancelEdit}
// //                 disabled={saving}
// //                 className="min-h-12 flex-1 rounded-xl border border-[#E9E2DC] bg-white py-3.5 font-bold text-[#475569] transition hover:bg-[#FFFAF6] disabled:cursor-not-allowed disabled:opacity-50"
// //               >
// //                 Cancel
// //               </button>

// //               <button
// //                 type="submit"
// //                 disabled={saving}
// //                 className="min-h-12 flex-1 rounded-xl bg-[#F47B20] py-3.5 font-bold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
// //               >
// //                 {saving ? "Saving Changes..." : "Save Changes"}
// //               </button>
// //             </div>
// //           </form>
// //         )}

// //       </main>
// //     </CaptainShell>
// //   );
// // }








// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import type { FormEvent } from "react";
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

// export function PersonalInformationView({ service }: Props) {
//   const router = useRouter();

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [data, setData] = useState<Record<string, any> | null>(null);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [saving, setSaving] = useState(false);
//   const [isEditing, setIsEditing] = useState(false);

//   const [editForm, setEditForm] = useState({
//     fullName: "",
//     email: "",
//     gender: "",
//     address: "",
//   });

//   // Subscribe to captain ID
//   useEffect(() => subscribeCaptainId(setCaptainId), []);

//   // Listen to captain profile
//   useEffect(() => {
//     if (!captainId) return;

//     return onSnapshot(
//       doc(db, "captains", captainId),
//       (snap) => {
//         if (!snap.exists()) {
//           setError("Profile not found");
//           setData(null);
//           return;
//         }

//         const docData = snap.data();

//         setData(docData);
//         setError("");

//         setEditForm({
//           fullName: docData.fullName || docData.name || "",
//           email: docData.email || "",
//           gender: docData.gender || "",
//           address: docData.address || "",
//         });
//       },
//       (e) => setError(e.message)
//     );
//   }, [captainId]);

//   // Start editing
//   const handleStartEdit = () => {
//     if (!data) return;

//     setEditForm({
//       fullName: data.fullName || data.name || "",
//       email: data.email || "",
//       gender: data.gender || "",
//       address: data.address || "",
//     });

//     setError("");
//     setSuccess("");
//     setIsEditing(true);
//   };

//   // Cancel editing
//   const handleCancelEdit = () => {
//     setIsEditing(false);
//     setError("");
//   };

//   // Save profile
//   const handleSave = async (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();

//     if (!captainId) return;

//     if (!editForm.fullName.trim()) {
//       setError("Full name cannot be empty");
//       return;
//     }

//     setSaving(true);
//     setError("");
//     setSuccess("");

//     try {
//       await updateDoc(doc(db, "captains", captainId), {
//         fullName: editForm.fullName.trim(),
//         name: editForm.fullName.trim(),
//         email: editForm.email.trim().toLowerCase(),
//         gender: editForm.gender,
//         address: editForm.address.trim(),
//         updatedAt: serverTimestamp(),
//       });

//       setSuccess("Personal information updated successfully!");
//       setIsEditing(false);
//     } catch (err: any) {
//       console.error(err);
//       setError(err?.message || "Failed to update profile details");
//     } finally {
//       setSaving(false);
//     }
//   };

//   const name = data?.fullName || data?.name || "Captain";

//   const inputClass =
//     "min-h-12 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

//   const infoCard = (
//     icon: string,
//     label: string,
//     value: string,
//     extra?: React.ReactNode
//   ) => (
//     <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
//       <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//         {icon}
//       </span>

//       <div className="min-w-0 flex-1">
//         <p className="text-xs font-semibold text-[#888078]">
//           {label}
//         </p>

//         <p className="mt-1 break-words text-sm font-bold leading-6 text-[#142B49]">
//           {value}
//         </p>

//         {extra}
//       </div>
//     </div>
//   );

//   return (
//     <CaptainShell
//       service={service}
//       activeNav="profile"
//       title="Personal Info"
//       subtitle={isEditing ? "Edit profile details" : "Registered account details"}
//       showDutyToggle={false}
//       onBack={() => router.push(`/captain/${service}/profile`)}
//     >
//       <main className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip pb-32 pt-3 sm:space-y-6 sm:pt-5">

//         {/* PAGE INTRODUCTION */}
//         <section className="relative isolate w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-3 text-white shadow-[0_8px_24px_rgba(20,43,73,0.12)] sm:rounded-[26px] sm:p-5 lg:p-5">
//           <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
//           <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-40 w-40 rounded-full bg-white/[0.06] blur-3xl" />

//           <p className="text-[10px] font-black tracking-[0.16em] text-[#FFB477] sm:text-xs sm:tracking-[0.18em]">
//             ACCOUNT SETTINGS
//           </p>

//           <div className="relative mt-2 flex items-start justify-between gap-3 sm:mt-3 sm:items-center sm:gap-6">
//             <div className="min-w-0 flex-1">
//               <h1 className="text-lg font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
//                 Personal Information
//               </h1>

//               <p className="mt-1 max-w-2xl text-xs leading-5 text-[#D6DFEA] sm:mt-2 sm:text-sm sm:leading-6">
//                 View and manage your registered personal details.
//               </p>
//             </div>

//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
//               👤
//             </div>
//           </div>

//           <div className="relative mt-3 h-1 w-12 rounded-full bg-[#F47B20] sm:mt-5 sm:w-14" />
//         </section>

//         {/* ERROR MESSAGE */}
//         {error && (
//           <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700">
//             <span className="shrink-0 text-lg">⚠️</span>
//             <p className="min-w-0 break-words">{error}</p>
//           </div>
//         )}

//         {/* SUCCESS MESSAGE */}
//         {success && (
//           <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800">
//             <span className="shrink-0 text-lg">✓</span>
//             <p>{success}</p>
//           </div>
//         )}

//         {/* LOADING STATE */}
//         {!data && !error && (
//           <div className="rounded-2xl border border-[#E9E2DC] bg-white py-16 text-center shadow-sm">
//             <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />

//             <p className="mt-4 text-sm font-medium text-[#888078]">
//               Loading profile information...
//             </p>
//           </div>
//         )}

//         {/* PROFILE VIEW MODE */}
//         {data && !isEditing && (
//           <>
//             {/* CAPTAIN IDENTITY CARD */}
//             <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px]">

//               <div className="border-b border-[#EEE7E1] bg-[#FFFAF6] px-5 py-4 sm:px-7">
//                 <div className="flex flex-wrap items-center justify-between gap-3">
//                   <div className="flex min-w-0 items-center gap-4">
//                     <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E9E2DC] bg-white text-2xl shadow-sm sm:h-14 sm:w-14">
//                       👤
//                     </div>

//                     <div className="min-w-0">
//                       <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510] sm:text-xs">
//                         {service === "packers"
//                           ? "JUONE PACKERS PARTNER"
//                           : "JUONE CAPTAIN"}
//                       </p>

//                       <h2 className="mt-1 truncate text-lg font-black text-[#142B49] sm:text-xl">
//                         {name}
//                       </h2>

//                       <p className="mt-1 break-all text-[11px] text-[#888078] sm:text-xs">
//                         Captain ID: {data.captainId || captainId}
//                       </p>
//                     </div>
//                   </div>

//                   <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 sm:text-xs">
//                     ● Captain Account
//                   </span>
//                 </div>
//               </div>

//               {/* PERSONAL DETAILS */}
//               <div className="space-y-5 p-4 sm:p-6 lg:p-7">
//                 <div>
//                   <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
//                     REGISTERED DETAILS
//                   </p>

//                   <h3 className="mt-1 text-lg font-extrabold text-[#142B49]">
//                     Personal Details
//                   </h3>
//                 </div>

//                 <div className="grid w-full grid-cols-1 gap-3">

//                   {infoCard(
//                     "👤",
//                     "Full Name",
//                     data.fullName || data.name || "Not provided"
//                   )}

//                   {infoCard(
//                     "✉️",
//                     "Email Address",
//                     data.email || "Not provided"
//                   )}

//                   {infoCard(
//                     "📱",
//                     "Mobile Phone",
//                     data.phoneNumber || data.phone || data.mobile || "Not provided",
//                     <span className="mt-2 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
//                       ✓ Verified
//                     </span>
//                   )}

//                   {infoCard(
//                     "🪪",
//                     "Captain ID",
//                     data.captainId || captainId || "Not provided"
//                   )}

//                   {infoCard(
//                     "⚧",
//                     "Gender",
//                     data.gender || "Not provided"
//                   )}

//                   <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
//                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//                       🛡️
//                     </span>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-semibold text-[#888078]">
//                         Account Verification
//                       </p>

//                       <span className="mt-2 inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
//                         {data.verificationStatus || data.status || "ACTIVE"}
//                       </span>
//                     </div>
//                   </div>

//                   <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:col-span-2 sm:p-5">
//                     <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
//                       📍
//                     </span>

//                     <div className="min-w-0 flex-1">
//                       <p className="text-xs font-semibold text-[#888078]">
//                         Residential Address
//                       </p>

//                       <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-[#142B49]">
//                         {data.address || "Not provided"}
//                       </p>
//                     </div>
//                   </div>

//                 </div>
//               </div>
//             </section>

//             {/* EDIT BUTTON */}
//             <button
//               type="button"
//               onClick={handleStartEdit}
//               className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] py-4 font-bold text-white shadow-[0_4px_12px_rgba(244,123,32,0.18)] transition-all duration-200 hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47B20]/40 focus:ring-offset-2 active:scale-[0.99]"
//             >
//               <span>✏️</span>
//               Edit Personal Information
//             </button>
//           </>
//         )}

//         {/* EDIT MODE */}
//         {data && isEditing && (
//           <form
//             onSubmit={handleSave}
//             className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px] sm:p-7 lg:p-8"
//           >
//             <div className="border-b border-[#EEE7E1] pb-4">
//               <p className="text-xs font-extrabold tracking-widest text-[#D96510]">
//                 PROFILE SETTINGS
//               </p>

//               <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
//                 Edit Your Details
//               </h3>

//               <p className="mt-1 text-sm text-[#888078]">
//                 Update your personal information below.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

//               {/* FULL NAME */}
//               <div className="min-w-0">
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Full Name <span className="text-red-500">*</span>
//                 </label>

//                 <input
//                   type="text"
//                   className={inputClass}
//                   value={editForm.fullName}
//                   onChange={(e) =>
//                     setEditForm({
//                       ...editForm,
//                       fullName: e.target.value,
//                     })
//                   }
//                   required
//                 />
//               </div>

//               {/* EMAIL */}
//               <div className="min-w-0">
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Email Address
//                 </label>

//                 <input
//                   type="email"
//                   className={inputClass}
//                   value={editForm.email}
//                   onChange={(e) =>
//                     setEditForm({
//                       ...editForm,
//                       email: e.target.value,
//                     })
//                   }
//                 />
//               </div>

//               {/* PHONE */}
//               <div className="min-w-0">
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Mobile Phone
//                 </label>

//                 <input
//                   type="text"
//                   disabled
//                   className="min-h-12 w-full cursor-not-allowed rounded-xl border border-[#E9E2DC] bg-[#F3F1EE] p-3.5 text-sm font-mono text-[#888078]"
//                   value={data.phoneNumber || data.phone || data.mobile || ""}
//                 />

//                 <p className="mt-2 text-xs leading-relaxed text-[#888078]">
//                   Mobile number changes require OTP verification via Support.
//                 </p>
//               </div>

//               {/* GENDER */}
//               <div className="min-w-0">
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Gender
//                 </label>

//                 <div className="grid grid-cols-3 gap-2">
//                   {(["MALE", "FEMALE", "OTHER"] as const).map((g) => (
//                     <button
//                       key={g}
//                       type="button"
//                       onClick={() =>
//                         setEditForm({ ...editForm, gender: g })
//                       }
//                       className={`min-h-11 rounded-xl border py-3 text-sm font-bold transition-all duration-200 ${
//                         editForm.gender === g
//                           ? "border-[#F47B20] bg-[#FFF0E4] text-[#D96510] ring-1 ring-[#F47B20]"
//                           : "border-[#E9E2DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFFAF6]"
//                       }`}
//                     >
//                       {g === "MALE"
//                         ? "Male"
//                         : g === "FEMALE"
//                           ? "Female"
//                           : "Other"}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               {/* ADDRESS */}
//               <div className="min-w-0 sm:col-span-2">
//                 <label className="mb-2 block text-sm font-bold text-[#142B49]">
//                   Residential Address
//                 </label>

//                 <textarea
//                   rows={3}
//                   className="w-full resize-y rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm leading-relaxed text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15"
//                   value={editForm.address}
//                   onChange={(e) =>
//                     setEditForm({
//                       ...editForm,
//                       address: e.target.value,
//                     })
//                   }
//                   placeholder="House / Flat No, Street, Landmark"
//                 />
//               </div>

//             </div>

//             {/* FORM ACTIONS */}
//             <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row">
//               <button
//                 type="button"
//                 onClick={handleCancelEdit}
//                 disabled={saving}
//                 className="min-h-12 flex-1 rounded-xl border border-[#E9E2DC] bg-white py-3.5 font-bold text-[#475569] transition hover:bg-[#FFFAF6] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 Cancel
//               </button>

//               <button
//                 type="submit"
//                 disabled={saving}
//                 className="min-h-12 flex-1 rounded-xl bg-[#F47B20] py-3.5 font-bold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
//               >
//                 {saving ? "Saving Changes..." : "Save Changes"}
//               </button>
//             </div>
//           </form>
//         )}

//       </main>
//     </CaptainShell>
//   );
// }



























"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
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

export function PersonalInformationView({ service }: Props) {
  const router = useRouter();
  const { t } = useLanguage();

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [data, setData] = useState<Record<string, any> | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [saving, setSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [editForm, setEditForm] = useState({
    fullName: "",
    email: "",
    gender: "",
    address: "",
  });

  // Subscribe to captain ID
  useEffect(() => subscribeCaptainId(setCaptainId), []);

  // Listen to captain profile
  useEffect(() => {
    if (!captainId) return;

    return onSnapshot(
      doc(db, "captains", captainId),
      (snap) => {
        if (!snap.exists()) {
          setError(t("personalProfileNotFound"));
          setData(null);
          return;
        }

        const docData = snap.data();

        setData(docData);
        setError("");

        setEditForm({
          fullName: docData.fullName || docData.name || "",
          email: docData.email || "",
          gender: docData.gender || "",
          address: docData.address || "",
        });
      },
      (e) => setError(e.message)
    );
  }, [captainId, t]);

  // Start editing
  const handleStartEdit = () => {
    if (!data) return;

    setEditForm({
      fullName: data.fullName || data.name || "",
      email: data.email || "",
      gender: data.gender || "",
      address: data.address || "",
    });

    setError("");
    setSuccess("");
    setIsEditing(true);
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setIsEditing(false);
    setError("");
  };

  // Save profile
  const handleSave = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!captainId) return;

    if (!editForm.fullName.trim()) {
      setError(t("personalFullNameRequired"));
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      await updateDoc(doc(db, "captains", captainId), {
        fullName: editForm.fullName.trim(),
        name: editForm.fullName.trim(),
        email: editForm.email.trim().toLowerCase(),
        gender: editForm.gender,
        address: editForm.address.trim(),
        updatedAt: serverTimestamp(),
      });

      setSuccess(t("personalUpdateSuccess"));
      setIsEditing(false);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || t("personalUpdateFailed"));
    } finally {
      setSaving(false);
    }
  };

  const name = data?.fullName || data?.name || t("personalCaptain");

  const inputClass =
    "min-h-12 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15";

  const infoCard = (
    icon: string,
    label: string,
    value: string,
    extra?: React.ReactNode
  ) => (
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
        {icon}
      </span>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-[#888078]">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-bold leading-6 text-[#142B49]">
          {value}
        </p>

        {extra}
      </div>
    </div>
  );

  return (
    <CaptainShell
      service={service}
      activeNav="profile"
      title={t("personalInfoTitle")}
      subtitle={
        isEditing
          ? t("personalEditProfileDetails")
          : t("personalRegisteredAccountDetails")
      }
      showDutyToggle={false}
      onBack={() => router.push(`/captain/${service}/profile`)}
    >
      <main className="mx-0 w-full min-w-0 max-w-none space-y-5 overflow-x-clip pb-32 pt-3 sm:space-y-6 sm:pt-5">

        {/* PAGE INTRODUCTION */}
        <section className="relative isolate w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-gradient-to-br from-[#142B49] via-[#193653] to-[#24496D] p-3 text-white shadow-[0_8px_24px_rgba(20,43,73,0.12)] sm:rounded-[26px] sm:p-5 lg:p-5">
          <div className="pointer-events-none absolute -right-12 -top-12 -z-10 h-48 w-48 rounded-full bg-[#F47B20]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-40 w-40 rounded-full bg-white/[0.06] blur-3xl" />

          <p className="text-[10px] font-black tracking-[0.16em] text-[#FFB477] sm:text-xs sm:tracking-[0.18em]">
            {t("personalAccountSettings")}
          </p>

          <div className="relative mt-2 flex items-start justify-between gap-3 sm:mt-3 sm:items-center sm:gap-6">
            <div className="min-w-0 flex-1">
              <h1 className="text-lg font-black tracking-tight text-white sm:text-2xl lg:text-3xl">
                {t("personalInformation")}
              </h1>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-[#D6DFEA] sm:mt-2 sm:text-sm sm:leading-6">
                {t("personalViewManageDetails")}
              </p>
            </div>

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-2xl sm:h-12 sm:w-12 sm:rounded-2xl sm:text-2xl">
              👤
            </div>
          </div>

          <div className="relative mt-3 h-1 w-12 rounded-full bg-[#F47B20] sm:mt-5 sm:w-14" />
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-relaxed text-red-700">
            <span className="shrink-0 text-lg">⚠️</span>
            <p className="min-w-0 break-words">{error}</p>
          </div>
        )}

        {/* SUCCESS MESSAGE */}
        {success && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold leading-relaxed text-emerald-800">
            <span className="shrink-0 text-lg">✓</span>
            <p>{success}</p>
          </div>
        )}

        {/* LOADING STATE */}
        {!data && !error && (
          <div className="rounded-2xl border border-[#E9E2DC] bg-white py-16 text-center shadow-sm">
            <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#FCE1CC] border-t-[#F47B20]" />

            <p className="mt-4 text-sm font-medium text-[#888078]">
              {t("personalLoadingProfile")}
            </p>
          </div>
        )}

        {/* PROFILE VIEW MODE */}
        {data && !isEditing && (
          <>
            {/* CAPTAIN IDENTITY CARD */}
            <section className="w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px]">

              <div className="border-b border-[#EEE7E1] bg-[#FFFAF6] px-5 py-4 sm:px-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E9E2DC] bg-white text-2xl shadow-sm sm:h-14 sm:w-14">
                      👤
                    </div>

                    <div className="min-w-0">
                      <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510] sm:text-xs">
                        {service === "packers"
                          ? "JUONE PACKERS PARTNER"
                          : "JUONE CAPTAIN"}
                      </p>

                      <h2 className="mt-1 truncate text-lg font-black text-[#142B49] sm:text-xl">
                        {name}
                      </h2>

                      <p className="mt-1 break-all text-[11px] text-[#888078] sm:text-xs">
                        {t("personalCaptainId")}: {data.captainId || captainId}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-bold text-emerald-700 sm:text-xs">
                    ● {t("personalCaptainAccount")}
                  </span>
                </div>
              </div>

              {/* PERSONAL DETAILS */}
              <div className="space-y-5 p-4 sm:p-6 lg:p-7">
                <div>
                  <p className="text-[10px] font-black tracking-[0.18em] text-[#D96510]">
                    {t("personalRegisteredDetails")}
                  </p>

                  <h3 className="mt-1 text-lg font-extrabold text-[#142B49]">
                    {t("personalDetails")}
                  </h3>
                </div>

                <div className="grid w-full grid-cols-1 gap-3">

                  {infoCard(
                    "👤",
                    t("personalFullName"),
                    data.fullName || data.name || t("personalNotProvided")
                  )}

                  {infoCard(
                    "✉️",
                    t("personalEmailAddress"),
                    data.email || t("personalNotProvided")
                  )}

                  {infoCard(
                    "📱",
                    t("personalMobilePhone"),
                    data.phoneNumber || data.phone || data.mobile || t("personalNotProvided"),
                    <span className="mt-2 inline-block rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-emerald-700">
                      ✓ {t("personalVerified")}
                    </span>
                  )}

                  {infoCard(
                    "🪪",
                    t("personalCaptainId"),
                    data.captainId || captainId || t("personalNotProvided")
                  )}

                  {infoCard(
                    "⚧",
                    t("personalGender"),
                    data.gender
                      ? data.gender === "MALE"
                        ? t("personalMale")
                        : data.gender === "FEMALE"
                          ? t("personalFemale")
                          : data.gender === "OTHER"
                            ? t("personalOther")
                            : data.gender
                      : t("personalNotProvided")
                  )}

                  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                      🛡️
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#888078]">
                        {t("personalAccountVerification")}
                      </p>

                      <span className="mt-2 inline-block rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                        {data.verificationStatus || data.status || "ACTIVE"}
                      </span>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-start gap-3 rounded-xl border border-[#E9E2DC] bg-white p-4 transition-all duration-200 hover:border-[#F5C49F] hover:shadow-[0_4px_14px_rgba(20,43,73,0.05)] sm:col-span-2 sm:p-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E4] text-xl">
                      📍
                    </span>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#888078]">
                        {t("personalResidentialAddress")}
                      </p>

                      <p className="mt-1 break-words text-sm font-semibold leading-relaxed text-[#142B49]">
                        {data.address || t("personalNotProvided")}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* EDIT BUTTON */}
            <button
              type="button"
              onClick={handleStartEdit}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F47B20] py-4 font-bold text-white shadow-[0_4px_12px_rgba(244,123,32,0.18)] transition-all duration-200 hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47B20]/40 focus:ring-offset-2 active:scale-[0.99]"
            >
              <span>✏️</span>
              {t("personalEditInformation")}
            </button>
          </>
        )}

        {/* EDIT MODE */}
        {data && isEditing && (
          <form
            onSubmit={handleSave}
            className="w-full space-y-5 rounded-2xl border border-[#E9E2DC] bg-white p-4 shadow-[0_4px_18px_rgba(20,43,73,0.05)] sm:rounded-[26px] sm:p-7 lg:p-8"
          >
            <div className="border-b border-[#EEE7E1] pb-4">
              <p className="text-xs font-extrabold tracking-widest text-[#D96510]">
                {t("personalProfileSettings")}
              </p>

              <h3 className="mt-2 text-xl font-extrabold tracking-tight text-[#142B49] sm:text-2xl">
                {t("personalEditYourDetails")}
              </h3>

              <p className="mt-1 text-sm text-[#888078]">
                {t("personalUpdateInformationBelow")}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* FULL NAME */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("personalFullName")} <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  className={inputClass}
                  value={editForm.fullName}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      fullName: e.target.value,
                    })
                  }
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("personalEmailAddress")}
                </label>

                <input
                  type="email"
                  className={inputClass}
                  value={editForm.email}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              {/* PHONE */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("personalMobilePhone")}
                </label>

                <input
                  type="text"
                  disabled
                  className="min-h-12 w-full cursor-not-allowed rounded-xl border border-[#E9E2DC] bg-[#F3F1EE] p-3.5 text-sm font-mono text-[#888078]"
                  value={data.phoneNumber || data.phone || data.mobile || ""}
                />

                <p className="mt-2 text-xs leading-relaxed text-[#888078]">
                  {t("personalPhoneChangeOtp")}
                </p>
              </div>

              {/* GENDER */}
              <div className="min-w-0">
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("personalGender")}
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {(["MALE", "FEMALE", "OTHER"] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() =>
                        setEditForm({ ...editForm, gender: g })
                      }
                      className={`min-h-11 rounded-xl border py-3 text-sm font-bold transition-all duration-200 ${
                        editForm.gender === g
                          ? "border-[#F47B20] bg-[#FFF0E4] text-[#D96510] ring-1 ring-[#F47B20]"
                          : "border-[#E9E2DC] bg-white text-[#77716B] hover:border-[#F47B20] hover:bg-[#FFFAF6]"
                      }`}
                    >
                      {g === "MALE"
                        ? t("personalMale")
                        : g === "FEMALE"
                          ? t("personalFemale")
                          : t("personalOther")}
                    </button>
                  ))}
                </div>
              </div>

              {/* ADDRESS */}
              <div className="min-w-0 sm:col-span-2">
                <label className="mb-2 block text-sm font-bold text-[#142B49]">
                  {t("personalResidentialAddress")}
                </label>

                <textarea
                  rows={3}
                  className="w-full resize-y rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] p-3.5 text-sm leading-relaxed text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15"
                  value={editForm.address}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      address: e.target.value,
                    })
                  }
                  placeholder={t("personalAddressPlaceholder")}
                />
              </div>

            </div>

            {/* FORM ACTIONS */}
            <div className="flex flex-col gap-3 border-t border-[#EEE7E1] pt-5 sm:flex-row">
              <button
                type="button"
                onClick={handleCancelEdit}
                disabled={saving}
                className="min-h-12 flex-1 rounded-xl border border-[#E9E2DC] bg-white py-3.5 font-bold text-[#475569] transition hover:bg-[#FFFAF6] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {t("cancel")}
              </button>

              <button
                type="submit"
                disabled={saving}
                className="min-h-12 flex-1 rounded-xl bg-[#F47B20] py-3.5 font-bold text-white shadow-sm transition hover:bg-[#D96510] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? t("personalSavingChanges")
                  : t("personalSaveChanges")}
              </button>
            </div>
          </form>
        )}

      </main>
    </CaptainShell>
  );
}
