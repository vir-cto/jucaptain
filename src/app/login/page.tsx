// "use client";

// import { useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import {
//   signInWithEmailAndPassword,
//   signInWithPhoneNumber,
//   RecaptchaVerifier,
// } from "firebase/auth";
// import { auth } from "@/lib/firebase";
// import { useLanguage } from "@/i18n/LanguageContext";

// type CardTab = "auth" | "plans";

// interface PartnerPlan {
//   id: string;
//   name: string;
//   tag: string;
//   fee: string;
//   paid: boolean;
// }

// const LOGO_SRC = "/logo.png";
// const WORDMARK_SRC = "/logo__wordmark.png";

// const PARTNER_PLANS: PartnerPlan[] = [
//   { id: "rides", name: "Rides & Parcels", tag: "Individual riders", fee: "Free", paid: false },
//   { id: "rentals", name: "Rentals", tag: "Vehicle & fleet rental partners", fee: "₹999", paid: true },
//   { id: "packers", name: "Packers & Movers", tag: "Moving & shifting companies", fee: "₹999", paid: true },
//   { id: "logistics", name: "Logistics", tag: "Freight & logistics companies", fee: "₹999", paid: true },
// ];

// const LEGAL_LINKS = [
//   { label: "About Us", href: "/about-us" },
//   { label: "Contact Us", href: "/contact-us" },
//   { label: "Privacy Policy", href: "/privacy-policy" },
//   { label: "Terms & Conditions", href: "/terms-and-conditions" },
//   { label: "Refund Policy", href: "/refund" },
// ];

// function resolveLoginEmail(input: string): string {
//   const trimmed = input.trim().toLowerCase();
//   const digits = trimmed.replace(/\D/g, "");

//   if (/^\d{10}$/.test(digits) && !trimmed.includes("@")) {
//     return `${digits}@juone.captain`;
//   }

//   return trimmed;
// }

// export default function LoginPage() {
//   const router = useRouter();
//   const { t, language, languages } = useLanguage();

//   const currentLangMeta = languages.find((l) => l.code === language);

//   const [activeTab, setActiveTab] = useState<CardTab>("auth");
//   const [phone, setPhone] = useState("");
//   const [otp, setOtp] = useState("");
//   const [confirmation, setConfirmation] = useState<{
//     confirm: (code: string) => Promise<unknown>;
//   } | null>(null);

//   const [showPasswordLogin, setShowPasswordLogin] = useState(false);
//   const [emailOrMobile, setEmailOrMobile] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

//   const isVerifying = confirmation !== null;

//   const resetRecaptcha = () => {
//     const verifier = recaptchaRef.current;
//     recaptchaRef.current = null;
//     if (verifier) {
//       try {
//         verifier.clear();
//       } catch (err) {
//         console.warn("Could not clear reCAPTCHA:", err);
//       }
//     }
//   };

//   const mapAuthError = (code: string, fallback: string): string => {
//     if (
//       code.includes("referer") ||
//       fallback.toLowerCase().includes("referer")
//     ) {
//       const origin =
//         typeof window !== "undefined"
//           ? window.location.origin
//           : "this domain";

//       return t("blockedWebsiteRequest", { origin });
//     }

//     switch (code) {
//       case "auth/invalid-credential":
//       case "auth/wrong-password":
//       case "auth/user-not-found":
//       case "auth/invalid-email":
//         return t("wrongCredentials");

//       case "auth/too-many-requests":
//         return t("tooManyAttempts");

//       case "auth/user-disabled":
//         return t("accountDisabled");

//       case "auth/invalid-phone-number":
//         return t("invalidMobileNumber");

//       case "auth/invalid-verification-code":
//         return t("invalidOtp");

//       default:
//         return fallback;
//     }
//   };

//   // Send OTP
//   const sendOtp = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const container = document.getElementById("recaptcha-container");

//       if (!container) {
//         throw new Error(t("recaptchaContainerMissing"));
//       }

//       if (!recaptchaRef.current) {
//         recaptchaRef.current = new RecaptchaVerifier(
//           auth,
//           "recaptcha-container",
//           {
//             size: "invisible",
//           }
//         );
//       }

//       let formatted = phone.replace(/\D/g, "");

//       if (formatted.length === 10) {
//         formatted = `+91${formatted}`;
//       } else if (!formatted.startsWith("+")) {
//         formatted = `+${formatted}`;
//       }

//       const conf = await signInWithPhoneNumber(
//         auth,
//         formatted,
//         recaptchaRef.current
//       );
//       setConfirmation(conf);
//     } catch (err: unknown) {
//       console.error(err);
//       resetRecaptcha();

//       const code =
//         err && typeof err === "object" && "code" in err
//           ? String((err as { code: string }).code)
//           : "";

//       const message =
//         err instanceof Error ? err.message : t("failedToSendOtp");

//       setError(mapAuthError(code, message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Verify OTP
//   const verifyOtp = async () => {
//     if (!confirmation) return;

//     setLoading(true);
//     setError("");

//     try {
//       await confirmation.confirm(otp);
//       router.replace("/gate");
//     } catch (err: unknown) {
//       console.error(err);

//       const code =
//         err && typeof err === "object" && "code" in err
//           ? String((err as { code: string }).code)
//           : "";

//       const message =
//         err instanceof Error
//           ? err.message
//           : t("invalidVerificationCode");

//       setError(mapAuthError(code, message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Email / Password login
//   const loginWithEmail = async () => {
//     setLoading(true);
//     setError("");

//     try {
//       const loginEmail = resolveLoginEmail(emailOrMobile);

//       if (!loginEmail) {
//         throw new Error(t("enterRegisteredEmailMobile"));
//       }

//       if (!password) {
//         throw new Error(t("enterAccountPassword"));
//       }

//       await signInWithEmailAndPassword(auth, loginEmail, password);
//       router.replace("/gate");
//     } catch (err: unknown) {
//       console.error(err);

//       const code =
//         err && typeof err === "object" && "code" in err
//           ? String((err as { code: string }).code)
//           : "";

//       const message =
//         err instanceof Error ? err.message : t("loginFailed");

//       setError(mapAuthError(code, message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <main className="login">
//       {/* Language selector - fixed top right */}
//       <Link href="/language?returnTo=/login" className="langBtn">
//         <span>🌐</span>
//         <span className="langName">{currentLangMeta?.native || "English"}</span>
//         <span className="langArrow">⌄</span>
//       </Link>

//       <div className="shell">
//         {/* LEFT: Captain branding */}
//         <section className="hero">
//           <img
//             src={WORDMARK_SRC}
//             alt={t("splashTitle")}
//             className="heroLogo"
//           />

//           <h2>{t("partnerPortal")}</h2>

//           <h3>{t("yourJourney")}</h3>

//           <ul className="features">
//             <li>
//               <span>✓</span>
//               {t("manageServicesAvailability")}
//             </li>
//             <li>
//               <span>✓</span>
//               {t("trackOrdersRidesEarnings")}
//             </li>
//             <li>
//               <span>✓</span>
//               {t("growWithJuOne")}
//             </li>
//           </ul>

//           <svg
//             className="illustration"
//             viewBox="0 0 200 150"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M20 40h160l12 30H8l12-30Z"
//               fill="#fff"
//               fillOpacity=".25"
//             />
//             <rect
//               x="22"
//               y="70"
//               width="156"
//               height="75"
//               fill="#fff"
//               fillOpacity=".18"
//             />
//             <rect
//               x="40"
//               y="90"
//               width="50"
//               height="55"
//               fill="#fff"
//               fillOpacity=".22"
//             />
//             <rect
//               x="105"
//               y="90"
//               width="55"
//               height="35"
//               fill="#fff"
//               fillOpacity=".22"
//             />
//           </svg>
//         </section>

//         {/* RIGHT: Login card */}
//         <section className="panel">
//           <div className="card">
//             <header className="brand">
//               <img
//                 src={LOGO_SRC}
//                 alt={t("splashTitle")}
//                 className="cardLogo"
//               />
//               <span className="brandText">
//                 {t("partnerPortal")}
//               </span>
//             </header>

//             <div className="tabRow" role="tablist" aria-label="Portal tabs">
//               <button
//                 type="button"
//                 role="tab"
//                 aria-selected={activeTab === "auth"}
//                 className={`tabPill${activeTab === "auth" ? " active" : ""}`}
//                 onClick={() => {
//                   setActiveTab("auth");
//                   setError("");
//                 }}
//               >
//                 {t("signIn")}
//               </button>

//               <button
//                 type="button"
//                 role="tab"
//                 aria-selected={activeTab === "plans"}
//                 className={`tabPill${activeTab === "plans" ? " active" : ""}`}
//                 onClick={() => {
//                   setActiveTab("plans");
//                   setError("");
//                 }}
//               >
//                 Partner plans
//               </button>
//             </div>

//             {activeTab === "auth" ? (
//               <>
//                 <h1>
//                   {isVerifying
//                     ? t("verifyYourNumber")
//                     : t("welcomeBack")}
//                 </h1>

//                 <p className="lead">
//                   {isVerifying
//                     ? t("verificationCodeSent", {
//                         phone: `+91 ${phone}`,
//                       })
//                     : t("loginDescription")}
//                 </p>

//                 {error && (
//                   <p className="message error" role="alert">
//                     ⚠️ {error}
//                   </p>
//                 )}

//                 {/* Mobile OTP login */}
//                 {!showPasswordLogin && (
//                   <div className="loginForm">
//                     {!isVerifying ? (
//                       <>
//                         <label htmlFor="login-phone">
//                           {t("mobileNumberLabel")}
//                         </label>

//                         <div className="phone">
//                           <span>+91</span>

//                           <input
//                             id="login-phone"
//                             name="phone"
//                             type="tel"
//                             inputMode="numeric"
//                             autoComplete="tel-national"
//                             placeholder={t("tenDigitMobile")}
//                             value={phone}
//                             maxLength={10}
//                             disabled={loading}
//                             onChange={(e) =>
//                               setPhone(
//                                 e.target.value.replace(/\D/g, "").slice(0, 10)
//                               )
//                             }
//                           />
//                         </div>

//                         <div id="recaptcha-container" />

//                         <button
//                           id="login-submit-button"
//                           type="button"
//                           className="primaryButton"
//                           disabled={loading || phone.length !== 10}
//                           onClick={sendOtp}
//                         >
//                           {loading
//                             ? t("sendingOtp")
//                             : t("continue")}
//                         </button>
//                       </>
//                     ) : (
//                       <>
//                         <label htmlFor="login-otp">
//                           {t("enterSixDigitOtp")}
//                         </label>

//                         <input
//                           id="login-otp"
//                           className="otpInput"
//                           type="text"
//                           inputMode="numeric"
//                           autoComplete="one-time-code"
//                           placeholder="••••••"
//                           value={otp}
//                           maxLength={6}
//                           onChange={(e) =>
//                             setOtp(
//                               e.target.value.replace(/\D/g, "").slice(0, 6)
//                             )
//                           }
//                         />

//                         <button
//                           type="button"
//                           className="primaryButton"
//                           disabled={loading || otp.length !== 6}
//                           onClick={verifyOtp}
//                         >
//                           {loading
//                             ? t("verifying")
//                             : t("verifyContinue")}
//                         </button>

//                         <button
//                           type="button"
//                           className="textButton"
//                           onClick={() => {
//                             setConfirmation(null);
//                             setOtp("");
//                             setError("");
//                           }}
//                         >
//                           {t("changeMobileNumber")}
//                         </button>
//                       </>
//                     )}
//                   </div>
//                 )}

//                 {/* Email / Password login */}
//                 {showPasswordLogin && (
//                   <div className="loginForm">
//                     <label htmlFor="login-email">
//                       {t("emailOrMobile")}
//                     </label>

//                     <input
//                       id="login-email"
//                       type="text"
//                       placeholder={t("enterEmailOrMobile")}
//                       value={emailOrMobile}
//                       autoComplete="username"
//                       onChange={(e) => setEmailOrMobile(e.target.value)}
//                     />

//                     <label htmlFor="login-password">
//                       {t("password")}
//                     </label>

//                     <div className="passwordField">
//                       <input
//                         id="login-password"
//                         type={showPassword ? "text" : "password"}
//                         placeholder={t("enterAccountPassword")}
//                         value={password}
//                         autoComplete="current-password"
//                         onChange={(e) => setPassword(e.target.value)}
//                       />

//                       <button
//                         type="button"
//                         className="showPassword"
//                         onClick={() => setShowPassword((prev) => !prev)}
//                       >
//                         {showPassword ? t("hide") : t("show")}
//                       </button>
//                     </div>

//                     <button
//                       type="button"
//                       className="primaryButton"
//                       disabled={
//                         loading ||
//                         !emailOrMobile.trim() ||
//                         !password
//                       }
//                       onClick={loginWithEmail}
//                     >
//                       {loading
//                         ? t("signingIn")
//                         : t("signInButton")}
//                     </button>
//                   </div>
//                 )}

//                 {/* Alternative login */}
//                 <div className="alternative">
//                   <div className="separator">
//                     <span />
//                     <small>{t("or")}</small>
//                     <span />
//                   </div>

//                   <button
//                     type="button"
//                     className="alternativeButton"
//                     onClick={() => {
//                       setShowPasswordLogin((prev) => !prev);
//                       setError("");
//                     }}
//                   >
//                     {showPasswordLogin
//                       ? t("backToMobileOtp")
//                       : t("signInWithEmailPassword")}
//                   </button>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <h1>Partner plans</h1>

//                 <p className="lead">
//                   Joining fees are collected only from <strong>Rentals, Packers &amp; Movers, and Logistics companies</strong>. Individual ride and parcel riders join for free.
//                 </p>

//                 <div className="plansGrid">
//                   {PARTNER_PLANS.map((plan) => (
//                     <div
//                       key={plan.id}
//                       className={`planItem${plan.paid ? " paid" : " free"}`}
//                     >
//                       <div>
//                         <strong>{plan.name}</strong>
//                         <small>{plan.tag}</small>
//                       </div>
//                       <span className={`planFee${plan.paid ? "" : " freeBadge"}`}>
//                         {plan.fee}
//                       </span>
//                     </div>
//                   ))}
//                 </div>

//                 <p className="planNote">
//                   Sign in with your mobile number to complete onboarding. Applicable fees are collected securely via Razorpay only after company account selection.
//                 </p>

//                 <button
//                   type="button"
//                   className="primaryButton"
//                   onClick={() => setActiveTab("auth")}
//                 >
//                   Continue to sign in
//                 </button>
//               </>
//             )}

//             <footer className="legalFooter" aria-label="Policies and support">
//               <p className="legalName">Legal name: JU ONE</p>
//               <p className="legalMeta">
//                 No.4, Building No:13-6-759, Bus Stop Road, K Layout, Tirupati, Andhra Pradesh 517501
//               </p>
//               <p className="legalMeta">
//                 Email: juone.india@gmail.com · Phone: +91 9701289900
//               </p>
//               <div className="legalLinks">
//                 {LEGAL_LINKS.map((link) => (
//                   <Link key={link.href} href={link.href}>
//                     {link.label}
//                   </Link>
//                 ))}
//               </div>
//               <p className="copy">© 2026 JU ONE. All rights reserved.</p>
//             </footer>
//           </div>
//         </section>
//       </div>

//       <style jsx>{`
//         .login {
//           position: fixed;
//           inset: 0;
//           z-index: 100;
//           width: 100%;
//           min-height: 100vh;
//           min-height: 100dvh;
//           overflow-x: hidden;
//           overflow-y: auto;
//           box-sizing: border-box;
//           color: #07152d;
//           font-family: Inter, Poppins, Arial, Helvetica, sans-serif;
//           background:
//             radial-gradient(
//               circle at 5% 8%,
//               rgba(244, 119, 25, 0.45),
//               transparent 32%
//             ),
//             radial-gradient(
//               circle at 95% 95%,
//               rgba(10, 92, 255, 0.4),
//               transparent 40%
//             ),
//             #07152d;
//         }

//         .login :global(.langBtn) {
//           position: fixed;
//           top: 22px;
//           right: 32px;
//           z-index: 99999;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           gap: 10px;
//           width: max-content;
//           min-height: 44px;
//           padding: 0 20px;
//           border: 1px solid rgba(255, 255, 255, 0.3);
//           border-radius: 999px;
//           background: rgba(255, 255, 255, 0.12);
//           color: #ffffff;
//           font-size: 14px;
//           font-weight: 600;
//           text-decoration: none;
//           backdrop-filter: blur(12px);
//           -webkit-backdrop-filter: blur(12px);
//           box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
//         }

//         .login :global(.langArrow) {
//           color: #f97316;
//         }

//         .shell {
//           position: relative;
//           z-index: 1;
//           display: grid;
//           grid-template-columns: minmax(0, 1fr) minmax(360px, 420px);
//           align-items: center;
//           justify-content: center;
//           gap: clamp(30px, 5vw, 70px);
//           width: 100%;
//           max-width: 1160px;
//           min-height: 100vh;
//           min-height: 100dvh;
//           margin: 0 auto;
//           padding: 75px 32px 24px;
//           box-sizing: border-box;
//         }

//         .hero {
//           position: relative;
//           display: flex;
//           flex-direction: column;
//           justify-content: center;
//           align-self: stretch;
//           min-width: 0;
//           padding: 30px 0 100px;
//           color: #fff;
//         }

//         .heroLogo {
//           display: block;
//           width: 290px;
//           max-width: 85%;
//           height: auto;
//           margin: 0 0 36px;
//           object-fit: contain;
//           mix-blend-mode: screen;
//           background: transparent;
//         }

//         .hero h2 {
//           margin: 0 0 20px;
//           color: #fff;
//           font-size: 32px;
//           font-weight: 800;
//           line-height: 1.2;
//         }

//         .hero h3 {
//           margin: 0 0 28px;
//           color: #e8eef8;
//           font-size: 24px;
//           font-weight: 500;
//           line-height: 1.4;
//         }

//         .features {
//           display: flex;
//           flex-direction: column;
//           gap: 16px;
//           margin: 0;
//           padding: 0;
//           list-style: none;
//         }

//         .features li {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           color: #e8eef8;
//           font-size: 14px;
//           line-height: 1.5;
//         }

//         .features li span {
//           display: grid;
//           width: 24px;
//           height: 24px;
//           flex: 0 0 24px;
//           place-items: center;
//           border-radius: 50%;
//           background: #f47719;
//           color: #fff;
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .illustration {
//           position: absolute;
//           right: 0;
//           bottom: 12px;
//           width: 150px;
//           opacity: 0.55;
//         }

//         .panel {
//           display: grid;
//           place-items: center;
//           width: 100%;
//           min-width: 0;
//           padding: 20px 0;
//           box-sizing: border-box;
//         }

//         .card {
//           width: 100%;
//           max-width: 420px;
//           min-width: 0;
//           box-sizing: border-box;
//           padding: 28px 26px 24px;
//           border: 1px solid #efe7df;
//           border-radius: 20px;
//           background: #fff;
//           box-shadow: 0 16px 40px rgba(7, 21, 45, 0.12);
//         }

//         .brand {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           gap: 8px;
//           margin-bottom: 18px;
//         }

//         .cardLogo {
//           display: block;
//           width: 78px;
//           height: 78px;
//           border-radius: 20px;
//           object-fit: cover;
//           box-shadow: 0 8px 20px rgba(7, 21, 45, 0.2);
//         }

//         .brandText {
//           color: #07152d;
//           font-size: 14px;
//           font-weight: 700;
//         }

//         .tabRow {
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           margin: 0 0 14px;
//         }

//         .tabPill {
//           display: inline-block;
//           padding: 5px 13px;
//           border: 1px solid #e2e8f0;
//           border-radius: 999px;
//           background: #f8fafc;
//           color: #64748b;
//           font: inherit;
//           font-size: 12px;
//           font-weight: 700;
//           letter-spacing: 0.04em;
//           text-transform: uppercase;
//           cursor: pointer;
//         }

//         .tabPill.active {
//           border-color: #fcd9b8;
//           background: #fff1e6;
//           color: #d96510;
//         }

//         h1 {
//           margin: 0;
//           color: #07152d;
//           font-size: 29px;
//           font-weight: 800;
//           line-height: 1.2;
//           letter-spacing: -0.02em;
//         }

//         .lead {
//           margin: 8px 0 20px;
//           color: #64748b;
//           font-size: 13px;
//           line-height: 1.5;
//         }

//         .loginForm {
//           display: flex;
//           flex-direction: column;
//           gap: 10px;
//           width: 100%;
//         }

//         label {
//           display: block;
//           color: #07152d;
//           font-size: 13px;
//           font-weight: 700;
//         }

//         .phone {
//           display: flex;
//           overflow: hidden;
//           width: 100%;
//           min-height: 50px;
//           border: 1px solid #e2e8f0;
//           border-radius: 12px;
//           background: #fff;
//           box-sizing: border-box;
//         }

//         .phone:focus-within {
//           border-color: #f47719;
//           box-shadow: 0 0 0 3px rgba(244, 119, 25, 0.18);
//         }

//         .phone span {
//           display: grid;
//           flex: 0 0 auto;
//           place-items: center;
//           padding: 0 14px;
//           border-right: 1px solid #e2e8f0;
//           background: #f8fafc;
//           color: #07152d;
//           font-size: 14px;
//           font-weight: 700;
//         }

//         .phone input {
//           border: 0;
//           border-radius: 0;
//         }

//         input {
//           width: 100%;
//           min-width: 0;
//           min-height: 50px;
//           padding: 12px;
//           border: 1px solid #e2e8f0;
//           border-radius: 12px;
//           outline: none;
//           background: #fff;
//           color: #07152d;
//           font: inherit;
//           font-size: 14px;
//           box-sizing: border-box;
//         }

//         input:focus {
//           border-color: #f47719;
//           box-shadow: 0 0 0 3px rgba(244, 119, 25, 0.18);
//         }

//         .otpInput {
//           letter-spacing: 0.35em;
//           text-align: center;
//           font-size: 18px;
//           font-weight: 700;
//         }

//         .passwordField {
//           position: relative;
//           display: flex;
//           align-items: center;
//         }

//         .passwordField input {
//           padding-right: 68px;
//         }

//         .showPassword {
//           position: absolute;
//           right: 12px;
//           padding: 4px 6px;
//           border: 0;
//           background: transparent;
//           color: #d96510;
//           font-size: 12px;
//           font-weight: 700;
//           cursor: pointer;
//         }

//         .message {
//           margin: 0 0 12px;
//           padding: 10px 12px;
//           border-radius: 10px;
//           font-size: 13px;
//           line-height: 1.45;
//         }

//         .error {
//           background: #fef2f2;
//           color: #b91c1c;
//         }

//         .primaryButton {
//           width: 100%;
//           min-height: 50px;
//           margin-top: 6px;
//           padding: 13px 16px;
//           border: 0;
//           border-radius: 12px;
//           background: linear-gradient(135deg, #ff8a00, #f4601a);
//           color: #fff;
//           font: inherit;
//           font-size: 15px;
//           font-weight: 700;
//           cursor: pointer;
//           box-shadow: 0 8px 18px rgba(244, 119, 25, 0.3);
//         }

//         .primaryButton:disabled {
//           opacity: 0.6;
//           cursor: not-allowed;
//         }

//         .textButton {
//           margin-top: 4px;
//           padding: 4px;
//           border: 0;
//           background: transparent;
//           color: #d96510;
//           font-size: 13px;
//           font-weight: 700;
//           cursor: pointer;
//         }

//         .alternative {
//           margin-top: 18px;
//         }

//         .separator {
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           margin-bottom: 12px;
//           color: #94a3b8;
//           font-size: 12px;
//           text-transform: uppercase;
//         }

//         .separator span {
//           flex: 1;
//           height: 1px;
//           background: #e2e8f0;
//         }

//         .alternativeButton {
//           width: 100%;
//           min-height: 44px;
//           padding: 10px 14px;
//           border: 1px solid #fed7aa;
//           border-radius: 12px;
//           background: #fff7ed;
//           color: #d96510;
//           font: inherit;
//           font-size: 13px;
//           font-weight: 700;
//           cursor: pointer;
//         }

//         .plansGrid {
//           display: grid;
//           grid-template-columns: 1fr;
//           gap: 10px;
//           margin-bottom: 12px;
//         }

//         .planItem {
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           gap: 10px;
//           padding: 12px 14px;
//           border: 1px solid #e2e8f0;
//           border-radius: 12px;
//           background: #fffaf5;
//         }

//         .planItem.free {
//           background: #f0fdf4;
//           border-color: #bbf7d0;
//         }

//         .planItem strong {
//           display: block;
//           color: #07152d;
//           font-size: 13px;
//         }

//         .planItem small {
//           display: block;
//           color: #64748b;
//           font-size: 11.5px;
//         }

//         .planFee {
//           flex: 0 0 auto;
//           padding: 4px 10px;
//           border-radius: 999px;
//           background: #d96510;
//           color: #ffffff;
//           font-size: 11.5px;
//           font-weight: 700;
//         }

//         .planFee.freeBadge {
//           background: #16a34a;
//         }

//         .planNote {
//           margin: 0 0 12px;
//           color: #64748b;
//           font-size: 11.5px;
//           line-height: 1.45;
//         }

//         .legalFooter {
//           margin-top: 20px;
//           padding-top: 16px;
//           border-top: 1px solid #f1f5f9;
//           text-align: center;
//         }

//         .legalName {
//           margin: 0 0 6px;
//           color: #07152d;
//           font-size: 13px;
//           font-weight: 800;
//         }

//         .legalMeta {
//           margin: 0 0 4px;
//           color: #64748b;
//           font-size: 11px;
//           line-height: 1.45;
//         }

//         .legalLinks {
//           display: flex;
//           flex-wrap: wrap;
//           justify-content: center;
//           gap: 6px 14px;
//           margin-top: 10px;
//         }

//         .legalFooter :global(a) {
//           color: #d96510;
//           font-size: 12px;
//           font-weight: 600;
//           text-decoration: none;
//           transition: color 0.2s ease;
//         }

//         .legalFooter :global(a:hover) {
//           color: #f4601a;
//           text-decoration: underline;
//         }

//         .copy {
//           margin: 10px 0 0;
//           color: #94a3b8;
//           font-size: 11px;
//         }

//         @media (max-width: 900px) {
//           .login {
//             background: #fff9f3;
//           }

//           .login :global(.langBtn) {
//             top: 14px;
//             right: 16px;
//             min-height: 40px;
//             padding: 0 16px;
//             border: 1px solid #fed7aa;
//             background: #ffffff;
//             color: #07152d;
//             backdrop-filter: none;
//             -webkit-backdrop-filter: none;
//             box-shadow: 0 4px 12px rgba(7, 21, 45, 0.1);
//           }

//           .shell {
//             display: block;
//             padding: 68px 16px 24px;
//           }

//           .hero {
//             display: none;
//           }

//           .panel {
//             padding: 0;
//           }

//           .card {
//             max-width: 480px;
//             padding: 12px 4px 16px;
//             border: 0;
//             background: transparent;
//             box-shadow: none;
//           }

//           .legalFooter {
//             border-top-color: #f1e3d6;
//           }
//         }
//       `}</style>
//     </main>
//   );
// }



"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useLanguage } from "@/i18n/LanguageContext";

const LOGO_SRC = "/logo.png";
const WORDMARK_SRC = "/logo__wordmark.png";

const LEGAL_LINKS = [
  { label: "About Us", href: "https://juone.in/about-us" },
  { label: "Contact Us", href: "https://juone.in/contact-us" },
  { label: "Privacy Policy", href: "https://juone.in/privacy-policy" },
  {
    label: "Terms & Conditions",
    href: "https://juone.in/terms-and-conditions",
  },
  {
    label: "Refund Policy",
    href: "https://juone.in/terms-and-conditions",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { t, language, languages } = useLanguage();

  const currentLangMeta = languages.find((l) => l.code === language);

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");

  const [confirmation, setConfirmation] = useState<{
    confirm: (code: string) => Promise<unknown>;
  } | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recaptchaRef = useRef<RecaptchaVerifier | null>(null);

  const isVerifying = confirmation !== null;

  const resetRecaptcha = () => {
    const verifier = recaptchaRef.current;
    recaptchaRef.current = null;

    if (verifier) {
      try {
        verifier.clear();
      } catch (err) {
        console.warn("Could not clear reCAPTCHA:", err);
      }
    }
  };

  const mapAuthError = (code: string, fallback: string): string => {
    if (
      code.includes("referer") ||
      fallback.toLowerCase().includes("referer")
    ) {
      const origin =
        typeof window !== "undefined"
          ? window.location.origin
          : "this domain";

      return t("blockedWebsiteRequest", { origin });
    }

    switch (code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
      case "auth/user-not-found":
      case "auth/invalid-email":
        return t("wrongCredentials");

      case "auth/too-many-requests":
        return t("tooManyAttempts");

      case "auth/user-disabled":
        return t("accountDisabled");

      case "auth/invalid-phone-number":
        return t("invalidMobileNumber");

      case "auth/invalid-verification-code":
        return t("invalidOtp");

      default:
        return fallback;
    }
  };

  // Send OTP
  const sendOtp = async () => {
    setLoading(true);
    setError("");

    try {
      const container = document.getElementById("recaptcha-container");

      if (!container) {
        throw new Error(t("recaptchaContainerMissing"));
      }

      if (!recaptchaRef.current) {
        recaptchaRef.current = new RecaptchaVerifier(
          auth,
          "recaptcha-container",
          {
            size: "invisible",
          }
        );
      }

      let formatted = phone.replace(/\D/g, "");

      if (formatted.length === 10) {
        formatted = `+91${formatted}`;
      } else if (!formatted.startsWith("+")) {
        formatted = `+${formatted}`;
      }

      const conf = await signInWithPhoneNumber(
        auth,
        formatted,
        recaptchaRef.current
      );

      setConfirmation(conf);
    } catch (err: unknown) {
      console.error(err);
      resetRecaptcha();

      const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code: string }).code)
          : "";

      const message =
        err instanceof Error ? err.message : t("failedToSendOtp");

      setError(mapAuthError(code, message));
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async () => {
    if (!confirmation) return;

    setLoading(true);
    setError("");

    try {
      await confirmation.confirm(otp);
      router.replace("/gate");
    } catch (err: unknown) {
      console.error(err);

      const code =
        err && typeof err === "object" && "code" in err
          ? String((err as { code: string }).code)
          : "";

      const message =
        err instanceof Error
          ? err.message
          : t("invalidVerificationCode");

      setError(mapAuthError(code, message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login">
      {/* Language selector */}
      <Link href="/language?returnTo=/login" className="langBtn">
        <span>🌐</span>
        <span className="langName">
          {currentLangMeta?.native || "English"}
        </span>
        <span className="langArrow">⌄</span>
      </Link>

      <div className="shell">
        {/* LEFT: Captain branding */}
        <section className="hero">
          <img
            src={WORDMARK_SRC}
            alt={t("splashTitle")}
            className="heroLogo"
          />

          <h2>{t("partnerPortal")}</h2>

          <h3>{t("yourJourney")}</h3>

          <ul className="features">
            <li>
              <span>✓</span>
              {t("manageServicesAvailability")}
            </li>

            <li>
              <span>✓</span>
              {t("trackOrdersRidesEarnings")}
            </li>

            <li>
              <span>✓</span>
              {t("growWithJuOne")}
            </li>
          </ul>

          <svg
            className="illustration"
            viewBox="0 0 200 150"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M20 40h160l12 30H8l12-30Z"
              fill="#fff"
              fillOpacity=".25"
            />

            <rect
              x="22"
              y="70"
              width="156"
              height="75"
              fill="#fff"
              fillOpacity=".18"
            />

            <rect
              x="40"
              y="90"
              width="50"
              height="55"
              fill="#fff"
              fillOpacity=".22"
            />

            <rect
              x="105"
              y="90"
              width="55"
              height="35"
              fill="#fff"
              fillOpacity=".22"
            />
          </svg>
        </section>

        {/* RIGHT: Login card */}
        <section className="panel">
          <div className="card">
            {/* Logo and Partner Portal */}
            <header className="brand">
              <img
                src={LOGO_SRC}
                alt={t("splashTitle")}
                className="cardLogo"
              />

              <span className="brandText">
                {t("partnerPortal")}
              </span>
            </header>

            {/* SIGN IN TAB - Partner Plans removed */}
            <div className="tabRow" role="tablist" aria-label="Login">
              <button
                type="button"
                role="tab"
                aria-selected="true"
                className="tabPill active"
              >
                {t("signIn")}
              </button>
            </div>

            {/* Login content */}
            <h1>
              {isVerifying
                ? t("verifyYourNumber")
                : t("welcomeBack")}
            </h1>

            <p className="lead">
              {isVerifying
                ? t("verificationCodeSent", {
                    phone: `+91 ${phone}`,
                  })
                : t("loginDescription")}
            </p>

            {error && (
              <p className="message error" role="alert">
                ⚠️ {error}
              </p>
            )}

            {/* Mobile OTP Login */}
            <div className="loginForm">
              {!isVerifying ? (
                <>
                  <label htmlFor="login-phone">
                    {t("mobileNumberLabel")}
                  </label>

                  <div className="phone">
                    <span>+91</span>

                    <input
                      id="login-phone"
                      name="phone"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      placeholder={t("tenDigitMobile")}
                      value={phone}
                      maxLength={10}
                      disabled={loading}
                      onChange={(e) =>
                        setPhone(
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, 10)
                        )
                      }
                    />
                  </div>

                  <div id="recaptcha-container" />

                  <button
                    id="login-submit-button"
                    type="button"
                    className="primaryButton"
                    disabled={loading || phone.length !== 10}
                    onClick={sendOtp}
                  >
                    {loading
                      ? t("sendingOtp")
                      : t("continue")}
                  </button>
                </>
              ) : (
                <>
                  <label htmlFor="login-otp">
                    {t("enterSixDigitOtp")}
                  </label>

                  <input
                    id="login-otp"
                    className="otpInput"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    placeholder="••••••"
                    value={otp}
                    maxLength={6}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6)
                      )
                    }
                  />

                  <button
                    type="button"
                    className="primaryButton"
                    disabled={loading || otp.length !== 6}
                    onClick={verifyOtp}
                  >
                    {loading
                      ? t("verifying")
                      : t("verifyContinue")}
                  </button>

                  <button
                    type="button"
                    className="textButton"
                    onClick={() => {
                      setConfirmation(null);
                      setOtp("");
                      setError("");
                    }}
                  >
                    {t("changeMobileNumber")}
                  </button>
                </>
              )}
            </div>

            {/* Footer */}
            <footer
              className="legalFooter"
              aria-label="Policies and support"
            >
              <p className="legalName">JU ONE</p>

              <p className="legalMeta">
                Email: support@juone.in · Phone: 1800 889 8978
              </p>

              <div className="legalLinks">
                {LEGAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <p className="copy">
                © 2026 JU ONE. All rights reserved.
              </p>
            </footer>
          </div>
        </section>
      </div>

      <style jsx>{`
        .login {
          position: fixed;
          inset: 0;
          z-index: 100;
          width: 100%;
          min-height: 100vh;
          min-height: 100dvh;
          overflow-x: hidden;
          overflow-y: auto;
          box-sizing: border-box;
          color: #07152d;
          font-family: Inter, Poppins, Arial, Helvetica, sans-serif;
          background:
            radial-gradient(
              circle at 5% 8%,
              rgba(244, 119, 25, 0.45),
              transparent 32%
            ),
            radial-gradient(
              circle at 95% 95%,
              rgba(10, 92, 255, 0.4),
              transparent 40%
            ),
            #07152d;
        }

        .login :global(.langBtn) {
          position: fixed;
          top: 22px;
          right: 32px;
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: max-content;
          min-height: 44px;
          padding: 0 20px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.12);
          color: #ffffff;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.12);
        }

        .login :global(.langArrow) {
          color: #f97316;
        }

        .shell {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(360px, 420px);
          align-items: center;
          justify-content: center;
          gap: clamp(30px, 5vw, 70px);
          width: 100%;
          max-width: 1160px;
          min-height: 100vh;
          min-height: 100dvh;
          margin: 0 auto;
          padding: 75px 32px 24px;
          box-sizing: border-box;
        }

        .hero {
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-self: stretch;
          min-width: 0;
          padding: 30px 0 100px;
          color: #fff;
        }

        .heroLogo {
          display: block;
          width: 290px;
          max-width: 85%;
          height: auto;
          margin: 0 0 36px;
          object-fit: contain;
          mix-blend-mode: screen;
          background: transparent;
        }

        .hero h2 {
          margin: 0 0 20px;
          color: #fff;
          font-size: 32px;
          font-weight: 800;
          line-height: 1.2;
        }

        .hero h3 {
          margin: 0 0 28px;
          color: #e8eef8;
          font-size: 24px;
          font-weight: 500;
          line-height: 1.4;
        }

        .features {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .features li {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e8eef8;
          font-size: 14px;
          line-height: 1.5;
        }

        .features li span {
          display: grid;
          width: 24px;
          height: 24px;
          flex: 0 0 24px;
          place-items: center;
          border-radius: 50%;
          background: #f47719;
          color: #fff;
          font-size: 13px;
          font-weight: 800;
        }

        .illustration {
          position: absolute;
          right: 0;
          bottom: 12px;
          width: 150px;
          opacity: 0.55;
        }

        .panel {
          display: grid;
          place-items: center;
          width: 100%;
          min-width: 0;
          padding: 20px 0;
          box-sizing: border-box;
        }

        .card {
          width: 100%;
          max-width: 420px;
          min-width: 0;
          box-sizing: border-box;
          padding: 28px 26px 24px;
          border: 1px solid #efe7df;
          border-radius: 20px;
          background: #fff;
          box-shadow: 0 16px 40px rgba(7, 21, 45, 0.12);
        }

        .brand {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-bottom: 18px;
        }

        .cardLogo {
          display: block;
          width: 78px;
          height: 78px;
          border-radius: 20px;
          object-fit: cover;
          box-shadow: 0 8px 20px rgba(7, 21, 45, 0.2);
        }

        .brandText {
          color: #07152d;
          font-size: 14px;
          font-weight: 700;
        }

        /* SIGN IN pill */
        .tabRow {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 14px;
        }

        .tabPill {
          display: inline-block;
          padding: 8px 18px;
          border: 1px solid #fcd9b8;
          border-radius: 999px;
          background: #fff1e6;
          color: #d96510;
          font: inherit;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          cursor: default;
        }

        .tabPill.active {
          border-color: #fcd9b8;
          background: #fff1e6;
          color: #d96510;
        }

        h1 {
          margin: 0;
          color: #07152d;
          font-size: 29px;
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -0.02em;
        }

        .lead {
          margin: 8px 0 20px;
          color: #64748b;
          font-size: 13px;
          line-height: 1.5;
        }

        .loginForm {
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
        }

        label {
          display: block;
          color: #07152d;
          font-size: 13px;
          font-weight: 700;
        }

        .phone {
          display: flex;
          overflow: hidden;
          width: 100%;
          min-height: 50px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          background: #fff;
          box-sizing: border-box;
        }

        .phone:focus-within {
          border-color: #f47719;
          box-shadow: 0 0 0 3px rgba(244, 119, 25, 0.18);
        }

        .phone span {
          display: grid;
          flex: 0 0 auto;
          place-items: center;
          padding: 0 14px;
          border-right: 1px solid #e2e8f0;
          background: #f8fafc;
          color: #07152d;
          font-size: 14px;
          font-weight: 700;
        }

        .phone input {
          border: 0;
          border-radius: 0;
        }

        input {
          width: 100%;
          min-width: 0;
          min-height: 50px;
          padding: 12px;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          outline: none;
          background: #fff;
          color: #07152d;
          font: inherit;
          font-size: 14px;
          box-sizing: border-box;
        }

        input:focus {
          border-color: #f47719;
          box-shadow: 0 0 0 3px rgba(244, 119, 25, 0.18);
        }

        .otpInput {
          letter-spacing: 0.35em;
          text-align: center;
          font-size: 18px;
          font-weight: 700;
        }

        .message {
          margin: 0 0 12px;
          padding: 10px 12px;
          border-radius: 10px;
          font-size: 13px;
          line-height: 1.45;
        }

        .error {
          background: #fef2f2;
          color: #b91c1c;
        }

        .primaryButton {
          width: 100%;
          min-height: 50px;
          margin-top: 6px;
          padding: 13px 16px;
          border: 0;
          border-radius: 12px;
          background: linear-gradient(135deg, #ff8a00, #f4601a);
          color: #fff;
          font: inherit;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          box-shadow: 0 8px 18px rgba(244, 119, 25, 0.3);
        }

        .primaryButton:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .textButton {
          margin-top: 4px;
          padding: 4px;
          border: 0;
          background: transparent;
          color: #d96510;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
        }

        /* Footer */
        .legalFooter {
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid #f1f5f9;
          text-align: center;
        }

        .legalName {
          margin: 0 0 6px;
          color: #07152d;
          font-size: 13px;
          font-weight: 800;
        }

        .legalMeta {
          margin: 0 0 4px;
          color: #64748b;
          font-size: 11px;
          line-height: 1.45;
        }

        .legalLinks {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 6px 14px;
          margin-top: 10px;
        }

        .legalFooter :global(a) {
          color: #d96510;
          font-size: 12px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .legalFooter :global(a:hover) {
          color: #f4601a;
          text-decoration: underline;
        }

        .copy {
          margin: 10px 0 0;
          color: #94a3b8;
          font-size: 11px;
        }

        @media (max-width: 900px) {
          .login {
            background: #fff9f3;
          }

          .login :global(.langBtn) {
            top: 14px;
            right: 16px;
            min-height: 40px;
            padding: 0 16px;
            border: 1px solid #fed7aa;
            background: #ffffff;
            color: #07152d;
            backdrop-filter: none;
            -webkit-backdrop-filter: none;
            box-shadow: 0 4px 12px rgba(7, 21, 45, 0.1);
          }

          .shell {
            display: block;
            padding: 68px 16px 24px;
          }

          .hero {
            display: none;
          }

          .panel {
            padding: 0;
          }

          .card {
            max-width: 480px;
            padding: 12px 4px 16px;
            border: 0;
            background: transparent;
            box-shadow: none;
          }

          .legalFooter {
            border-top-color: #f1e3d6;
          }
        }
      `}</style>
    </main>
  );
}
