
// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged, type User } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import { auth } from "@/services/firebase/auth";
// import { db } from "@/lib/firebase";

// type CaptainProfile = {
//   uid?: string;
//   captainId?: string;
//   name?: string;
//   username?: string;
//   email?: string;
//   phone?: string;
//   dateOfBirth?: string;
//   gender?: string;
//   address?: string;
//   city?: string;
//   state?: string;
//   pincode?: string;
//   verificationStatus?: string;
// };

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value?: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition-colors hover:border-[#F47B20]/40">
//       <p className="text-xs font-semibold uppercase tracking-wide text-[#888078]">
//         {label}
//       </p>

//       <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#242424]">
//         {value?.trim() || "Not provided"}
//       </p>
//     </div>
//   );
// }

// export default function PersonalInformationPage() {
//   const router = useRouter();

//   const [user, setUser] = useState<User | null>(null);
//   const [captain, setCaptain] = useState<CaptainProfile | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let active = true;
//     let unsubscribeCaptain: (() => void) | undefined;

//     const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
//       unsubscribeCaptain?.();
//       unsubscribeCaptain = undefined;

//       if (!active) return;

//       setUser(currentUser);
//       setCaptain(null);
//       setError("");

//       if (!currentUser) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       setLoading(true);

//       const captainRef = doc(
//         db,
//         "captains",
//         currentUser.uid,
//       );

//       unsubscribeCaptain = onSnapshot(
//         captainRef,
//         (snapshot) => {
//           if (!active) return;

//           if (!snapshot.exists()) {
//             setCaptain(null);
//             setError(
//               "Your Captain profile was not found. Please contact support.",
//             );
//             setLoading(false);
//             return;
//           }

//           const record = snapshot.data() as CaptainProfile;

//           // Verify the record belongs to the signed-in user.
//           if (record.uid !== currentUser.uid) {
//             setCaptain(null);
//             setError(
//               "We could not verify your Captain profile. Please contact support.",
//             );
//             setLoading(false);
//             return;
//           }

//           setCaptain(record);
//           setError("");
//           setLoading(false);
//         },
//         (listenerError) => {
//           console.error(
//             "Personal information listener failed:",
//             listenerError,
//           );

//           if (!active) return;

//           setError(
//             "Unable to load your personal information. Check your connection or contact support.",
//           );
//           setLoading(false);
//         },
//       );
//     });

//     return () => {
//       active = false;
//       unsubscribeAuth();
//       unsubscribeCaptain?.();
//     };
//   }, [router]);

//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4">
//         <div className="text-center">
//           <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />

//           <p className="mt-4 text-sm font-medium text-[#77716B]">
//             Loading personal information...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!user) return null;

//   return (
//     <main className="min-h-screen bg-[#FFFAF6] px-4 py-6 pb-28">
//       <section className="mx-auto max-w-2xl">
//         {/* Back button */}
//         <button
//           type="button"
//           onClick={() => router.push("/profile")}
//           className="mb-5 inline-flex items-center gap-2 rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm font-semibold text-[#55504B] shadow-sm transition hover:border-[#F47B20] hover:text-[#D96510]"
//         >
//           <span>←</span>
//           Back to Profile
//         </button>

//         {/* Main profile card */}
//         <div className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
//           {/* Header */}
//           <div className="bg-gradient-to-br from-[#F47B20] to-[#D96510] px-5 py-6 text-white sm:px-6">
//             <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl">
//               <span>♙</span>
//             </div>

//             <h1 className="text-2xl font-bold">
//               Personal Information
//             </h1>

//             <p className="mt-2 text-sm leading-6 text-orange-50">
//               Your registered JUOne Captain account details.
//             </p>
//           </div>

//           <div className="p-5 sm:p-6">
//             {error ? (
//               <div
//                 role="alert"
//                 className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
//               >
//                 {error}
//               </div>
//             ) : captain ? (
//               <>
//                 {/* Captain ID */}
//                 <div className="rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
//                   <p className="text-xs font-semibold uppercase tracking-wide text-[#D96510]">
//                     Captain ID
//                   </p>

//                   <p className="mt-2 break-all text-base font-bold text-[#242424]">
//                     {captain.captainId || user.uid}
//                   </p>
//                 </div>

//                 {/* Personal details */}
//                 <div className="mt-6">
//                   <div className="mb-4">
//                     <h2 className="text-base font-bold text-[#242424]">
//                       Account Details
//                     </h2>

//                     <p className="mt-1 text-xs text-[#888078]">
//                       Your registered personal information
//                     </p>
//                   </div>

//                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//                     <Detail label="Full name" value={captain.name} />

//                     <Detail label="Username" value={captain.username} />

//                     <Detail
//                       label="Email address"
//                       value={captain.email || user.email || undefined}
//                     />

//                     <Detail label="Phone number" value={captain.phone} />

//                     <Detail
//                       label="Date of birth"
//                       value={captain.dateOfBirth}
//                     />

//                     <Detail label="Gender" value={captain.gender} />

//                     <Detail label="Address" value={captain.address} />

//                     <Detail label="City" value={captain.city} />

//                     <Detail label="State" value={captain.state} />

//                     <Detail label="PIN code" value={captain.pincode} />

//                     <Detail
//                       label="Verification status"
//                       value={captain.verificationStatus}
//                     />
//                   </div>
//                 </div>

//                 {/* Privacy note */}
//                 <div className="mt-6 rounded-2xl bg-[#FFFAF6] p-4">
//                   <p className="text-xs leading-6 text-[#77716B]">
//                     These details are read from your registered Captain
//                     record. To correct any information, contact support
//                     through the approved account-update process.
//                   </p>
//                 </div>
//               </>
//             ) : null}
//           </div>
//         </div>
//       </section>

//       {/* Bottom navigation */}
//       <nav
//         aria-label="Bottom navigation"
//         className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F0E5DC] bg-white/95 px-2 py-3 shadow-[0_-4px_15px_rgba(0,0,0,0.04)] backdrop-blur-md"
//       >
//         <div className="mx-auto flex max-w-lg justify-around">
//           <button
//             type="button"
//             onClick={() => router.push("/dashboard")}
//             className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
//           >
//             <span className="text-xl">⌂</span>
//             Home
//           </button>

//           <button
//             type="button"
//             onClick={() => router.push("/profile/wallet")}
//             className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
//           >
//             <span className="text-xl">₹</span>
//             Wallet
//           </button>

//           <button
//             type="button"
//             onClick={() => router.push("/dashboard/inbox")}
//             className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
//           >
//             <span className="text-xl">✉</span>
//             Inbox
//           </button>

//           <button
//             type="button"
//             onClick={() => router.push("/profile")}
//             className="flex flex-col items-center gap-1 font-bold text-[#F47B20]"
//           >
//             <span className="text-xl">♙</span>
//             Profile
//           </button>
//         </div>
//       </nav>
//     </main>
//   );
// }

























"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { auth } from "@/services/firebase/auth";
import { db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

type CaptainProfile = {
  uid?: string;
  captainId?: string;
  name?: string;
  username?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  verificationStatus?: string;
};

function Detail({
  label,
  value,
  notProvided,
}: {
  label: string;
  value?: string;
  notProvided: string;
}) {
  return (
    <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition-colors hover:border-[#F47B20]/40">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#888078]">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#242424]">
        {value?.trim() || notProvided}
      </p>
    </div>
  );
}

export default function PersonalInformationPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [user, setUser] = useState<User | null>(null);
  const [captain, setCaptain] = useState<CaptainProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let unsubscribeCaptain: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      unsubscribeCaptain?.();
      unsubscribeCaptain = undefined;

      if (!active) return;

      setUser(currentUser);
      setCaptain(null);
      setError("");

      if (!currentUser) {
        setLoading(false);
        router.replace("/");
        return;
      }

      setLoading(true);

      const captainRef = doc(db, "captains", currentUser.uid);

      unsubscribeCaptain = onSnapshot(
        captainRef,
        (snapshot) => {
          if (!active) return;

          if (!snapshot.exists()) {
            setCaptain(null);
            setError(t("personalInfoProfileNotFound"));
            setLoading(false);
            return;
          }

          const record = snapshot.data() as CaptainProfile;

          // Verify the record belongs to the signed-in user.
          if (record.uid !== currentUser.uid) {
            setCaptain(null);
            setError(t("personalInfoProfileNotVerified"));
            setLoading(false);
            return;
          }

          setCaptain(record);
          setError("");
          setLoading(false);
        },
        (listenerError) => {
          console.error(
            "Personal information listener failed:",
            listenerError,
          );

          if (!active) return;

          setError(t("personalInfoLoadError"));
          setLoading(false);
        },
      );
    });

    return () => {
      active = false;
      unsubscribeAuth();
      unsubscribeCaptain?.();
    };
  }, [router, t]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-4">
        <div className="text-center">
          <div className="mx-auto h-11 w-11 animate-spin rounded-full border-4 border-[#F0E5DC] border-t-[#F47B20]" />

          <p className="mt-4 text-sm font-medium text-[#77716B]">
            {t("personalInfoLoading")}
          </p>
        </div>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-4 py-6 pb-28">
      <section className="mx-auto max-w-2xl">
        {/* Back button */}
        <button
          type="button"
          onClick={() => router.push("/profile")}
          className="mb-5 inline-flex items-center gap-2 rounded-xl border border-[#F0E5DC] bg-white px-4 py-3 text-sm font-semibold text-[#55504B] shadow-sm transition hover:border-[#F47B20] hover:text-[#D96510]"
        >
          <span>←</span>
          {t("personalInfoBackToProfile")}
        </button>

        {/* Main profile card */}
        <div className="overflow-hidden rounded-3xl border border-[#F0E5DC] bg-white shadow-sm">
          {/* Header */}
          <div className="bg-gradient-to-br from-[#F47B20] to-[#D96510] px-5 py-6 text-white sm:px-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 text-2xl">
              <span>♙</span>
            </div>

            <h1 className="text-2xl font-bold">
              {t("personalInfoTitle")}
            </h1>

            <p className="mt-2 text-sm leading-6 text-orange-50">
              {t("personalInfoDescription")}
            </p>
          </div>

          <div className="p-5 sm:p-6">
            {error ? (
              <div
                role="alert"
                className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
              >
                {error}
              </div>
            ) : captain ? (
              <>
                {/* Captain ID */}
                <div className="rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#D96510]">
                    {t("personalInfoCaptainId")}
                  </p>

                  <p className="mt-2 break-all text-base font-bold text-[#242424]">
                    {captain.captainId || user.uid}
                  </p>
                </div>

                {/* Personal details */}
                <div className="mt-6">
                  <div className="mb-4">
                    <h2 className="text-base font-bold text-[#242424]">
                      {t("personalInfoAccountDetails")}
                    </h2>

                    <p className="mt-1 text-xs text-[#888078]">
                      {t("personalInfoRegisteredDetails")}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Detail
                      label={t("personalInfoFullName")}
                      value={captain.name}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoUsername")}
                      value={captain.username}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoEmail")}
                      value={captain.email || user.email || undefined}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoPhone")}
                      value={captain.phone}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoDateOfBirth")}
                      value={captain.dateOfBirth}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoGender")}
                      value={captain.gender}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoAddress")}
                      value={captain.address}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoCity")}
                      value={captain.city}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoState")}
                      value={captain.state}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoPincode")}
                      value={captain.pincode}
                      notProvided={t("personalInfoNotProvided")}
                    />

                    <Detail
                      label={t("personalInfoVerificationStatus")}
                      value={captain.verificationStatus}
                      notProvided={t("personalInfoNotProvided")}
                    />
                  </div>
                </div>

                {/* Privacy note */}
                <div className="mt-6 rounded-2xl bg-[#FFFAF6] p-4">
                  <p className="text-xs leading-6 text-[#77716B]">
                    {t("personalInfoPrivacyNote")}
                  </p>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </section>

      {/* Bottom navigation */}
      <nav
        aria-label={t("personalInfoBottomNavigation")}
        className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F0E5DC] bg-white/95 px-2 py-3 shadow-[0_-4px_15px_rgba(0,0,0,0.04)] backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-lg justify-around">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
          >
            <span className="text-xl">⌂</span>
            {t("navHome")}
          </button>

          <button
            type="button"
            onClick={() => router.push("/profile/wallet")}
            className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
          >
            <span className="text-xl">₹</span>
            {t("navWallet")}
          </button>

          <button
            type="button"
            onClick={() => router.push("/dashboard/inbox")}
            className="flex flex-col items-center gap-1 text-xs font-medium text-[#888078] transition hover:text-[#F47B20]"
          >
            <span className="text-xl">✉</span>
            {t("navInbox")}
          </button>

          <button
            type="button"
            onClick={() => router.push("/profile")}
            className="flex flex-col items-center gap-1 font-bold text-[#F47B20]"
          >
            <span className="text-xl">♙</span>
            {t("navProfile")}
          </button>
        </div>
      </nav>
    </main>
  );
}
