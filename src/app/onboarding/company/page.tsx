"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  writeBatch,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import { openRazorpay } from "@/lib/razorpay-checkout";
import YardMap from "@/components/onboarding/YardMap";
import { uploadCaptainFile } from "@/components/registration/DocumentsStep";
import { useLanguage } from "@/i18n/LanguageContext";

const FEE_DOC: Record<string, string> = {
  RENTALS: "RENTALS",
  LOGISTICS: "LOGISTICS",
  PACKERS: "PACKERS",
};

const MODE: Record<string, string> = {
  RENTALS: "RENTALS",
  LOGISTICS: "LOGISTICS",
  PACKERS: "PACKERS_MOVERS",
};

function CompanyForm() {
  const router = useRouter();
  const moduleId = useSearchParams().get("module") ?? "RENTALS";
  const { t } = useLanguage();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [cities, setCities] = useState<{ id: string; name: string }[]>([]);
  const [cityId, setCityId] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [address, setAddress] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [pin, setPin] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [holder, setHolder] = useState("");
  const [account, setAccount] = useState("");
  const [confirmAccount, setConfirmAccount] = useState("");
  const [ifsc, setIfsc] = useState("");
  const [bank, setBank] = useState("");
  const [docs, setDocs] = useState<Record<string, string>>({});
  const [feeRupees, setFeeRupees] = useState<number | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);

  const moduleLabel =
    moduleId === "LOGISTICS"
      ? t("companyModuleLogistics")
      : moduleId === "PACKERS"
        ? t("companyModulePackers")
        : t("companyModuleRentals");

  useEffect(() => {
    getDocs(collection(db, "geo_cities"))
      .then((snap) =>
        setCities(
          snap.docs
            .filter((d) => d.data().active !== false)
            .map((d) => ({
              id: d.id,
              name: String(d.data().name ?? d.id),
            }))
        )
      )
      .catch((err) =>
        setError(
          err instanceof Error
            ? err.message
            : t("companyCitiesLoadFailed")
        )
      );

    const user = auth.currentUser;
    if (!user) {
      setFeeRupees(null);
      setError(t("companySignInAgain"));
      return;
    }
    user
      .getIdToken()
      .then((token) =>
        fetch(
          `/api/captain-joining-fee?moduleId=${encodeURIComponent(FEE_DOC[moduleId] ?? "RENTALS")}`,
          { headers: { Authorization: `Bearer ${token}` } }
        )
      )
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));
        if (!response.ok) {
          throw new Error(payload.error || "The joining fee could not be loaded.");
        }
        const amountPaise = Number(payload.amountPaise);
        if (!Number.isFinite(amountPaise) || amountPaise < 100) {
          throw new Error("The joining fee is not configured for this module.");
        }
        setFeeRupees(amountPaise / 100);
      })
      .catch((err) => {
        setFeeRupees(null);
        setError(err instanceof Error ? err.message : "The joining fee could not be loaded.");
      });
  }, [moduleId, t]);

  async function upload(key: string, file?: File) {
    if (!file) return;

    try {
      setUploading(key);
      setError("");

      const url = await uploadCaptainFile(file, key);
      setDocs((cur) => ({ ...cur, [key]: url }));
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("companyUploadFailed")
      );
    } finally {
      setUploading(null);
    }
  }

  function nextPlace() {
    if (!cityId || !businessName.trim() || !address.trim() || !pin) {
      setError(t("companyBusinessDetailsRequired"));
      return;
    }

    setError("");
    setStep(2);
  }

  function nextBank() {
    if (
      !holder.trim() ||
      !/^\d{8,20}$/.test(account) ||
      account !== confirmAccount ||
      !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(ifsc.toUpperCase()) ||
      !bank.trim()
    ) {
      setError(t("companyBankDetailsInvalid"));
      return;
    }

    if (!docs.selfie || !docs.businessProof || !docs.aadhaar) {
      setError(t("companyDocumentsRequired"));
      return;
    }

    setError("");
    setStep(3);
  }

  async function submit() {
    if (busy) return;

    setBusy(true);
    setError("");

    try {
      const user = auth.currentUser;

      if (!user) {
        throw new Error(t("companySignInAgain"));
      }

      const uid = user.uid;
      const mode = MODE[moduleId];

      if (!mode) {
        throw new Error(t("companyInvalidModule"));
      }

      const service =
        moduleId === "RENTALS"
          ? "JURENTALS"
          : moduleId === "LOGISTICS"
            ? "JULOGISTICS"
            : "JUPACKERS";

      const now = Date.now();
      const caseId = `${uid}_${now}`;
      const capRef = doc(db, "captains", uid);

      const [citySnap, existing] = await Promise.all([
        getDoc(doc(db, "geo_cities", cityId)),
        getDoc(capRef),
      ]);

      const city = citySnap.data() ?? {};

      const allDocs: Record<string, string> = {
        ...docs,
        bankProof: docs.businessProof,
        pan: docs.aadhaar,
      };

      const batch = writeBatch(db);

      batch.set(
        capRef,
        {
          fullName: businessName,
          email: "",
          mobile: user.phoneNumber ?? "",
          gender: "",
          businessName,
          yardAddress: address,
          yardLat: pin!.latitude,
          yardLng: pin!.longitude,
          bank: {
            accountHolderName: holder.trim(),
            accountNumber: account,
            ifsc: ifsc.toUpperCase(),
            bankName: bank.trim(),
          },
          joiningFeeStatus: "PENDING",
          onboardingMode: mode,
          cityId,
          homeCityId: cityId,
          districtId: city.districtId ?? null,
          homeDistrictId: city.districtId ?? null,
          stateId: city.stateId ?? null,
          homeStateId: city.stateId ?? null,
          isMetro: city.isMetro ?? false,
          enabledServices: [service],
          approvedServices: [],
          verificationStatus: "SUBMITTED",
          onlineStatus: "OFFLINE",
          availabilityStatus: "BLOCKED",
          accountBlockStatus: "PENDING_VERIFICATION",
          referralCode: referralCode.trim() || null,
          submittedAtMs: now,
          ...(existing.exists() &&
          existing.data()?.walletBalancePaise !== undefined
            ? {}
            : { walletBalancePaise: 0, duePaise: 0 }),
        },
        { merge: true }
      );

      batch.set(
        doc(db, "captain_services", uid),
        { enabled: [service], approved: [] },
        { merge: true }
      );

      Object.entries(allDocs).forEach(([key, url]) =>
        batch.set(
          doc(db, "captain_documents", `${uid}_${key}`),
          {
            captainId: uid,
            key,
            url,
            status: "SUBMITTED",
            caseId,
            uploadedAtMs: now,
          }
        )
      );

      batch.set(doc(db, "captain_kyc_cases", caseId), {
        captainId: uid,
        mode,
        services: [service],
        cityId,
        status: "SUBMITTED",
        createdAtMs: now,
      });

      await batch.commit();

      if (feeRupees === null || feeRupees * 100 < 100) {
        throw new Error("The joining fee is not configured for this module.");
      }
      const amountRupees = feeRupees;

      const res = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          uid,
          amountRupees,
          phone: user.phoneNumber ?? "",
        }),
      });

      const order = await res.json();

      if (!res.ok) {
        throw new Error(order.message ?? t("companyPaymentStartFailed"));
      }

      await openRazorpay({
        keyId: order.keyId,
        razorpayOrderId: order.orderId,
        amountPaise: order.amountPaise,
        phone: user.phoneNumber ?? "",
        description: "Captain joining fee",
      });

      const v = await (
        await fetch(`/api/razorpay/verify?order_id=${order.orderId}`)
      ).json();

      if (v.status !== "PAID") {
        throw new Error("Payment was not completed.");
      }
      await setDoc(
        capRef,
        {
          joiningFeeStatus: "PAID",
          joiningFeePaidAtMs: Date.now(),
          joiningFeeOrderId: order.orderId,
        },
        { merge: true }
      );
      router.replace("/waiting-approval");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : t("companySubmitFailed")
      );
    } finally {
      setBusy(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-[#F0E5DC] bg-white px-4 py-3.5 text-sm text-[#242424] outline-none transition placeholder:text-[#AAA19A] focus:border-[#F47B20] focus:ring-2 focus:ring-[#F47B20]/15";

  const labelClass = "mb-2 block text-sm font-bold text-[#242424]";

  const primaryButtonClass =
    "w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60";

  const steps = [
    { number: 1, label: t("companyStepBusiness") },
    { number: 2, label: t("companyStepBankDocuments") },
    { number: 3, label: t("companyStepPayment") },
  ];

  const documentItems = [
    {
      key: "selfie",
      label: t("companySelfie"),
      description: t("companySelfieDescription"),
      accept: "image/*",
    },
    {
      key: "businessProof",
      label: t("companyShopProof"),
      description: t("companyShopProofDescription"),
      accept: "image/*,application/pdf",
    },
    {
      key: "aadhaar",
      label: t("companyAadhaar"),
      description: t("companyAadhaarDescription"),
      accept: "image/*,application/pdf",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFFAF6] px-4 py-6 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-xl space-y-5">
        {/* HEADER */}
        <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#F47B20] to-[#D96510] p-5 text-white shadow-lg shadow-orange-200/40 sm:p-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-100">
            JUOne Captain
          </p>

          <h1 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">
            {moduleLabel}
          </h1>

          <p className="mt-2 text-sm leading-6 text-orange-50">
            {t("companyRegistrationDescription")}
          </p>

          <div className="mt-5 rounded-xl border border-white/20 bg-white/15 p-3">
            <p className="text-xs leading-5 text-orange-50">
              {t("companyApprovalNotice")}
            </p>
          </div>
        </header>

        {/* STEP INDICATOR */}
        <section className="rounded-2xl border border-[#F0E5DC] bg-white p-4 shadow-sm sm:p-5">
          <div className="flex items-center justify-between gap-2">
            {steps.map((item, index) => {
              const active = step === item.number;
              const completed = step > item.number;

              return (
                <div
                  key={item.number}
                  className="flex flex-1 items-center gap-2"
                >
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                      active || completed
                        ? "bg-[#F47B20] text-white"
                        : "bg-[#F5F0EB] text-[#99918A]"
                    }`}
                  >
                    {completed ? "✓" : item.number}
                  </div>

                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-bold sm:text-xs ${
                        active ? "text-[#C66A19]" : "text-[#888078]"
                      }`}
                    >
                      {t("companyStepLabel")} {item.number}
                    </p>

                    <p className="hidden truncate text-xs font-semibold text-[#242424] sm:block">
                      {item.label}
                    </p>
                  </div>

                  {index !== steps.length - 1 && (
                    <div className="h-px min-w-2 flex-1 bg-[#F0E5DC]" />
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#F5F0EB]">
            <div
              className="h-full rounded-full bg-[#F47B20] transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <p className="mt-2 text-xs font-medium text-[#888078]">
            {t("companyStepLabel")} {step} {t("companyOf")} 3
          </p>
        </section>

        {/* ERROR MESSAGE */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium leading-6 text-red-700"
          >
            ⚠️ {error}
          </div>
        )}

        {/* STEP 1: BUSINESS DETAILS */}
        {step === 1 && (
          <section className="space-y-5 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-extrabold text-[#242424]">
                {t("companyBusinessDetails")}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("companyBusinessDetailsDescription")}
              </p>
            </div>

            <div>
              <label className={labelClass}>
                {t("companyBusinessName")}
              </label>

              <input
                className={inputClass}
                placeholder={t("companyBusinessNamePlaceholder")}
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>{t("companyCity")}</label>

              <select
                className={inputClass}
                value={cityId}
                onChange={(e) => setCityId(e.target.value)}
              >
                <option value="">
                  {t("companySelectCity")}
                </option>

                {cities.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                {t("companyYardAddress")}
              </label>

              <input
                className={inputClass}
                placeholder={t("companyYardAddressPlaceholder")}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>
                {t("companyReferralCode")}
              </label>

              <textarea
                className={inputClass}
                rows={2}
                placeholder={t("companyReferralPlaceholder")}
                value={referralCode}
                onChange={(e) =>
                  setReferralCode(e.target.value.toUpperCase())
                }
              />

              <p className="mt-1.5 text-xs text-[#99918A]">
                {t("companyOptional")}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-bold text-[#242424]">
                {t("companyYardMapLocation")}
              </h3>

              <div className="overflow-hidden rounded-2xl border border-[#F0E5DC]">
                <YardMap
                  latitude={pin?.latitude ?? null}
                  longitude={pin?.longitude ?? null}
                  onChange={setPin}
                />
              </div>
            </div>

            <button className={primaryButtonClass} onClick={nextPlace}>
              {t("companyContinueBank")} →
            </button>
          </section>
        )}

        {/* STEP 2: BANK DETAILS AND DOCUMENTS */}
        {step === 2 && (
          <section className="space-y-5 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-extrabold text-[#242424]">
                {t("companyBankDetails")}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("companyBankDetailsDescription")}
              </p>
            </div>

            <div>
              <label className={labelClass}>
                {t("companyAccountHolder")}
              </label>

              <input
                className={inputClass}
                placeholder={t("companyAccountHolderPlaceholder")}
                value={holder}
                onChange={(e) => setHolder(e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>
                {t("companyAccountNumber")}
              </label>

              <input
                className={inputClass}
                placeholder={t("companyAccountNumberPlaceholder")}
                value={account}
                onChange={(e) => setAccount(e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>
                {t("companyConfirmAccountNumber")}
              </label>

              <input
                className={inputClass}
                placeholder={t("companyConfirmAccountPlaceholder")}
                value={confirmAccount}
                onChange={(e) => setConfirmAccount(e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>{t("companyIFSC")}</label>

              <input
                className={inputClass}
                placeholder={t("companyIFSCPlaceholder")}
                value={ifsc}
                onChange={(e) => setIfsc(e.target.value.toUpperCase())}
              />
            </div>

            <div>
              <label className={labelClass}>{t("companyBankName")}</label>

              <input
                className={inputClass}
                placeholder={t("companyBankNamePlaceholder")}
                value={bank}
                onChange={(e) => setBank(e.target.value)}
              />
            </div>

            <div className="border-t border-[#F0E5DC] pt-5">
              <h3 className="text-base font-extrabold text-[#242424]">
                {t("companyRequiredDocuments")}
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#888078]">
                {t("companyRequiredDocumentsDescription")}
              </p>
            </div>

            {documentItems.map((item) => (
              <label
                key={item.key}
                className="block cursor-pointer rounded-2xl border border-dashed border-[#E9CBB3] bg-[#FFFAF6] p-4 transition hover:border-[#F47B20] hover:bg-[#FFF5EC]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0E3] text-xl">
                    📄
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-[#242424]">
                      {item.label}
                    </p>

                    <p className="mt-1 text-xs text-[#888078]">
                      {uploading === item.key
                        ? t("companyUploading")
                        : docs[item.key]
                          ? t("companyUploadedSuccessfully")
                          : item.description}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-bold ${
                      docs[item.key]
                        ? "text-emerald-700"
                        : "text-[#C66A19]"
                    }`}
                  >
                    {uploading === item.key
                      ? "..."
                      : docs[item.key]
                        ? `✓ ${t("companyUploaded")}`
                        : t("companyUpload")}
                  </span>
                </div>

                <input
                  type="file"
                  accept={item.accept}
                  className="sr-only"
                  disabled={uploading !== null}
                  onChange={(e) => upload(item.key, e.target.files?.[0])}
                />
              </label>
            ))}

            <button
              className={primaryButtonClass}
              onClick={nextBank}
              disabled={uploading !== null}
            >
              {t("companyContinuePayment")} →
            </button>
          </section>
        )}

        {/* STEP 3: PAYMENT */}
        {step === 3 && (
          <section className="space-y-5 rounded-3xl border border-[#F0E5DC] bg-white p-5 shadow-sm sm:p-6">
            <div>
              <h2 className="text-lg font-extrabold text-[#242424]">
                {t("companyReviewPayment")}
              </h2>

              <p className="mt-1 text-sm text-[#888078]">
                {t("companyReviewPaymentDescription")}
              </p>
            </div>

            <div className="rounded-2xl border border-orange-100 bg-[#FFF7F0] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#C66A19]">
                {t("companyJoiningFee")}
              </p>

              <div className="mt-3">
                <p className="text-3xl font-black text-[#242424]">
                  {feeRupees == null ? t("companyLoading") : `₹${feeRupees}`}
                </p>
                <p className="mt-2 text-xs leading-5 text-[#888078]">
                  {feeRupees == null ? t("companyFetchingFee") : t("companyFeeConfigured")}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#F0E5DC] p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-[#77716B]">
                  {t("companyRegistrationModule")}
                </span>

                <span className="text-sm font-extrabold text-[#242424]">
                  {moduleLabel}
                </span>
              </div>
            </div>

            <button
              disabled={busy || feeRupees === null || feeRupees * 100 < 100}
              className={primaryButtonClass}
              onClick={submit}
            >
              {busy
                ? t("companySubmitting")
                : t("companySubmitAndPay")}
            </button>
          </section>
        )}

        <p className="pb-4 text-center text-xs text-[#99918A]">
          JUOne Captain · {t("companyBusinessPartnerRegistration")}
        </p>
      </div>
    </main>
  );
}

export default function CompanyPage() {
  const { t } = useLanguage();

  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5">
          <div className="rounded-2xl border border-[#F0E5DC] bg-white px-8 py-6 text-center shadow-sm">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-[3px] border-[#F0E5DC] border-t-[#F47B20]" />

            <p className="mt-3 text-sm font-medium text-[#77716B]">
              {t("companyLoading")}
            </p>
          </div>
        </main>
      }
    >
      <CompanyForm />
    </Suspense>
  );
}
