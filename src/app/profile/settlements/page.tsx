
// "use client";

// import { useEffect, useState } from "react";
// import { onAuthStateChanged } from "firebase/auth";
// import { collection, onSnapshot, query, where } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";

// type Bill = {
//   id: string;
//   amountPaise: number;
//   status: string;
//   reference: string;
// };

// function label(status: string) {
//   const value = status.toUpperCase();

//   if (value === "PAID") return "Paid";
//   if (value === "HOLD" || value === "ON_HOLD") return "Hold";

//   return "Pending";
// }

// function statusStyle(status: string) {
//   const value = status.toUpperCase();

//   if (value === "PAID") {
//     return "bg-green-50 text-green-700 border-green-100";
//   }

//   if (value === "HOLD" || value === "ON_HOLD") {
//     return "bg-amber-50 text-amber-800 border-amber-100";
//   }

//   return "bg-gray-100 text-gray-600 border-gray-200";
// }

// export default function SettlementsPage() {
//   const [rows, setRows] = useState<Bill[]>([]);

//   useEffect(() => {
//     let stop = () => {};

//     const unsub = onAuthStateChanged(auth, (user) => {
//       stop();

//       if (!user) return;

//       stop = onSnapshot(
//         query(
//           collection(db, "settlements"),
//           where("captainId", "==", user.uid)
//         ),
//         (snap) => {
//           setRows(
//             snap.docs.map((item) => {
//               const data = item.data();

//               return {
//                 id: item.id,
//                 amountPaise: Number(
//                   data.amountPaise ?? data.netAmountPaise ?? 0
//                 ),
//                 status: String(data.status ?? "PENDING"),
//                 reference: String(data.reference ?? ""),
//               };
//             })
//           );
//         }
//       );
//     });

//     return () => {
//       unsub();
//       stop();
//     };
//   }, []);

//   return (
//     <main className="min-h-screen bg-[#FFFAF6] px-4 py-7">
//       <div className="mx-auto max-w-lg space-y-5">
//         {/* Header */}
//         <div className="rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-6 text-white shadow-lg shadow-orange-200/50">
//           <p className="text-sm font-medium text-orange-100">
//             JUOne Captain
//           </p>

//           <h1 className="mt-2 text-2xl font-bold">
//             Payouts
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-orange-50">
//             View your settlement amounts and payment status.
//           </p>
//         </div>

//         {/* Information */}
//         <div className="rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
//           <p className="text-sm leading-6 text-[#77716B]">
//             Accounts pays this outside the app. Pending, Hold, and Paid
//             come from ERP. You cannot change them.
//           </p>
//         </div>

//         {/* Empty state */}
//         {rows.length === 0 && (
//           <div className="rounded-2xl border border-[#F0E5DC] bg-white p-7 text-center">
//             <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-2xl text-[#F47B20]">
//               ₹
//             </div>

//             <h2 className="font-semibold text-[#242424]">
//               No payouts yet
//             </h2>

//             <p className="mt-2 text-sm text-[#888078]">
//               No bill yet.
//             </p>
//           </div>
//         )}

//         {/* Settlement records */}
//         <ul className="space-y-3">
//           {rows.map((row) => (
//             <li
//               key={row.id}
//               className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
//             >
//               <div className="flex items-center justify-between gap-3">
//                 <div>
//                   <p className="text-xs font-medium uppercase tracking-wide text-[#888078]">
//                     Settlement amount
//                   </p>

//                   <h2 className="mt-2 text-2xl font-bold text-[#242424]">
//                     ₹{(row.amountPaise / 100).toFixed(2)}
//                   </h2>
//                 </div>

//                 <span
//                   className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle(row.status)}`}
//                 >
//                   {label(row.status)}
//                 </span>
//               </div>

//               {row.reference && (
//                 <div className="mt-4 border-t border-[#F0E5DC] pt-3">
//                   <p className="text-xs text-[#888078]">
//                     Reference
//                   </p>

//                   <p className="mt-1 break-all text-sm font-medium text-[#55504B]">
//                     {row.reference}
//                   </p>
//                 </div>
//               )}
//             </li>
//           ))}
//         </ul>
//       </div>
//     </main>
//   );
// }




















































"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

type Bill = {
  id: string;
  amountPaise: number;
  status: string;
  reference: string;
};

function label(status: string, t: (key: any) => string) {
  const value = status.toUpperCase();

  if (value === "PAID") return t("settlementsStatusPaid");
  if (value === "HOLD" || value === "ON_HOLD") {
    return t("settlementsStatusHold");
  }

  return t("settlementsStatusPending");
}

function statusStyle(status: string) {
  const value = status.toUpperCase();

  if (value === "PAID") {
    return "bg-green-50 text-green-700 border-green-100";
  }

  if (value === "HOLD" || value === "ON_HOLD") {
    return "bg-amber-50 text-amber-800 border-amber-100";
  }

  return "bg-gray-100 text-gray-600 border-gray-200";
}

export default function SettlementsPage() {
  const { t } = useLanguage();
  const [rows, setRows] = useState<Bill[]>([]);

  useEffect(() => {
    let stop = () => {};

    const unsub = onAuthStateChanged(auth, (user) => {
      stop();

      if (!user) {
        setRows([]);
        return;
      }

      stop = onSnapshot(
        query(
          collection(db, "settlements"),
          where("captainId", "==", user.uid)
        ),
        (snap) => {
          setRows(
            snap.docs.map((item) => {
              const data = item.data();

              return {
                id: item.id,
                amountPaise: Number(
                  data.amountPaise ?? data.netAmountPaise ?? 0
                ),
                status: String(data.status ?? "PENDING"),
                reference: String(data.reference ?? ""),
              };
            })
          );
        }
      );
    });

    return () => {
      unsub();
      stop();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-4 py-7">
      <div className="mx-auto max-w-lg space-y-5">
        {/* Header */}
        <div className="rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-6 text-white shadow-lg shadow-orange-200/50">
          <p className="text-sm font-medium text-orange-100">
            {t("settlementsBrand")}
          </p>

          <h1 className="mt-2 text-2xl font-bold">
            {t("settlementsTitle")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-orange-50">
            {t("settlementsDescription")}
          </p>
        </div>

        {/* Information */}
        <div className="rounded-2xl border border-[#F5D9C5] bg-[#FFF7F0] p-4">
          <p className="text-sm leading-6 text-[#77716B]">
            {t("settlementsInformation")}
          </p>
        </div>

        {/* Empty state */}
        {rows.length === 0 && (
          <div className="rounded-2xl border border-[#F0E5DC] bg-white p-7 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF2E8] text-2xl text-[#F47B20]">
              ₹
            </div>

            <h2 className="font-semibold text-[#242424]">
              {t("settlementsNoPayouts")}
            </h2>

            <p className="mt-2 text-sm text-[#888078]">
              {t("settlementsNoBill")}
            </p>
          </div>
        )}

        {/* Settlement records */}
        <ul className="space-y-3">
          {rows.map((row) => (
            <li
              key={row.id}
              className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-[#888078]">
                    {t("settlementsAmount")}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-[#242424]">
                    ₹{(row.amountPaise / 100).toFixed(2)}
                  </h2>
                </div>

                <span
                  className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyle(row.status)}`}
                >
                  {label(row.status, t)}
                </span>
              </div>

              {row.reference && (
                <div className="mt-4 border-t border-[#F0E5DC] pt-3">
                  <p className="text-xs text-[#888078]">
                    {t("settlementsReference")}
                  </p>

                  <p className="mt-1 break-all text-sm font-medium text-[#55504B]">
                    {row.reference}
                  </p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
