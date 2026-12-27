
// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";
// import { useRouter } from "next/navigation";
// import { auth } from "@/services/firebase/auth";
// import { db } from "@/lib/firebase";
// import ProfileSubpage from "@/components/profile/ProfileSubpage";

// type VehicleDetails = {
//   uid?: string;
//   vehicleType?: string;
//   vehicleNumber?: string;
//   vehicleModel?: string;
//   vehicleYear?: string | number;
//   vehicleColor?: string;
//   vehicleCapacity?: string;
//   verificationStatus?: string;
// };

// function Detail({
//   label,
//   value,
// }: {
//   label: string;
//   value?: string | number;
// }) {
//   return (
//     <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition-colors hover:border-[#F47B20]/40">
//       <p className="text-xs font-semibold uppercase tracking-wide text-[#888078]">
//         {label}
//       </p>

//       <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#242424]">
//         {value !== undefined && value !== null && String(value).trim()
//           ? String(value)
//           : "Not provided"}
//       </p>
//     </div>
//   );
// }

// export default function VehiclePage() {
//   const router = useRouter();

//   const [vehicle, setVehicle] = useState<VehicleDetails | null>(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     let unsubscribeVehicle: (() => void) | undefined;
//     let active = true;

//     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
//       unsubscribeVehicle?.();
//       unsubscribeVehicle = undefined;

//       if (!active) return;

//       if (!user) {
//         setLoading(false);
//         router.replace("/");
//         return;
//       }

//       setLoading(true);
//       setError("");

//       unsubscribeVehicle = onSnapshot(
//         doc(db, "captains", user.uid),
//         (snapshot) => {
//           if (!active) return;

//           if (!snapshot.exists()) {
//             setVehicle(null);
//             setError("Captain account record was not found.");
//             setLoading(false);
//             return;
//           }

//           const record = snapshot.data() as VehicleDetails;

//           if (record.uid !== user.uid) {
//             setVehicle(null);
//             setError("Unable to verify your captain account.");
//             setLoading(false);
//             return;
//           }

//           setVehicle(record);
//           setLoading(false);
//         },
//         (listenerError) => {
//           console.error("Vehicle details listener failed:", listenerError);

//           if (!active) return;

//           setError("Unable to load vehicle details. Please try again.");
//           setLoading(false);
//         },
//       );
//     });

//     return () => {
//       active = false;
//       unsubscribeAuth();
//       unsubscribeVehicle?.();
//     };
//   }, [router]);

//   return (
//     <ProfileSubpage
//       title="Vehicle Details"
//       description="Review the vehicle registered to your Captain account."
//     >
//       {loading ? (
//         <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5">
//           <div className="flex items-center gap-3">
//             <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#F0E5DC] border-t-[#F47B20]" />
//             <p className="text-sm font-medium text-[#77716B]">
//               Loading vehicle details...
//             </p>
//           </div>
//         </div>
//       ) : error ? (
//         <p
//           role="alert"
//           className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
//         >
//           {error}
//         </p>
//       ) : vehicle ? (
//         <>
//           <div className="mb-4 rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
//             <div className="flex items-center gap-3">
//               <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl text-[#F47B20] shadow-sm">
//                 🚗
//               </div>

//               <div>
//                 <h2 className="font-semibold text-[#242424]">
//                   Registered Vehicle
//                 </h2>
//                 <p className="mt-1 text-xs text-[#888078]">
//                   Your Captain account vehicle information
//                 </p>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
//             <Detail label="Vehicle type" value={vehicle.vehicleType} />
//             <Detail label="Vehicle model" value={vehicle.vehicleModel} />
//             <Detail
//               label="Registration number"
//               value={vehicle.vehicleNumber}
//             />
//             <Detail
//               label="Manufacturing year"
//               value={vehicle.vehicleYear}
//             />
//             <Detail label="Vehicle color" value={vehicle.vehicleColor} />
//             <Detail
//               label="Vehicle capacity"
//               value={vehicle.vehicleCapacity}
//             />
//           </div>

//           <div className="mt-5 rounded-2xl bg-[#FFFAF6] p-4">
//             <p className="text-xs leading-6 text-[#77716B]">
//               These details are read from your registered captain account.
//               Contact support through the approved process to correct them.
//             </p>
//           </div>
//         </>
//       ) : null}
//     </ProfileSubpage>
//   );
// }




























"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { auth } from "@/services/firebase/auth";
import { db } from "@/lib/firebase";
import ProfileSubpage from "@/components/profile/ProfileSubpage";
import { useLanguage } from "@/i18n/LanguageContext";

type VehicleDetails = {
  uid?: string;
  vehicleType?: string;
  vehicleNumber?: string;
  vehicleModel?: string;
  vehicleYear?: string | number;
  vehicleColor?: string;
  vehicleCapacity?: string;
  verificationStatus?: string;
};

function Detail({
  label,
  value,
  notProvided,
}: {
  label: string;
  value?: string | number;
  notProvided: string;
}) {
  return (
    <div className="rounded-2xl border border-[#F0E5DC] bg-[#FFFAF6] p-4 transition-colors hover:border-[#F47B20]/40">
      <p className="text-xs font-semibold uppercase tracking-wide text-[#888078]">
        {label}
      </p>

      <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#242424]">
        {value !== undefined && value !== null && String(value).trim()
          ? String(value)
          : notProvided}
      </p>
    </div>
  );
}

export default function VehiclePage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [vehicle, setVehicle] = useState<VehicleDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let unsubscribeVehicle: (() => void) | undefined;
    let active = true;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      unsubscribeVehicle?.();
      unsubscribeVehicle = undefined;

      if (!active) return;

      if (!user) {
        setLoading(false);
        router.replace("/");
        return;
      }

      setLoading(true);
      setError("");

      unsubscribeVehicle = onSnapshot(
        doc(db, "captains", user.uid),
        (snapshot) => {
          if (!active) return;

          if (!snapshot.exists()) {
            setVehicle(null);
            setError(t("vehiclePageAccountNotFound"));
            setLoading(false);
            return;
          }

          const record = snapshot.data() as VehicleDetails;

          if (record.uid !== user.uid) {
            setVehicle(null);
            setError(t("vehiclePageAccountNotVerified"));
            setLoading(false);
            return;
          }

          setVehicle(record);
          setLoading(false);
        },
        (listenerError) => {
          console.error("Vehicle details listener failed:", listenerError);

          if (!active) return;

          setError(t("vehiclePageLoadError"));
          setLoading(false);
        },
      );
    });

    return () => {
      active = false;
      unsubscribeAuth();
      unsubscribeVehicle?.();
    };
  }, [router, t]);

  return (
    <ProfileSubpage
      title={t("vehiclePageTitle")}
      description={t("vehiclePageDescription")}
    >
      {loading ? (
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#F0E5DC] border-t-[#F47B20]" />
            <p className="text-sm font-medium text-[#77716B]">
              {t("vehiclePageLoading")}
            </p>
          </div>
        </div>
      ) : error ? (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
        >
          {error}
        </p>
      ) : vehicle ? (
        <>
          <div className="mb-4 rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl text-[#F47B20] shadow-sm">
                🚗
              </div>

              <div>
                <h2 className="font-semibold text-[#242424]">
                  {t("vehiclePageRegisteredVehicle")}
                </h2>

                <p className="mt-1 text-xs text-[#888078]">
                  {t("vehiclePageAccountVehicleInfo")}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Detail
              label={t("vehiclePageVehicleType")}
              value={vehicle.vehicleType}
              notProvided={t("vehiclePageNotProvided")}
            />

            <Detail
              label={t("vehiclePageVehicleModel")}
              value={vehicle.vehicleModel}
              notProvided={t("vehiclePageNotProvided")}
            />

            <Detail
              label={t("vehiclePageRegistrationNumber")}
              value={vehicle.vehicleNumber}
              notProvided={t("vehiclePageNotProvided")}
            />

            <Detail
              label={t("vehiclePageManufacturingYear")}
              value={vehicle.vehicleYear}
              notProvided={t("vehiclePageNotProvided")}
            />

            <Detail
              label={t("vehiclePageVehicleColor")}
              value={vehicle.vehicleColor}
              notProvided={t("vehiclePageNotProvided")}
            />

            <Detail
              label={t("vehiclePageVehicleCapacity")}
              value={vehicle.vehicleCapacity}
              notProvided={t("vehiclePageNotProvided")}
            />
          </div>

          <div className="mt-5 rounded-2xl bg-[#FFFAF6] p-4">
            <p className="text-xs leading-6 text-[#77716B]">
              {t("vehiclePagePrivacyNote")}
            </p>
          </div>
        </>
      ) : null}
    </ProfileSubpage>
  );
}
