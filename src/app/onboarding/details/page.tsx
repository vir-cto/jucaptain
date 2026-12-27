"use client";

import { Suspense, FormEvent, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { collection, doc, getDocs, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

const MODE: Record<string, string> = {
  RENTALS: "RENTALS",
  LOGISTICS: "LOGISTICS",
  PACKERS: "PACKERS_MOVERS",
};

function CompanyDetailsContent() {
  const router = useRouter();
  const moduleId = useSearchParams().get("module") ?? "RENTALS";
  const { t } = useLanguage();

  const [cities, setCities] = useState<{ id: string; name: string }[]>([]);
  const [cityId, setCityId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [yardAddress, setYardAddress] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [yard, setYard] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const moduleLabel =
    moduleId === "LOGISTICS"
      ? t("companyDetailsLogistics")
      : moduleId === "PACKERS"
        ? t("companyDetailsPackers")
        : t("companyDetailsRentals");

  useEffect(() => {
    getDocs(collection(db, "geo_cities"))
      .then((snap) => {
        setCities(
          snap.docs.map((d) => ({
            id: d.id,
            name: String(d.data().name ?? d.id),
          }))
        );
      })
      .catch((err) => {
        console.error("Unable to load cities:", err);
        setError(t("companyDetailsCitiesFailed"));
      });
  }, [t]);

  async function submit(event: FormEvent) {
    event.preventDefault();

    if (!yard) {
      setError(t("companyDetailsLocationRequired"));
      return;
    }

    if (!cityId || !businessName.trim() || !yardAddress.trim()) {
      setError(t("companyDetailsRequiredFields"));
      return;
    }

    const uid = auth.currentUser?.uid;

    if (!uid) {
      setError(t("companyDetailsSignInFirst"));
      return;
    }

    if (!MODE[moduleId]) {
      setError(t("companyDetailsInvalidModule"));
      return;
    }

    setError("");
    setLoading(true);

    const rentals =
      moduleId === "RENTALS"
        ? {
            modes: ["SELF_DRIVE", "WITH_DRIVER"],
            fleet: [
              {
                vehicleClass: "CAB_NON_AC",
                registrationNumber: "TEMP",
                make: businessName,
                model: "Fleet",
                pricePerDayRupees: 1,
                imageUrl: "",
              },
            ],
          }
        : { modes: [], fleet: [] };

    const packers = {
      scope: "BOTH",
      gstin: "",
      crewSize: moduleId === "PACKERS" ? 2 : 0,
      helperCount: 0,
      skills: [],
      fleet:
        moduleId === "RENTALS"
          ? []
          : [
              {
                registrationNumber: "TEMP",
                capacityKg: 1000,
                truckType: "4W",
                baseRupees: 1,
                perKmRupees: 1,
                rcUrl: "https://pending.local/rc",
                driverName: businessName,
                dlNumber: "PENDING",
                dlUrl: "https://pending.local/dl",
              },
            ],
    };

    try {
      await setDoc(
        doc(db, "captains", uid),
        {
          onboardingMode: MODE[moduleId],
          cityId,
          fullName: businessName,
          email: "",
          mobile: "",
          gender: "",
          businessName,
          yardAddress,
          yardLat: yard.lat,
          yardLng: yard.lng,
          vehicle: {},
          rentals,
          packers,
          documents: {
            selfie: "https://pending.local/selfie",
            bankProof: "https://pending.local/bank",
            businessProof: "https://pending.local/shop",
            aadhaar: "https://pending.local/id",
            pan: "https://pending.local/pan",
          },
          verificationStatus: "SUBMITTED",
          referralCode: referralCode.trim() || null,
        },
        { merge: true }
      );

      router.replace("/waiting-approval");
    } catch (err) {
      console.error("Company registration failed:", err);
      setError(
        err instanceof Error
          ? err.message
          : t("companyDetailsSubmitFailed")
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA19A] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15";

  const labelClass = "mb-2 block text-sm font-bold text-[#242424]";

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-xl space-y-5">
        {/* HEADER */}
        <header className="rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
            JUOne Captain
          </p>

          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            {moduleLabel} {t("companyDetailsCompany")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-orange-50">
            {t("companyDetailsHeaderDescription")}
          </p>
        </header>

        {/* INFORMATION */}
        <div className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF2E8] text-xl">
              ℹ️
            </span>

            <p className="text-sm leading-6 text-[#77716B]">
              {t("companyDetailsInformation")}
            </p>
          </div>
        </div>

        {/* FORM */}
        <form
          onSubmit={submit}
          className="space-y-5 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6"
        >
          <div>
            <h2 className="text-lg font-extrabold text-[#242424]">
              {t("companyDetailsBusinessTitle")}
            </h2>

            <p className="mt-1 text-sm text-[#888078]">
              {t("companyDetailsBusinessDescription")}
            </p>
          </div>

          {/* BUSINESS NAME */}
          <div>
            <label className={labelClass}>
              {t("companyDetailsBusinessName")}
            </label>

            <input
              className={inputClass}
              placeholder={t("companyDetailsBusinessNamePlaceholder")}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              required
            />
          </div>

          {/* CITY */}
          <div>
            <label className={labelClass}>
              {t("companyDetailsCity")}
            </label>

            <select
              className={inputClass}
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
              required
            >
              <option value="">
                {t("companyDetailsSelectCity")}
              </option>

              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          {/* YARD ADDRESS */}
          <div>
            <label className={labelClass}>
              {t("companyDetailsYardAddress")}
            </label>

            <input
              className={inputClass}
              placeholder={t("companyDetailsYardAddressPlaceholder")}
              value={yardAddress}
              onChange={(e) => setYardAddress(e.target.value)}
              required
            />
          </div>

          {/* REFERRAL CODE */}
          <div>
            <label className={labelClass}>
              {t("companyDetailsReferralCode")}

              <span className="ml-2 text-xs font-medium text-[#99918A]">
                ({t("companyDetailsOptional")})
              </span>
            </label>

            <textarea
              className={inputClass}
              rows={2}
              placeholder={t("companyDetailsReferralPlaceholder")}
              value={referralCode}
              onChange={(e) =>
                setReferralCode(e.target.value.toUpperCase())
              }
            />
          </div>

          {/* LOCATION */}
          <div className="border-t border-[#F0E5DC] pt-5">
            <h3 className="text-base font-extrabold text-[#242424]">
              {t("companyDetailsYardLocation")}
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#888078]">
              {t("companyDetailsLocationDescription")}
            </p>

            <button
              type="button"
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#F0E5DC] bg-[#FFF7F0] px-4 py-3.5 text-sm font-bold text-[#C66A19] transition hover:border-[#F47B20] hover:bg-[#FFF1E5] active:scale-[0.99] disabled:opacity-60"
              onClick={() => {
                if (!navigator.geolocation) {
                  setError(t("companyDetailsLocationUnsupported"));
                  return;
                }

                navigator.geolocation.getCurrentPosition(
                  (p) => {
                    setYard({
                      lat: p.coords.latitude,
                      lng: p.coords.longitude,
                    });
                    setError("");
                  },
                  () => setError(t("companyDetailsLocationBlocked"))
                );
              }}
            >
              <span className="text-lg">📍</span>
              {t("companyDetailsUseLocation")}
            </button>

            {yard && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                <span className="text-emerald-700">✓</span>

                <p className="text-xs font-semibold text-emerald-700">
                  {t("companyDetailsLocationSaved")}
                </p>
              </div>
            )}
          </div>

          {/* ERROR */}
          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-6 text-red-700"
            >
              ⚠️ {error}
            </div>
          )}

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-4 text-sm font-extrabold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? t("companyDetailsSubmitting")
              : t("companyDetailsSubmit")}
          </button>
        </form>

        <p className="pb-4 text-center text-xs text-[#99918A]">
          JUOne Captain · {t("companyDetailsFooter")}
        </p>
      </div>
    </main>
  );
}

export default function CompanyDetailsPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#FFFAF6] text-sm font-medium text-[#777]">
          Loading...
        </div>
      }
    >
      <CompanyDetailsContent />
    </Suspense>
  );
}
