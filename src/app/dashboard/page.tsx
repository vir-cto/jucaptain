



// // // // // "use client";

// // // // // import dynamic from "next/dynamic";
// // // // // import {
// // // // //   useCallback,
// // // // //   useEffect,
// // // // //   useState,
// // // // // } from "react";
// // // // // import { useRouter } from "next/navigation";
// // // // // import {
// // // // //   onAuthStateChanged,
// // // // //   signOut,
// // // // //   type User,
// // // // // } from "firebase/auth";
// // // // // import { doc, onSnapshot } from "firebase/firestore";
// // // // // import { getFunctions, httpsCallable } from "firebase/functions";

// // // // // import { app, auth, db } from "@/lib/firebase";
// // // // // import type { CaptainLocation } from "@/components/map/CaptainMapView";

// // // // // const CaptainMapView = dynamic(
// // // // //   () => import("@/components/map/CaptainMapView"),
// // // // //   {
// // // // //     ssr: false,
// // // // //     loading: () => (
// // // // //       <div className="flex h-full min-h-[300px] items-center justify-center bg-gray-100 text-sm text-gray-500">
// // // // //         Loading map...
// // // // //       </div>
// // // // //     ),
// // // // //   }
// // // // // );

// // // // // type Tab = "home" | "wallet" | "inbox" | "profile";
// // // // // type OnlineStatus = "ONLINE" | "OFFLINE";

// // // // // type CaptainRecord = {
// // // // //   uid?: string;
// // // // //   name?: string;
// // // // //   fullName?: string;
// // // // //   verificationStatus?: string;
// // // // //   accountBlockStatus?: string;
// // // // //   onlineStatus?: string;
// // // // //   availabilityStatus?: string;
// // // // // };

// // // // // type SetOnlineStatusRequest = {
// // // // //   onlineStatus: OnlineStatus;
// // // // // };

// // // // // type SetOnlineStatusResponse = {
// // // // //   success: boolean;
// // // // //   captainId: string;
// // // // //   onlineStatus: OnlineStatus;
// // // // // };

// // // // // const functions = getFunctions(app, "asia-south1");

// // // // // const setCaptainOnlineStatus = httpsCallable<
// // // // //   SetOnlineStatusRequest,
// // // // //   SetOnlineStatusResponse
// // // // // >(functions, "setCaptainOnlineStatus");

// // // // // function isCaptainBlocked(captain: CaptainRecord): boolean {
// // // // //   return [
// // // // //     "BLOCKED",
// // // // //     "BLOCKED_DUE",
// // // // //     "SUSPENDED",
// // // // //     "PENDING_VERIFICATION",
// // // // //   ].includes(captain.accountBlockStatus ?? "");
// // // // // }

// // // // // export default function DashboardPage() {
// // // // //   const router = useRouter();

// // // // //   const [activeTab, setActiveTab] = useState<Tab>("home");
// // // // //   const [currentUser, setCurrentUser] = useState<User | null>(null);
// // // // //   const [captainId, setCaptainId] = useState("");
// // // // //   const [captainName, setCaptainName] = useState("Captain");

// // // // //   const [isOnline, setIsOnline] = useState(false);
// // // // //   const [checkingApproval, setCheckingApproval] = useState(true);
// // // // //   const [isUpdatingOnline, setIsUpdatingOnline] = useState(false);
// // // // //   const [approvalError, setApprovalError] = useState("");
// // // // //   const [onlineError, setOnlineError] = useState("");

// // // // //   const [captainLocation, setCaptainLocation] =
// // // // //     useState<CaptainLocation | null>(null);
// // // // //   const [locationMessage, setLocationMessage] = useState(
// // // // //     "Allow location access to show your position on the map."
// // // // //   );

// // // // //   // Authentication and captain approval
// // // // //   useEffect(() => {
// // // // //     let active = true;
// // // // //     let unsubscribeCaptain: (() => void) | undefined;

// // // // //     const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
// // // // //       unsubscribeCaptain?.();
// // // // //       unsubscribeCaptain = undefined;

// // // // //       if (!active) return;

// // // // //       setCurrentUser(user);
// // // // //       setCaptainId("");
// // // // //       setIsOnline(false);
// // // // //       setApprovalError("");
// // // // //       setOnlineError("");

// // // // //       if (!user) {
// // // // //         setCheckingApproval(false);
// // // // //         router.replace("/");
// // // // //         return;
// // // // //       }

// // // // //       setCheckingApproval(true);

// // // // //       const id = user.uid;
// // // // //       const captainRef = doc(db, "captains", id);

// // // // //       setCaptainId(id);

// // // // //       unsubscribeCaptain = onSnapshot(
// // // // //         captainRef,
// // // // //         (snapshot) => {
// // // // //           if (!active) return;

// // // // //           if (!snapshot.exists()) {
// // // // //             setIsOnline(false);
// // // // //             setCheckingApproval(false);
// // // // //             setApprovalError(
// // // // //               "Your captain record could not be found. Please contact support."
// // // // //             );
// // // // //             return;
// // // // //           }

// // // // //           const captain = snapshot.data() as CaptainRecord;

// // // // //           if (
// // // // //             captain.verificationStatus !== "ACTIVE" ||
// // // // //             isCaptainBlocked(captain)
// // // // //           ) {
// // // // //             setIsOnline(false);
// // // // //             setCheckingApproval(false);
// // // // //             router.replace("/verification");
// // // // //             return;
// // // // //           }

// // // // //           setCaptainName(
// // // // //             user.displayName ||
// // // // //               captain.name ||
// // // // //               captain.fullName ||
// // // // //               "Captain"
// // // // //           );

// // // // //           // Firestore remains the source of truth.
// // // // //           setIsOnline(captain.onlineStatus === "ONLINE");
// // // // //           setApprovalError("");
// // // // //           setCheckingApproval(false);
// // // // //         },
// // // // //         (error) => {
// // // // //           console.error("Captain Firestore listener error:", error);

// // // // //           if (!active) return;

// // // // //           setIsOnline(false);
// // // // //           setCheckingApproval(false);
// // // // //           setApprovalError(
// // // // //             "Unable to verify your account. Check your connection and Firestore permissions."
// // // // //           );
// // // // //         }
// // // // //       );
// // // // //     });

// // // // //     return () => {
// // // // //       active = false;
// // // // //       unsubscribeAuth();
// // // // //       unsubscribeCaptain?.();
// // // // //     };
// // // // //   }, [router]);

// // // // //   // Request browser location only while on the Home tab.
// // // // //   // This displays location; it does not upload it to Firestore.
// // // // //   useEffect(() => {
// // // // //     if (activeTab !== "home") return;

// // // // //     if (!("geolocation" in navigator)) {
// // // // //       setLocationMessage(
// // // // //         "Location is not supported by this browser."
// // // // //       );
// // // // //       return;
// // // // //     }

// // // // //     let active = true;

// // // // //     setLocationMessage("Waiting for location permission...");

// // // // //     const watchId = navigator.geolocation.watchPosition(
// // // // //       (position) => {
// // // // //         if (!active) return;

// // // // //         setCaptainLocation({
// // // // //           latitude: position.coords.latitude,
// // // // //           longitude: position.coords.longitude,
// // // // //           accuracyMeters: position.coords.accuracy,
// // // // //           heading: position.coords.heading ?? undefined,
// // // // //           speedKmh:
// // // // //             position.coords.speed == null
// // // // //               ? undefined
// // // // //               : position.coords.speed * 3.6,
// // // // //         });

// // // // //         setLocationMessage(
// // // // //           `Location accuracy: approximately ${Math.round(
// // // // //             position.coords.accuracy
// // // // //           )} m`
// // // // //         );
// // // // //       },
// // // // //       (error) => {
// // // // //         if (!active) return;

// // // // //         const message =
// // // // //           error.code === error.PERMISSION_DENIED
// // // // //             ? "Location permission denied. Allow location access in your browser settings."
// // // // //             : error.code === error.POSITION_UNAVAILABLE
// // // // //               ? "Your current location is unavailable."
// // // // //               : "Location request timed out. Please try again.";

// // // // //         setLocationMessage(message);
// // // // //       },
// // // // //       {
// // // // //         enableHighAccuracy: true,
// // // // //         maximumAge: 10000,
// // // // //         timeout: 20000,
// // // // //       }
// // // // //     );

// // // // //     return () => {
// // // // //       active = false;
// // // // //       navigator.geolocation.clearWatch(watchId);
// // // // //     };
// // // // //   }, [activeTab]);

// // // // //   const toggleOnlineStatus = useCallback(async () => {
// // // // //     if (!currentUser || !captainId || isUpdatingOnline) return;

// // // // //     setIsUpdatingOnline(true);
// // // // //     setOnlineError("");

// // // // //     try {
// // // // //       const nextStatus: OnlineStatus = isOnline
// // // // //         ? "OFFLINE"
// // // // //         : "ONLINE";

// // // // //       // The backend validates approval and eligibility.
// // // // //       // Firestore listener updates the UI after the server saves.
// // // // //       await setCaptainOnlineStatus({
// // // // //         onlineStatus: nextStatus,
// // // // //       });
// // // // //     } catch (error) {
// // // // //       console.error("Failed to update online status:", error);

// // // // //       const code =
// // // // //         typeof error === "object" &&
// // // // //         error !== null &&
// // // // //         "code" in error
// // // // //           ? String(error.code)
// // // // //           : "";

// // // // //       if (code.includes("functions/not-found")) {
// // // // //         setOnlineError(
// // // // //           "The online-status backend function has not been deployed."
// // // // //         );
// // // // //       } else if (code.includes("permission-denied")) {
// // // // //         setOnlineError(
// // // // //           "Your account is not approved or is not eligible to go online."
// // // // //         );
// // // // //       } else {
// // // // //         setOnlineError(
// // // // //           error instanceof Error
// // // // //             ? error.message
// // // // //             : "Could not update your online status. Please try again."
// // // // //         );
// // // // //       }
// // // // //     } finally {
// // // // //       setIsUpdatingOnline(false);
// // // // //     }
// // // // //   }, [currentUser, captainId, isOnline, isUpdatingOnline]);

// // // // //   const handleLogout = async () => {
// // // // //     try {
// // // // //       await signOut(auth);
// // // // //       router.replace("/");
// // // // //     } catch (error) {
// // // // //       console.error("Logout failed:", error);
// // // // //       setApprovalError("Unable to log out. Please try again.");
// // // // //     }
// // // // //   };

// // // // //   if (checkingApproval) {
// // // // //     return (
// // // // //       <main className="flex min-h-screen items-center justify-center bg-gray-50">
// // // // //         <div className="text-center">
// // // // //           <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
// // // // //           <h1 className="text-lg font-bold text-gray-900">
// // // // //             Checking your account
// // // // //           </h1>
// // // // //           <p className="mt-2 text-sm text-gray-500">
// // // // //             Verifying your captain approval status...
// // // // //           </p>
// // // // //         </div>
// // // // //       </main>
// // // // //     );
// // // // //   }

// // // // //   if (approvalError) {
// // // // //     return (
// // // // //       <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6 text-center">
// // // // //         <h1 className="text-xl font-bold text-gray-900">
// // // // //           Unable to load dashboard
// // // // //         </h1>

// // // // //         <p className="max-w-md text-sm text-gray-600">
// // // // //           {approvalError}
// // // // //         </p>

// // // // //         <button
// // // // //           type="button"
// // // // //           onClick={() => window.location.reload()}
// // // // //           className="rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white"
// // // // //         >
// // // // //           Try Again
// // // // //         </button>

// // // // //         <button
// // // // //           type="button"
// // // // //           onClick={handleLogout}
// // // // //           className="text-sm font-semibold text-gray-600 underline"
// // // // //         >
// // // // //           Log Out
// // // // //         </button>
// // // // //       </main>
// // // // //     );
// // // // //   }

// // // // //   const initials = captainName
// // // // //     .split(/\s+/)
// // // // //     .slice(0, 2)
// // // // //     .map((part) => part[0] ?? "")
// // // // //     .join("")
// // // // //     .toUpperCase();

// // // // //   return (
// // // // //     <main className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gray-50 font-sans">
// // // // //       {/* Dashboard content */}
// // // // //       <div className="relative z-10 flex-1 overflow-y-auto pb-24">
// // // // //         {activeTab === "home" && (
// // // // //           <div className="flex min-h-full flex-col">
// // // // //             {/* Real map */}
// // // // //             <section className="relative h-[42dvh] min-h-[300px] w-full bg-gray-100">
// // // // //               <CaptainMapView
// // // // //                 captainLocation={captainLocation}
// // // // //                 height="100%"
// // // // //                 zoom={15}
// // // // //                 className="rounded-none border-0 shadow-none"
// // // // //               />

// // // // //               <div className="absolute left-4 top-4 z-[500] rounded-full border border-gray-100 bg-white px-4 py-2 text-sm font-bold shadow-md">
// // // // //                 <span
// // // // //                   className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${
// // // // //                     isOnline ? "bg-green-500" : "bg-gray-400"
// // // // //                   }`}
// // // // //                 />
// // // // //                 {isOnline ? "Online" : "Offline"}
// // // // //               </div>

// // // // //               <button
// // // // //                 type="button"
// // // // //                 onClick={() => setActiveTab("profile")}
// // // // //                 aria-label="Open profile"
// // // // //                 className="absolute right-4 top-4 z-[500] flex h-11 w-11 items-center justify-center rounded-full bg-white text-xl shadow-md"
// // // // //               >
// // // // //                 ☰
// // // // //               </button>

// // // // //               <div className="absolute bottom-3 left-3 right-3 z-[500] rounded-xl bg-white/95 px-3 py-2 text-xs text-gray-600 shadow">
// // // // //                 {locationMessage}
// // // // //               </div>
// // // // //             </section>

// // // // //             {/* Online / offline status card */}
// // // // //             <section className="mx-auto flex w-full max-w-lg flex-1 flex-col rounded-t-[2rem] border-t border-gray-100 bg-white p-6 shadow-lg">
// // // // //               <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

// // // // //               <div className="mb-5 text-center">
// // // // //                 <h2 className="mb-1 text-2xl font-bold text-gray-900">
// // // // //                   {isOnline ? "You're Online" : "You're Offline"}
// // // // //                 </h2>

// // // // //                 <p className="text-sm text-gray-500">
// // // // //                   {isOnline
// // // // //                     ? "You're available for ride requests."
// // // // //                     : "Go online to start receiving rides."}
// // // // //                 </p>
// // // // //               </div>

// // // // //               {isOnline && (
// // // // //                 <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
// // // // //                   <p className="font-bold text-blue-900">
// // // // //                     Ready for ride requests
// // // // //                   </p>
// // // // //                   <p className="mt-1 text-xs text-blue-700">
// // // // //                     Your online status is managed by the server.
// // // // //                   </p>
// // // // //                 </div>
// // // // //               )}

// // // // //               <button
// // // // //                 type="button"
// // // // //                 onClick={toggleOnlineStatus}
// // // // //                 disabled={isUpdatingOnline}
// // // // //                 className={`mb-3 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-lg font-bold shadow-lg transition-all active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${
// // // // //                   isOnline
// // // // //                     ? "border border-red-100 bg-red-50 text-red-600"
// // // // //                     : "bg-[#111827] text-white hover:brightness-110"
// // // // //                 }`}
// // // // //               >
// // // // //                 <span
// // // // //                   className={`h-2.5 w-2.5 rounded-full ${
// // // // //                     isOnline ? "bg-red-500" : "bg-yellow-400"
// // // // //                   }`}
// // // // //                 />

// // // // //                 {isUpdatingOnline
// // // // //                   ? "UPDATING..."
// // // // //                   : isOnline
// // // // //                     ? "GO OFFLINE"
// // // // //                     : "GO ONLINE"}
// // // // //               </button>

// // // // //               {onlineError && (
// // // // //                 <p role="alert" className="mb-4 text-sm text-red-600">
// // // // //                   {onlineError}
// // // // //                 </p>
// // // // //               )}

// // // // //               {/* Do not invent ride records.
// // // // //                   Connect this section to the real ride schema next. */}
// // // // //               <div className="border-t border-gray-100 pt-5">
// // // // //                 <h3 className="mb-3 text-sm font-bold text-gray-900">
// // // // //                   Recent Activity
// // // // //                 </h3>

// // // // //                 <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-4">
// // // // //                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200 text-xl">
// // // // //                     🛵
// // // // //                   </div>

// // // // //                   <div>
// // // // //                     <p className="text-sm font-bold text-gray-900">
// // // // //                       Ride history
// // // // //                     </p>
// // // // //                     <p className="mt-1 text-xs text-gray-500">
// // // // //                       Ride activity will appear here once connected to your
// // // // //                       actual ride records.
// // // // //                     </p>
// // // // //                   </div>
// // // // //                 </div>
// // // // //               </div>
// // // // //             </section>
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Wallet */}
// // // // //         {activeTab === "wallet" && (
// // // // //           <div className="mx-auto min-h-full max-w-lg bg-white p-6">
// // // // //             <h1 className="mb-6 text-2xl font-bold text-gray-900">
// // // // //               Wallet &amp; Earnings
// // // // //             </h1>

// // // // //             <div className="mb-6 rounded-3xl bg-[#111827] p-6 text-white shadow-xl">
// // // // //               <p className="mb-1 text-sm font-medium text-gray-400">
// // // // //                 Today&apos;s Earnings
// // // // //               </p>
// // // // //               <h2 className="mb-6 text-4xl font-black">₹0.00</h2>

// // // // //               <div className="border-t border-gray-700 pt-4">
// // // // //                 <p className="text-xs text-gray-400">
// // // // //                   Earnings data
// // // // //                 </p>
// // // // //                 <p className="mt-1 text-sm">
// // // // //                   Connect your verified earnings records to display totals.
// // // // //                 </p>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div className="rounded-2xl border border-gray-100 bg-gray-50 p-5">
// // // // //               <h3 className="font-bold text-gray-900">Transactions</h3>
// // // // //               <p className="mt-2 text-sm text-gray-500">
// // // // //                 Your wallet transactions will appear here when connected
// // // // //                 to the wallet data source.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Inbox */}
// // // // //         {activeTab === "inbox" && (
// // // // //           <div className="mx-auto min-h-full max-w-lg bg-white p-6">
// // // // //             <h1 className="mb-6 text-2xl font-bold text-gray-900">
// // // // //               Inbox
// // // // //             </h1>

// // // // //             <div className="rounded-2xl border border-gray-100 bg-gray-50 p-4">
// // // // //               <h3 className="font-bold text-gray-900">
// // // // //                 Welcome to JuCaptain
// // // // //               </h3>
// // // // //               <p className="mt-2 text-sm text-gray-600">
// // // // //                 Account and ride notifications will appear here when
// // // // //                 the notification source is connected.
// // // // //               </p>
// // // // //             </div>
// // // // //           </div>
// // // // //         )}

// // // // //         {/* Profile */}
// // // // //         {activeTab === "profile" && (
// // // // //           <div className="mx-auto min-h-full max-w-lg bg-white p-6">
// // // // //             <h1 className="mb-6 text-2xl font-bold text-gray-900">
// // // // //               Profile
// // // // //             </h1>

// // // // //             <div className="mb-8 flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
// // // // //               <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#111827] text-xl font-bold text-white">
// // // // //                 {initials}
// // // // //               </div>

// // // // //               <div className="min-w-0">
// // // // //                 <h2 className="truncate text-lg font-bold text-gray-900">
// // // // //                   {captainName}
// // // // //                 </h2>
// // // // //                 <p className="text-sm text-gray-500">
// // // // //                   JuCaptain account
// // // // //                 </p>
// // // // //                 <span className="mt-1 inline-block rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
// // // // //                   VERIFIED
// // // // //                 </span>
// // // // //               </div>
// // // // //             </div>

// // // // //             <div className="space-y-2">
// // // // //               {[
// // // // //                 "Personal Information",
// // // // //                 "Documents Submitted",
// // // // //                 "Linked Payment Methods",
// // // // //                 "System Preferences",
// // // // //                 "Legal & Privacy Policy",
// // // // //                 "Customer Support",
// // // // //               ].map((item) => (
// // // // //                 <div
// // // // //                   key={item}
// // // // //                   className="flex items-center justify-between rounded-xl bg-gray-50 p-4"
// // // // //                 >
// // // // //                   <span className="text-sm font-semibold text-gray-900">
// // // // //                     {item}
// // // // //                   </span>
// // // // //                   <span className="text-gray-400">›</span>
// // // // //                 </div>
// // // // //               ))}

// // // // //               <button
// // // // //                 type="button"
// // // // //                 onClick={handleLogout}
// // // // //                 className="mt-6 w-full rounded-xl bg-red-50 p-4 font-bold text-red-600 transition-colors hover:bg-red-100"
// // // // //               >
// // // // //                 Log Out
// // // // //               </button>
// // // // //             </div>
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       {/* Preserve the four existing bottom-navigation tabs */}
// // // // //       <nav className="absolute bottom-0 left-0 right-0 z-[1000] border-t border-gray-200 bg-white px-6 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
// // // // //         <div className="mx-auto flex max-w-md items-center justify-between">
// // // // //           {(
// // // // //             [
// // // // //               { id: "home", label: "Home", icon: "⌂" },
// // // // //               { id: "wallet", label: "Wallet", icon: "₹" },
// // // // //               { id: "inbox", label: "Inbox", icon: "✉" },
// // // // //               { id: "profile", label: "Profile", icon: "♙" },
// // // // //             ] as const
// // // // //           ).map((tab) => (
// // // // //             <button
// // // // //               key={tab.id}
// // // // //               type="button"
// // // // //               onClick={() => setActiveTab(tab.id)}
// // // // //               aria-current={activeTab === tab.id ? "page" : undefined}
// // // // //               className="flex w-16 flex-col items-center justify-center gap-1 transition-transform active:scale-95"
// // // // //             >
// // // // //               <span
// // // // //                 className={`rounded-xl p-2 text-2xl ${
// // // // //                   activeTab === tab.id
// // // // //                     ? "bg-primary/20 text-yellow-600"
// // // // //                     : "text-gray-400"
// // // // //                 }`}
// // // // //               >
// // // // //                 {tab.icon}
// // // // //               </span>

// // // // //               <span
// // // // //                 className={`text-[10px] font-bold ${
// // // // //                   activeTab === tab.id
// // // // //                     ? "text-gray-900"
// // // // //                     : "text-gray-400"
// // // // //                 }`}
// // // // //               >
// // // // //                 {tab.label}
// // // // //               </span>
// // // // //             </button>
// // // // //           ))}
// // // // //         </div>
// // // // //       </nav>
// // // // //     </main>
// // // // //   );
// // // // // }


// // // // "use client";

// // // // import dynamic from "next/dynamic";
// // // // import { useCallback, useEffect, useState } from "react";
// // // // import { useRouter } from "next/navigation";
// // // // import {
// // // //   onAuthStateChanged,
// // // //   signOut,
// // // //   type User,
// // // // } from "firebase/auth";
// // // // import { doc, onSnapshot } from "firebase/firestore";
// // // // import { getFunctions, httpsCallable } from "firebase/functions";

// // // // import { app, auth, db } from "@/lib/firebase";
// // // // import type { CaptainLocation } from "@/components/map/CaptainMapView";
// // // // import CaptainLiveMap from "@/components/map/CaptainLiveMap";

// // // // // inside your dashboard component:
// // // // <div className="px-4 pt-3">
// // // //   <CaptainLiveMap
// // // //     isOnline={onlineStatus === "ONLINE"}
// // // //     // when you have an active job:
// // // //     // activeJob={{
// // // //     //   pickup: { lat: 16.31, lng: 80.43 },
// // // //     //   drop: { lat: 16.32, lng: 80.44 },
// // // //     //   title: "Delivery #123",
// // // //     // }}
// // // //   />
// // // // </div>

// // // // const CaptainMapView = dynamic(
// // // //   () => import("@/components/map/CaptainMapView"),
// // // //   {
// // // //     ssr: false,
// // // //     loading: () => (
// // // //       <div className="flex h-full min-h-[300px] items-center justify-center bg-gray-100 text-sm text-gray-500">
// // // //         Loading map...
// // // //       </div>
// // // //     ),
// // // //   }
// // // // );

// // // // type OnlineStatus = "ONLINE" | "OFFLINE";

// // // // type CaptainRecord = {
// // // //   uid?: string;
// // // //   name?: string;
// // // //   fullName?: string;
// // // //   verificationStatus?: string;
// // // //   accountBlockStatus?: string;
// // // //   availabilityStatus?: string;
// // // //   onlineStatus?: OnlineStatus;
// // // // };

// // // // type SetOnlineStatusRequest = {
// // // //   onlineStatus: OnlineStatus;
// // // // };

// // // // type SetOnlineStatusResponse = {
// // // //   success: boolean;
// // // //   captainId: string;
// // // //   onlineStatus: OnlineStatus;
// // // // };

// // // // const functions = getFunctions(app, "asia-south1");

// // // // const setCaptainOnlineStatus = httpsCallable<
// // // //   SetOnlineStatusRequest,
// // // //   SetOnlineStatusResponse
// // // // >(functions, "setCaptainOnlineStatus");

// // // // const BLOCKED_STATUSES = [
// // // //   "BLOCKED",
// // // //   "BLOCKED_DUE",
// // // //   "SUSPENDED",
// // // //   "PENDING_VERIFICATION",
// // // // ];

// // // // function isCaptainBlocked(captain: CaptainRecord): boolean {
// // // //   return BLOCKED_STATUSES.includes(
// // // //     captain.accountBlockStatus ?? ""
// // // //   );
// // // // }

// // // // export default function DashboardPage() {
// // // //   const router = useRouter();

// // // //   const [user, setUser] = useState<User | null>(null);
// // // //   const [captainId, setCaptainId] = useState("");
// // // //   const [captain, setCaptain] = useState<CaptainRecord | null>(null);

// // // //   const [loading, setLoading] = useState(true);
// // // //   const [isUpdatingOnline, setIsUpdatingOnline] = useState(false);

// // // //   const [approvalError, setApprovalError] = useState("");
// // // //   const [onlineError, setOnlineError] = useState("");

// // // //   const [captainLocation, setCaptainLocation] =
// // // //     useState<CaptainLocation | null>(null);

// // // //   const [locationMessage, setLocationMessage] = useState(
// // // //     "Allow location access to show your position on the map."
// // // //   );

// // // //   // Authenticate the user and subscribe to their own captain record.
// // // //   useEffect(() => {
// // // //     let active = true;
// // // //     let unsubscribeCaptain: (() => void) | undefined;

// // // //     const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
// // // //       unsubscribeCaptain?.();
// // // //       unsubscribeCaptain = undefined;

// // // //       if (!active) return;

// // // //       setUser(currentUser);
// // // //       setCaptain(null);
// // // //       setCaptainId("");
// // // //       setApprovalError("");
// // // //       setOnlineError("");

// // // //       if (!currentUser) {
// // // //         setLoading(false);
// // // //         router.replace("/");
// // // //         return;
// // // //       }

// // // //       setLoading(true);

// // // //       const id = currentUser.uid;
// // // //       setCaptainId(id);

// // // //       unsubscribeCaptain = onSnapshot(
// // // //         doc(db, "captains", id),
// // // //         (snapshot) => {
// // // //           if (!active) return;

// // // //           if (!snapshot.exists()) {
// // // //             setCaptain(null);
// // // //             setLoading(false);
// // // //             setApprovalError(
// // // //               "Captain record not found. Please contact support."
// // // //             );
// // // //             return;
// // // //           }

// // // //           const record = snapshot.data() as CaptainRecord;

// // // //           if (
// // // //             record.uid !== currentUser.uid ||
// // // //             record.verificationStatus !== "ACTIVE" ||
// // // //             isCaptainBlocked(record)
// // // //           ) {
// // // //             setCaptain(null);
// // // //             setLoading(false);
// // // //             router.replace("/verification");
// // // //             return;
// // // //           }

// // // //           setCaptain(record);
// // // //           setApprovalError("");
// // // //           setLoading(false);
// // // //         },
// // // //         (error) => {
// // // //           console.error("Captain listener failed:", error);

// // // //           if (!active) return;

// // // //           setCaptain(null);
// // // //           setLoading(false);
// // // //           setApprovalError(
// // // //             "Unable to verify your account. Check your connection and Firestore permissions."
// // // //           );
// // // //         }
// // // //       );
// // // //     });

// // // //     return () => {
// // // //       active = false;
// // // //       unsubscribeAuth();
// // // //       unsubscribeCaptain?.();
// // // //     };
// // // //   }, [router]);

// // // //   // Display the current browser location on the map.
// // // //   // This does not upload location to Firestore.
// // // //   useEffect(() => {
// // // //     if (!user || !captain) return;

// // // //     if (!("geolocation" in navigator)) {
// // // //       setLocationMessage(
// // // //         "Location is not supported by this browser."
// // // //       );
// // // //       return;
// // // //     }

// // // //     let active = true;

// // // //     setLocationMessage("Waiting for location permission...");

// // // //     const watchId = navigator.geolocation.watchPosition(
// // // //       (position) => {
// // // //         if (!active) return;

// // // //         setCaptainLocation({
// // // //           latitude: position.coords.latitude,
// // // //           longitude: position.coords.longitude,
// // // //           accuracyMeters: position.coords.accuracy,
// // // //           heading: position.coords.heading ?? undefined,
// // // //           speedKmh:
// // // //             position.coords.speed == null
// // // //               ? undefined
// // // //               : position.coords.speed * 3.6,
// // // //         });

// // // //         setLocationMessage(
// // // //           `Location accuracy: approximately ${Math.round(
// // // //             position.coords.accuracy
// // // //           )} m`
// // // //         );
// // // //       },
// // // //       (error) => {
// // // //         if (!active) return;

// // // //         if (error.code === error.PERMISSION_DENIED) {
// // // //           setLocationMessage(
// // // //             "Location permission denied. Allow location access in browser settings."
// // // //           );
// // // //         } else if (
// // // //           error.code === error.POSITION_UNAVAILABLE
// // // //         ) {
// // // //           setLocationMessage("Your current location is unavailable.");
// // // //         } else {
// // // //           setLocationMessage(
// // // //             "Location request timed out. Please try again."
// // // //           );
// // // //         }
// // // //       },
// // // //       {
// // // //         enableHighAccuracy: true,
// // // //         maximumAge: 10000,
// // // //         timeout: 20000,
// // // //       }
// // // //     );

// // // //     return () => {
// // // //       active = false;
// // // //       navigator.geolocation.clearWatch(watchId);
// // // //     };
// // // //   }, [user, captain]);

// // // //   // The backend validates identity and eligibility.
// // // //   // Firestore remains the source of truth for online status.
// // // //   const toggleOnlineStatus = useCallback(async () => {
// // // //     if (!user || !captainId || !captain || isUpdatingOnline) {
// // // //       return;
// // // //     }

// // // //     setIsUpdatingOnline(true);
// // // //     setOnlineError("");

// // // //     const nextStatus: OnlineStatus =
// // // //       captain.onlineStatus === "ONLINE" ? "OFFLINE" : "ONLINE";

// // // //     try {
// // // //       await setCaptainOnlineStatus({
// // // //         onlineStatus: nextStatus,
// // // //       });
// // // //     } catch (error: unknown) {
// // // //       console.error("Failed to update online status:", error);

// // // //       const code =
// // // //         typeof error === "object" &&
// // // //         error !== null &&
// // // //         "code" in error
// // // //           ? String(error.code)
// // // //           : "";

// // // //       const message =
// // // //         typeof error === "object" &&
// // // //         error !== null &&
// // // //         "message" in error
// // // //           ? String(error.message)
// // // //           : "Unknown error";

// // // //       if (code.includes("functions/not-found")) {
// // // //         setOnlineError(
// // // //           "The online-status function has not been deployed in the configured region."
// // // //         );
// // // //       } else if (code.includes("permission-denied")) {
// // // //         setOnlineError(
// // // //           "Your account is not approved or is not eligible to go online. Check your account status or contact ERP support."
// // // //         );
// // // //       } else {
// // // //         setOnlineError(`${code || "Error"}: ${message}`);
// // // //       }
// // // //     } finally {
// // // //       setIsUpdatingOnline(false);
// // // //     }
// // // //   }, [user, captainId, captain, isUpdatingOnline]);

// // // //   const handleLogout = async () => {
// // // //     try {
// // // //       await signOut(auth);
// // // //       router.replace("/");
// // // //     } catch (error) {
// // // //       console.error("Logout failed:", error);
// // // //       setApprovalError("Unable to log out. Please try again.");
// // // //     }
// // // //   };

// // // //   const isOnline = captain?.onlineStatus === "ONLINE";

// // // //   const captainName =
// // // //     user?.displayName ||
// // // //     captain?.name ||
// // // //     captain?.fullName ||
// // // //     "Captain";

// // // //   const initials = captainName
// // // //     .trim()
// // // //     .split(/\s+/)
// // // //     .slice(0, 2)
// // // //     .map((part) => part[0] ?? "")
// // // //     .join("")
// // // //     .toUpperCase();

// // // //   if (loading) {
// // // //     return (
// // // //       <main className="flex min-h-screen items-center justify-center bg-gray-50">
// // // //         <div className="text-center">
// // // //           <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
// // // //           <h1 className="text-lg font-bold">
// // // //             Checking your Captain account
// // // //           </h1>
// // // //           <p className="mt-2 text-sm text-gray-500">
// // // //             Verifying your approval status...
// // // //           </p>
// // // //         </div>
// // // //       </main>
// // // //     );
// // // //   }

// // // //   if (approvalError || !captain) {
// // // //     return (
// // // //       <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6 text-center">
// // // //         <h1 className="text-xl font-bold">
// // // //           Unable to load dashboard
// // // //         </h1>

// // // //         <p role="alert" className="max-w-md text-sm text-red-600">
// // // //           {approvalError || "Captain account could not be loaded."}
// // // //         </p>

// // // //         <button
// // // //           type="button"
// // // //           onClick={() => window.location.reload()}
// // // //           className="rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white"
// // // //         >
// // // //           Try Again
// // // //         </button>

// // // //         <button
// // // //           type="button"
// // // //           onClick={handleLogout}
// // // //           className="text-sm font-semibold underline"
// // // //         >
// // // //           Log Out
// // // //         </button>
// // // //       </main>
// // // //     );
// // // //   }

// // // //   return (
// // // //     <main className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gray-50 font-sans">
// // // //       <div className="flex-1 overflow-y-auto pb-24">
// // // //         {/* MAP */}
// // // //         <section className="relative h-[42dvh] min-h-[300px] w-full bg-gray-100">
// // // //           <CaptainMapView
// // // //             captainLocation={captainLocation}
// // // //             height="100%"
// // // //             zoom={15}
// // // //             className="rounded-none border-0 shadow-none"
// // // //           />

// // // //           <div className="absolute left-4 top-4 z-[500] rounded-full border border-gray-100 bg-white px-4 py-2 text-sm font-bold shadow-md">
// // // //             <span
// // // //               className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${
// // // //                 isOnline ? "bg-green-500" : "bg-gray-400"
// // // //               }`}
// // // //             />
// // // //             {isOnline ? "Online" : "Offline"}
// // // //           </div>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/profile")}
// // // //             aria-label="Open profile"
// // // //             className="absolute right-4 top-4 z-[500] flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-bold shadow-md"
// // // //           >
// // // //             {initials || "☰"}
// // // //           </button>

// // // //           <div className="absolute bottom-3 left-3 right-3 z-[500] rounded-xl bg-white/95 px-3 py-2 text-xs text-gray-600 shadow">
// // // //             {locationMessage}
// // // //           </div>
// // // //         </section>

// // // //         {/* CAPTAIN HOME */}
// // // //         <section className="mx-auto flex w-full max-w-lg flex-col rounded-t-[2rem] border-t border-gray-100 bg-white p-6 shadow-lg">
// // // //           <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

// // // //           <div className="mb-5 flex items-center gap-3">
// // // //             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 font-bold text-white">
// // // //               {initials || "C"}
// // // //             </div>

// // // //             <div className="min-w-0 flex-1">
// // // //               <h1 className="truncate text-lg font-bold text-gray-900">
// // // //                 Welcome, {captainName}
// // // //               </h1>
// // // //               <p className="text-sm text-gray-500">
// // // //                 JuCaptain Driver Dashboard
// // // //               </p>
// // // //             </div>
// // // //           </div>

// // // //           <div className="mb-5 text-center">
// // // //             <h2 className="mb-1 text-2xl font-bold text-gray-900">
// // // //               {isOnline ? "You're Online" : "You're Offline"}
// // // //             </h2>

// // // //             <p className="text-sm text-gray-500">
// // // //               {isOnline
// // // //                 ? "Your status is confirmed by Firestore."
// // // //                 : "Go online to start receiving eligible requests."}
// // // //             </p>
// // // //           </div>

// // // //           {isOnline && (
// // // //             <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4">
// // // //               <p className="font-bold text-green-900">
// // // //                 You're available for eligible requests
// // // //               </p>
// // // //               <p className="mt-1 text-xs text-green-800">
// // // //                 Assignment eligibility is checked by the backend.
// // // //               </p>
// // // //             </div>
// // // //           )}

// // // //           <button
// // // //             type="button"
// // // //             onClick={toggleOnlineStatus}
// // // //             disabled={isUpdatingOnline}
// // // //             className={`mb-3 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-lg font-bold shadow transition disabled:cursor-not-allowed disabled:opacity-60 ${
// // // //               isOnline
// // // //                 ? "border border-red-100 bg-red-50 text-red-600"
// // // //                 : "bg-gray-900 text-white hover:bg-gray-800"
// // // //             }`}
// // // //           >
// // // //             <span
// // // //               className={`h-2.5 w-2.5 rounded-full ${
// // // //                 isOnline ? "bg-red-500" : "bg-yellow-400"
// // // //               }`}
// // // //             />

// // // //             {isUpdatingOnline
// // // //               ? "UPDATING..."
// // // //               : isOnline
// // // //                 ? "GO OFFLINE"
// // // //                 : "GO ONLINE"}
// // // //           </button>

// // // //           {onlineError && (
// // // //             <p
// // // //               role="alert"
// // // //               className="mb-4 break-words text-sm text-red-600"
// // // //             >
// // // //               {onlineError}
// // // //             </p>
// // // //           )}

// // // //           <div className="mt-3 space-y-3 border-t border-gray-100 pt-5">
// // // //             <h3 className="text-sm font-bold text-gray-900">
// // // //               Account Information
// // // //             </h3>

// // // //             <div className="flex items-center justify-between gap-3">
// // // //               <span className="text-sm text-gray-500">
// // // //                 Verification
// // // //               </span>
// // // //               <span className="text-sm font-semibold text-green-700">
// // // //                 {captain.verificationStatus ?? "UNKNOWN"}
// // // //               </span>
// // // //             </div>

// // // //             <div className="flex items-center justify-between gap-3">
// // // //               <span className="text-sm text-gray-500">
// // // //                 Availability
// // // //               </span>
// // // //               <span className="text-sm font-semibold text-gray-900">
// // // //                 {captain.availabilityStatus ?? "Not set"}
// // // //               </span>
// // // //             </div>

// // // //             <div className="flex items-center justify-between gap-3">
// // // //               <span className="text-sm text-gray-500">
// // // //                 Online status
// // // //               </span>
// // // //               <span className="text-sm font-semibold text-gray-900">
// // // //                 {captain.onlineStatus ?? "OFFLINE"}
// // // //               </span>
// // // //             </div>
// // // //           </div>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/profile")}
// // // //             className="mt-5 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
// // // //           >
// // // //             View My Profile
// // // //           </button>
// // // //         </section>
// // // //       </div>

// // // //       {/* ROUTE-BASED BOTTOM NAVIGATION */}
// // // //       <nav className="absolute bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
// // // //         <div className="mx-auto flex max-w-md items-center justify-around">
// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/dashboard")}
// // // //             aria-current="page"
// // // //             className="flex w-16 flex-col items-center gap-1 text-gray-900"
// // // //           >
// // // //             <span className="rounded-xl bg-yellow-100 p-2 text-xl">
// // // //               ⌂
// // // //             </span>
// // // //             <span className="text-[10px] font-bold">Home</span>
// // // //           </button>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/profile/wallet")}
// // // //             className="flex w-16 flex-col items-center gap-1 text-gray-500"
// // // //           >
// // // //             <span className="rounded-xl p-2 text-xl">₹</span>
// // // //             <span className="text-[10px] font-bold">Wallet</span>
// // // //           </button>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/dashboard/inbox")}
// // // //             className="flex w-16 flex-col items-center gap-1 text-gray-500"
// // // //           >
// // // //             <span className="rounded-xl p-2 text-xl">✉</span>
// // // //             <span className="text-[10px] font-bold">Inbox</span>
// // // //           </button>

// // // //           <button
// // // //             type="button"
// // // //             onClick={() => router.push("/profile")}
// // // //             className="flex w-16 flex-col items-center gap-1 text-gray-500"
// // // //           >
// // // //             <span className="rounded-xl p-2 text-xl">♙</span>
// // // //             <span className="text-[10px] font-bold">Profile</span>
// // // //           </button>
// // // //         </div>
// // // //       </nav>
// // // //     </main>
// // // //   );
// // // // }
// // // // // 


// // // "use client";

// // // import dynamic from "next/dynamic";
// // // import { useCallback, useEffect, useState } from "react";
// // // import { useRouter } from "next/navigation";
// // // import {
// // //   onAuthStateChanged,
// // //   signOut,
// // //   type User,
// // // } from "firebase/auth";
// // // import { doc, onSnapshot } from "firebase/firestore";
// // // import { getFunctions, httpsCallable } from "firebase/functions";

// // // import { app, auth, db } from "@/lib/firebase";

// // // const CaptainLiveMap = dynamic(
// // //   () => import("@/components/map/CaptainLiveMap"),
// // //   {
// // //     ssr: false,
// // //     loading: () => (
// // //       <div className="flex h-full min-h-[300px] items-center justify-center bg-gray-100 text-sm text-gray-500">
// // //         Loading map...
// // //       </div>
// // //     ),
// // //   },
// // // );

// // // type OnlineStatus = "ONLINE" | "OFFLINE";

// // // type CaptainRecord = {
// // //   uid?: string;
// // //   name?: string;
// // //   fullName?: string;
// // //   verificationStatus?: string;
// // //   accountBlockStatus?: string;
// // //   availabilityStatus?: string;
// // //   onlineStatus?: OnlineStatus;
// // // };

// // // type SetOnlineStatusRequest = {
// // //   onlineStatus: OnlineStatus;
// // // };

// // // type SetOnlineStatusResponse = {
// // //   success: boolean;
// // //   captainId: string;
// // //   onlineStatus: OnlineStatus;
// // // };

// // // const functions = getFunctions(app, "asia-south1");

// // // const setCaptainOnlineStatus = httpsCallable<
// // //   SetOnlineStatusRequest,
// // //   SetOnlineStatusResponse
// // // >(functions, "setCaptainOnlineStatus");

// // // const BLOCKED_STATUSES = [
// // //   "BLOCKED",
// // //   "BLOCKED_DUE",
// // //   "SUSPENDED",
// // //   "PENDING_VERIFICATION",
// // // ];

// // // function isCaptainBlocked(captain: CaptainRecord): boolean {
// // //   return BLOCKED_STATUSES.includes(captain.accountBlockStatus ?? "");
// // // }

// // // export default function DashboardPage() {
// // //   const router = useRouter();

// // //   const [user, setUser] = useState<User | null>(null);
// // //   const [captainId, setCaptainId] = useState("");
// // //   const [captain, setCaptain] = useState<CaptainRecord | null>(null);

// // //   const [loading, setLoading] = useState(true);
// // //   const [isUpdatingOnline, setIsUpdatingOnline] = useState(false);

// // //   const [approvalError, setApprovalError] = useState("");
// // //   const [onlineError, setOnlineError] = useState("");

// // //   useEffect(() => {
// // //     let active = true;
// // //     let unsubscribeCaptain: (() => void) | undefined;

// // //     const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
// // //       unsubscribeCaptain?.();
// // //       unsubscribeCaptain = undefined;

// // //       if (!active) return;

// // //       setUser(currentUser);
// // //       setCaptain(null);
// // //       setCaptainId("");
// // //       setApprovalError("");
// // //       setOnlineError("");

// // //       if (!currentUser) {
// // //         setLoading(false);
// // //         router.replace("/");
// // //         return;
// // //       }

// // //       setLoading(true);

// // //       const id = currentUser.uid;
// // //       setCaptainId(id);

// // //       unsubscribeCaptain = onSnapshot(
// // //         doc(db, "captains", id),
// // //         (snapshot) => {
// // //           if (!active) return;

// // //           if (!snapshot.exists()) {
// // //             setCaptain(null);
// // //             setLoading(false);
// // //             setApprovalError(
// // //               "Captain record not found. Please contact support.",
// // //             );
// // //             return;
// // //           }

// // //           const record = snapshot.data() as CaptainRecord;

// // //           if (
// // //             record.uid !== currentUser.uid ||
// // //             record.verificationStatus !== "ACTIVE" ||
// // //             isCaptainBlocked(record)
// // //           ) {
// // //             setCaptain(null);
// // //             setLoading(false);
// // //             router.replace("/verification");
// // //             return;
// // //           }

// // //           setCaptain(record);
// // //           setApprovalError("");
// // //           setLoading(false);
// // //         },
// // //         (error) => {
// // //           console.error("Captain listener failed:", error);
// // //           if (!active) return;
// // //           setCaptain(null);
// // //           setLoading(false);
// // //           setApprovalError(
// // //             "Unable to verify your account. Check your connection and Firestore permissions.",
// // //           );
// // //         },
// // //       );
// // //     });

// // //     return () => {
// // //       active = false;
// // //       unsubscribeAuth();
// // //       unsubscribeCaptain?.();
// // //     };
// // //   }, [router]);

// // //   const toggleOnlineStatus = useCallback(async () => {
// // //     if (!user || !captainId || !captain || isUpdatingOnline) {
// // //       return;
// // //     }

// // //     setIsUpdatingOnline(true);
// // //     setOnlineError("");

// // //     const nextStatus: OnlineStatus =
// // //       captain.onlineStatus === "ONLINE" ? "OFFLINE" : "ONLINE";

// // //     try {
// // //       await setCaptainOnlineStatus({
// // //         onlineStatus: nextStatus,
// // //       });
// // //     } catch (error: unknown) {
// // //       console.error("Failed to update online status:", error);

// // //       const code =
// // //         typeof error === "object" &&
// // //         error !== null &&
// // //         "code" in error
// // //           ? String((error as { code: string }).code)
// // //           : "";

// // //       const message =
// // //         typeof error === "object" &&
// // //         error !== null &&
// // //         "message" in error
// // //           ? String((error as { message: string }).message)
// // //           : "Unknown error";

// // //       if (code.includes("functions/not-found")) {
// // //         setOnlineError(
// // //           "The online-status function has not been deployed in the configured region.",
// // //         );
// // //       } else if (code.includes("permission-denied")) {
// // //         setOnlineError(
// // //           "Your account is not approved or is not eligible to go online.",
// // //         );
// // //       } else {
// // //         setOnlineError(`${code || "Error"}: ${message}`);
// // //       }
// // //     } finally {
// // //       setIsUpdatingOnline(false);
// // //     }
// // //   }, [user, captainId, captain, isUpdatingOnline]);

// // //   const handleLogout = async () => {
// // //     try {
// // //       await signOut(auth);
// // //       router.replace("/");
// // //     } catch (error) {
// // //       console.error("Logout failed:", error);
// // //       setApprovalError("Unable to log out. Please try again.");
// // //     }
// // //   };

// // //   const isOnline = captain?.onlineStatus === "ONLINE";

// // //   const captainName =
// // //     user?.displayName ||
// // //     captain?.name ||
// // //     captain?.fullName ||
// // //     "Captain";

// // //   const initials = captainName
// // //     .trim()
// // //     .split(/\s+/)
// // //     .slice(0, 2)
// // //     .map((part) => part[0] ?? "")
// // //     .join("")
// // //     .toUpperCase();

// // //   if (loading) {
// // //     return (
// // //       <main className="flex min-h-screen items-center justify-center bg-gray-50">
// // //         <div className="text-center">
// // //           <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900" />
// // //           <h1 className="text-lg font-bold">
// // //             Checking your Captain account
// // //           </h1>
// // //           <p className="mt-2 text-sm text-gray-500">
// // //             Verifying your approval status...
// // //           </p>
// // //         </div>
// // //       </main>
// // //     );
// // //   }

// // //   if (approvalError || !captain) {
// // //     return (
// // //       <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-gray-50 p-6 text-center">
// // //         <h1 className="text-xl font-bold">Unable to load dashboard</h1>
// // //         <p role="alert" className="max-w-md text-sm text-red-600">
// // //           {approvalError || "Captain account could not be loaded."}
// // //         </p>
// // //         <button
// // //           type="button"
// // //           onClick={() => window.location.reload()}
// // //           className="rounded-xl bg-gray-900 px-6 py-3 font-semibold text-white"
// // //         >
// // //           Try Again
// // //         </button>
// // //         <button
// // //           type="button"
// // //           onClick={handleLogout}
// // //           className="text-sm font-semibold underline"
// // //         >
// // //           Log Out
// // //         </button>
// // //       </main>
// // //     );
// // //   }

// // //   return (
// // //     <main className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-gray-50 font-sans">
// // //       <div className="flex-1 overflow-y-auto pb-24">
// // //         {/* MAP – Rapido / Swiggy style */}
// // //         <section className="relative h-[42dvh] min-h-[300px] w-full bg-gray-100">
// // //           <CaptainLiveMap
// // //             isOnline={isOnline}
// // //             className="h-full min-h-[300px] rounded-none shadow-none"
// // //           />

// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/profile")}
// // //             aria-label="Open profile"
// // //             className="absolute right-4 top-4 z-[500] flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg font-bold shadow-md"
// // //           >
// // //             {initials || "☰"}
// // //           </button>
// // //         </section>

// // //         {/* CAPTAIN HOME CARD */}
// // //         <section className="mx-auto flex w-full max-w-lg flex-col rounded-t-[2rem] border-t border-gray-100 bg-white p-6 shadow-lg">
// // //           <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-gray-200" />

// // //           <div className="mb-5 flex items-center gap-3">
// // //             <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 font-bold text-white">
// // //               {initials || "C"}
// // //             </div>
// // //             <div className="min-w-0 flex-1">
// // //               <h1 className="truncate text-lg font-bold text-gray-900">
// // //                 Welcome, {captainName}
// // //               </h1>
// // //               <p className="text-sm text-gray-500">
// // //                 JuCaptain Driver Dashboard
// // //               </p>
// // //             </div>
// // //           </div>

// // //           <div className="mb-5 text-center">
// // //             <h2 className="mb-1 text-2xl font-bold text-gray-900">
// // //               {isOnline ? "You're Online" : "You're Offline"}
// // //             </h2>
// // //             <p className="text-sm text-gray-500">
// // //               {isOnline
// // //                 ? "Your status is confirmed by Firestore."
// // //                 : "Go online to start receiving eligible requests."}
// // //             </p>
// // //           </div>

// // //           {isOnline && (
// // //             <div className="mb-5 rounded-xl border border-green-100 bg-green-50 p-4">
// // //               <p className="font-bold text-green-900">
// // //                 You&apos;re available for eligible requests
// // //               </p>
// // //               <p className="mt-1 text-xs text-green-800">
// // //                 Assignment eligibility is checked by the backend.
// // //               </p>
// // //             </div>
// // //           )}

// // //           <button
// // //             type="button"
// // //             onClick={toggleOnlineStatus}
// // //             disabled={isUpdatingOnline}
// // //             className={`mb-3 flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-lg font-bold shadow transition disabled:cursor-not-allowed disabled:opacity-60 ${
// // //               isOnline
// // //                 ? "border border-red-100 bg-red-50 text-red-600"
// // //                 : "bg-gray-900 text-white hover:bg-gray-800"
// // //             }`}
// // //           >
// // //             <span
// // //               className={`h-2.5 w-2.5 rounded-full ${
// // //                 isOnline ? "bg-red-500" : "bg-yellow-400"
// // //               }`}
// // //             />
// // //             {isUpdatingOnline
// // //               ? "UPDATING..."
// // //               : isOnline
// // //                 ? "GO OFFLINE"
// // //                 : "GO ONLINE"}
// // //           </button>

// // //           {onlineError && (
// // //             <p
// // //               role="alert"
// // //               className="mb-4 break-words text-sm text-red-600"
// // //             >
// // //               {onlineError}
// // //             </p>
// // //           )}

// // //           <div className="mt-3 space-y-3 border-t border-gray-100 pt-5">
// // //             <h3 className="text-sm font-bold text-gray-900">
// // //               Account Information
// // //             </h3>
// // //             <div className="flex items-center justify-between gap-3">
// // //               <span className="text-sm text-gray-500">Verification</span>
// // //               <span className="text-sm font-semibold text-green-700">
// // //                 {captain.verificationStatus ?? "UNKNOWN"}
// // //               </span>
// // //             </div>
// // //             <div className="flex items-center justify-between gap-3">
// // //               <span className="text-sm text-gray-500">Availability</span>
// // //               <span className="text-sm font-semibold text-gray-900">
// // //                 {captain.availabilityStatus ?? "Not set"}
// // //               </span>
// // //             </div>
// // //             <div className="flex items-center justify-between gap-3">
// // //               <span className="text-sm text-gray-500">Online status</span>
// // //               <span className="text-sm font-semibold text-gray-900">
// // //                 {captain.onlineStatus ?? "OFFLINE"}
// // //               </span>
// // //             </div>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/profile")}
// // //             className="mt-5 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
// // //           >
// // //             View My Profile
// // //           </button>
// // //         </section>
// // //       </div>

// // //       {/* BOTTOM NAV – Wallet removed (only in Profile) */}
// // //       <nav className="absolute bottom-0 left-0 right-0 z-50 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
// // //         <div className="mx-auto flex max-w-md items-center justify-around">
// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/dashboard")}
// // //             aria-current="page"
// // //             className="flex w-16 flex-col items-center gap-1 text-gray-900"
// // //           >
// // //             <span className="rounded-xl bg-yellow-100 p-2 text-xl">⌂</span>
// // //             <span className="text-[10px] font-bold">Home</span>
// // //           </button>

// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/dashboard/inbox")}
// // //             className="flex w-16 flex-col items-center gap-1 text-gray-500"
// // //           >
// // //             <span className="rounded-xl p-2 text-xl">✉</span>
// // //             <span className="text-[10px] font-bold">Inbox</span>
// // //           </button>

// // //           <button
// // //             type="button"
// // //             onClick={() => router.push("/profile")}
// // //             className="flex w-16 flex-col items-center gap-1 text-gray-500"
// // //           >
// // //             <span className="rounded-xl p-2 text-xl">♙</span>
// // //             <span className="text-[10px] font-bold">Profile</span>
// // //           </button>
// // //         </div>
// // //       </nav>
// // //     </main>
// // //   );
// // // }


// // "use client";

// // import { useEffect, useState } from "react";
// // import { useRouter } from "next/navigation";
// // import { onAuthStateChanged } from "firebase/auth";
// // import { doc, onSnapshot } from "firebase/firestore";
// // import { auth, db } from "@/lib/firebase";
// // import type { ServiceType } from "@/types/captain-registration";

// // interface CaptainData {
// //   allowedServices: ServiceType[];
// //   primaryService?: ServiceType;
// //   fullName?: string;
// //   verificationStatus?: string;
// // }

// // const SERVICE_META: Record<
// //   ServiceType,
// //   { label: string; color: string; path: string; icon: string }
// // > = {
// //   JURIDE: {
// //     label: "JuRide",
// //     color: "bg-blue-600",
// //     path: "/captain/ride",
// //     icon: "🚗",
// //   },
// //   JUPACKERS: {
// //     label: "Packers & Movers",
// //     color: "bg-orange-500",
// //     path: "/captain/packers",
// //     icon: "📦",
// //   },
// //   JULOGISTICS: {
// //     label: "Logistics / Parcel",
// //     color: "bg-red-500",
// //     path: "/captain/logistics",
// //     icon: "🚚",
// //   },
// //   JURENTALS: {
// //     label: "Rentals",
// //     color: "bg-green-600",
// //     path: "/captain/rentals",
// //     icon: "🔑",
// //   },
// // };

// // export default function DashboardPage() {
// //   const router = useRouter();
// //   const [captain, setCaptain] = useState<CaptainData | null>(null);
// //   const [loading, setLoading] = useState(true);

// //   useEffect(() => {
// //     const unsubAuth = onAuthStateChanged(auth, (user) => {
// //       if (!user) {
// //         router.replace("/login");
// //         return;
// //       }

// //       const captainId = user.uid;
// //       const unsubDoc = onSnapshot(
// //         doc(db, "captains", captainId),
// //         (snap) => {
// //           if (!snap.exists()) {
// //             router.replace("/register/captain");
// //             return;
// //           }

// //           const data = snap.data() as CaptainData;

// //           if (data.verificationStatus !== "ACTIVE") {
// //             router.replace("/waiting-approval");
// //             return;
// //           }

// //           setCaptain(data);
// //           setLoading(false);

// //           // Auto-redirect if only one service
// //           if (data.allowedServices?.length === 1) {
// //             const only = data.allowedServices[0];
// //             router.replace(SERVICE_META[only].path);
// //           }
// //         },
// //         (err) => {
// //           console.error(err);
// //           setLoading(false);
// //         }
// //       );

// //       return () => unsubDoc();
// //     });

// //     return () => unsubAuth();
// //   }, [router]);

// //   if (loading) {
// //     return (
// //       <div className="flex h-screen items-center justify-center">
// //         <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
// //       </div>
// //     );
// //   }

// //   if (!captain) return null;

// //   // Multiple services → show switcher
// //   return (
// //     <div className="mx-auto min-h-screen max-w-md bg-slate-50 p-5">
// //       <div className="mb-8">
// //         <h1 className="text-2xl font-bold">
// //           Hello, {captain.fullName?.split(" ")[0] || "Captain"}
// //         </h1>
// //         <p className="mt-1 text-gray-500">
// //           Choose a service to start working
// //         </p>
// //       </div>

// //       <div className="space-y-4">
// //         {captain.allowedServices.map((service) => {
// //           const meta = SERVICE_META[service];
// //           return (
// //             <button
// //               key={service}
// //               onClick={() => router.push(meta.path)}
// //               className={`flex w-full items-center gap-4 rounded-2xl p-5 text-left text-white shadow-md ${meta.color}`}
// //             >
// //               <span className="text-3xl">{meta.icon}</span>
// //               <div>
// //                 <p className="text-lg font-semibold">{meta.label}</p>
// //                 <p className="text-sm opacity-90">Tap to open dashboard</p>
// //               </div>
// //             </button>
// //           );
// //         })}
// //       </div>
// //     </div>
// //   );
// // }







// "use client";

// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { onAuthStateChanged } from "firebase/auth";
// import { doc, onSnapshot } from "firebase/firestore";

// import { auth, db } from "@/lib/firebase";
// import type { ServiceType } from "@/types/captain-registration";

// interface CaptainData {
//   allowedServices?: ServiceType[];
//   primaryService?: ServiceType;
//   fullName?: string;
//   name?: string;
//   verificationStatus?: string;
// }

// const SERVICE_META: Record<
//   ServiceType,
//   {
//     label: string;
//     description: string;
//     color: string;
//     path: string;
//     icon: string;
//   }
// > = {
//   JURIDE: {
//     label: "JuRide",
//     description: "Passenger rides and daily trips",
//     color: "bg-[#F47B20]",
//     path: "/captain/ride",
//     icon: "🚗",
//   },
//   JUCART: {
//     label: "JuCart Delivery",
//     description: "Food, grocery and shopping deliveries",
//     color: "bg-[#F47B20]",
//     path: "/captain/ride?mode=jucart",
//     icon: "🛍️",
//   },
//   JUPARCEL: {
//     label: "JuParcel Courier",
//     description: "Pickup and parcel delivery services",
//     color: "bg-[#F47B20]",
//     path: "/captain/ride?mode=juparcel",
//     icon: "📦",
//   },
//   JUPACKERS: {
//     label: "Packers & Movers",
//     description: "House shifting and moving services",
//     color: "bg-[#F47B20]",
//     path: "/captain/packers",
//     icon: "📦",
//   },
//   JULOGISTICS: {
//     label: "Logistics / Parcel",
//     description: "Transport and logistics operations",
//     color: "bg-[#F47B20]",
//     path: "/captain/logistics",
//     icon: "🚚",
//   },
//   JURENTALS: {
//     label: "Rentals",
//     description: "Manage rental vehicles and bookings",
//     color: "bg-[#F47B20]",
//     path: "/captain/rentals",
//     icon: "🔑",
//   },
// };

// export default function DashboardPage() {
//   const router = useRouter();

//   const [captain, setCaptain] = useState<CaptainData | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let unsubDoc: (() => void) | undefined;

//     const unsubAuth = onAuthStateChanged(auth, (user) => {
//       unsubDoc?.();
//       unsubDoc = undefined;

//       if (!user) {
//         router.replace("/login");
//         return;
//       }

//       const captainId = user.uid;

//       unsubDoc = onSnapshot(
//         doc(db, "captains", captainId),
//         (snap) => {
//           if (!snap.exists()) {
//             router.replace("/register/captain");
//             return;
//           }

//           const data = snap.data() as CaptainData;

//           if (data.verificationStatus !== "ACTIVE") {
//             router.replace("/waiting-approval");
//             return;
//           }

//           setCaptain(data);
//           setLoading(false);

//           const services = data.allowedServices ?? [];

//           if (services.length === 1 && SERVICE_META[services[0]]) {
//             router.replace(SERVICE_META[services[0]].path);
//           }
//         },
//         (err) => {
//           console.error(err);
//           setLoading(false);
//         }
//       );
//     });

//     return () => {
//       unsubDoc?.();
//       unsubAuth();
//     };
//   }, [router]);

//   if (loading) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5">
//         <div className="flex flex-col items-center rounded-3xl border border-[#F0E5DC] bg-white px-10 py-9 shadow-sm">
//           <div className="h-11 w-11 animate-spin rounded-full border-[4px] border-[#F0E5DC] border-t-[#F47B20]" />

//           <p className="mt-4 text-sm font-semibold text-[#77716B]">
//             Preparing your dashboard...
//           </p>
//         </div>
//       </main>
//     );
//   }

//   if (!captain) return null;

//   const services = (captain.allowedServices ?? []).filter(
//     (s) => SERVICE_META[s]
//   );

//   const firstName = (
//     captain.fullName ||
//     captain.name ||
//     "Captain"
//   ).trim().split(" ")[0];

//   if (services.length === 0) {
//     return (
//       <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5 py-10">
//         <div className="w-full max-w-lg rounded-3xl border border-[#F0E5DC] bg-white p-7 text-center shadow-sm sm:p-10">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF2E8] text-3xl">
//             🛠️
//           </div>

//           <h1 className="mt-5 text-xl font-extrabold text-[#142B49]">
//             No services configured
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-[#77716B]">
//             Contact support or complete registration again.
//           </p>

//           <button
//             onClick={() => router.replace("/register/captain")}
//             className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
//           >
//             Go to Registration
//           </button>
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">

//       {/* TOP HEADER */}
//       <header className="w-full border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6 lg:px-8">
//         <div className="w-full">

//           <div className="flex items-center justify-between gap-4">
//             <div className="flex min-w-0 items-center gap-3">
//               <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47B20] text-xl font-black text-white shadow-sm">
//                 JU
//               </div>

//               <div className="min-w-0">
//                 <p className="text-base font-black tracking-tight text-[#142B49] sm:text-lg">
//                   JUONE CAPTAIN
//                 </p>
//                 <p className="text-[11px] font-medium text-[#888078] sm:text-xs">
//                   Captain Service Portal
//                 </p>
//               </div>
//             </div>

//             <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] font-extrabold text-emerald-700 sm:text-xs">
//               <span className="h-2 w-2 rounded-full bg-emerald-500" />
//               ACTIVE ACCOUNT
//             </span>
//           </div>

//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <div className="w-full space-y-7 px-4 py-6 sm:space-y-9 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

//         {/* WELCOME HERO */}
//         <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.14)] sm:rounded-[26px] sm:p-7 lg:p-10">
//           <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

//           <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

//           <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">

//             <div className="min-w-0">
//               <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
//                 <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//                 <span className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-100">
//                   YOUR CAPTAIN DASHBOARD
//                 </span>
//               </div>

//               <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
//                 Hello, {firstName}! 👋
//               </h1>

//               <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
//                 Welcome back! Your next opportunity is just a click away.
//                 Choose one of your approved services and start working.
//               </p>

//               <div className="mt-5 flex flex-wrap gap-2">
//                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                   🚗 Rides
//                 </span>

//                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                   🛍️ Deliveries
//                 </span>

//                 <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
//                   📦 Logistics
//                 </span>
//               </div>
//             </div>

//             <div className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/10 p-4 lg:self-center lg:p-5">
//               <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg sm:h-16 sm:w-16">
//                 👋
//               </div>

//               <div>
//                 <p className="text-sm font-extrabold text-white">
//                   Welcome back!
//                 </p>
//                 <p className="mt-1 text-xs text-blue-100/75">
//                   Ready to get started?
//                 </p>
//               </div>
//             </div>

//           </div>

//           <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
//         </section>

//         {/* SERVICE SELECTION */}
//         <section className="w-full space-y-5">

//           <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
//             <div>
//               <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D96510]">
//                 GET STARTED
//               </p>

//               <h2 className="mt-1 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
//                 Choose Your Service
//               </h2>

//               <p className="mt-1 text-sm text-[#888078] sm:text-base">
//                 Select an approved service to open its dashboard.
//               </p>
//             </div>

//             <span className="w-fit rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
//               {services.length} Services Available
//             </span>
//           </div>

//           {/* SERVICE CARDS */}
//           <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3">

//             {services.map((service) => {
//               const meta = SERVICE_META[service];

//               return (
//                 <button
//                   key={service}
//                   type="button"
//                   onClick={() => router.push(meta.path)}
//                   className="group relative flex min-h-[180px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-5 text-left shadow-[0_4px_20px_rgba(35,35,35,0.035)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-[0_12px_30px_rgba(244,123,32,0.11)] active:scale-[0.99] sm:min-h-[195px] sm:p-6 lg:p-7"
//                 >
//                   <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FFF2E8] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

//                   <div className="relative flex w-full items-start justify-between gap-3">
//                     <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl text-white shadow-md shadow-orange-200/40 transition-transform duration-200 group-hover:scale-105 sm:h-16 sm:w-16 ${meta.color}`}>
//                       {meta.icon}
//                     </span>

//                     <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1E6] text-lg font-bold text-[#D96510] transition-all duration-200 group-hover:bg-[#F47B20] group-hover:text-white">
//                       →
//                     </span>
//                   </div>

//                   <div className="relative mt-5 min-w-0">
//                     <h3 className="break-words text-base font-black text-[#142B49] sm:text-lg">
//                       {meta.label}
//                     </h3>

//                     <p className="mt-1.5 text-sm leading-5 text-[#888078]">
//                       {meta.description}
//                     </p>
//                   </div>

//                   <div className="relative mt-auto flex items-center gap-2 pt-4 text-xs font-extrabold text-[#C66A19]">
//                     <span>Open dashboard</span>
//                     <span className="transition-transform group-hover:translate-x-1">
//                       →
//                     </span>
//                   </div>

//                   <div className="absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-[#F47B20] transition-all duration-300 group-hover:w-full" />
//                 </button>
//               );
//             })}

//           </div>
//         </section>

//         {/* FOOTER INFORMATION */}
//         <section className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-5 py-5 shadow-sm sm:flex-row sm:px-7">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-xl">
//               ✨
//             </div>

//             <div>
//               <p className="text-sm font-extrabold text-[#142B49]">
//                 One account. Multiple services.
//               </p>
//               <p className="mt-1 text-xs text-[#888078]">
//                 Manage your work through the JUOne Captain portal.
//               </p>
//             </div>
//           </div>

//           <span className="text-xs font-semibold text-[#A49A91]">
//             JUOne Captain · All rights reserved
//           </span>
//         </section>

//       </div>
//     </main>
//   );
// }









"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import type { ServiceType } from "@/types/captain-registration";
import { useLanguage } from "@/i18n/LanguageContext";
import type { TranslationKey } from "@/i18n/translations/en";

interface CaptainData {
  allowedServices?: ServiceType[];
  primaryService?: ServiceType;
  fullName?: string;
  name?: string;
  verificationStatus?: string;
}

interface ServiceMeta {
  labelKey: TranslationKey;
  descriptionKey: TranslationKey;
  color: string;
  path: string;
  icon: string;
}

const SERVICE_META: Record<ServiceType, ServiceMeta> = {
  JURIDE: {
    labelKey: "dashboardJuRide",
    descriptionKey: "dashboardJuRideDescription",
    color: "bg-[#F47B20]",
    path: "/captain/ride",
    icon: "🚗",
  },
  JUCART: {
    labelKey: "dashboardJuCart",
    descriptionKey: "dashboardJuCartDescription",
    color: "bg-[#F47B20]",
    path: "/captain/ride?mode=jucart",
    icon: "🛍️",
  },
  JUPARCEL: {
    labelKey: "dashboardJuParcel",
    descriptionKey: "dashboardJuParcelDescription",
    color: "bg-[#F47B20]",
    path: "/captain/ride?mode=juparcel",
    icon: "📦",
  },
  JUPACKERS: {
    labelKey: "dashboardPackersMovers",
    descriptionKey: "dashboardPackersDescription",
    color: "bg-[#F47B20]",
    path: "/captain/packers",
    icon: "📦",
  },
  JULOGISTICS: {
    labelKey: "dashboardLogistics",
    descriptionKey: "dashboardLogisticsDescription",
    color: "bg-[#F47B20]",
    path: "/captain/logistics",
    icon: "🚚",
  },
  JURENTALS: {
    labelKey: "dashboardRentals",
    descriptionKey: "dashboardRentalsDescription",
    color: "bg-[#F47B20]",
    path: "/captain/rentals",
    icon: "🔑",
  },
};

export default function DashboardPage() {
  const router = useRouter();
  const { t } = useLanguage();

  const [captain, setCaptain] = useState<CaptainData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubDoc: (() => void) | undefined;

    const unsubAuth = onAuthStateChanged(auth, (user) => {
      unsubDoc?.();
      unsubDoc = undefined;

      if (!user) {
        router.replace("/login");
        return;
      }

      const captainId = user.uid;

      unsubDoc = onSnapshot(
        doc(db, "captains", captainId),
        (snap) => {
          if (!snap.exists()) {
            router.replace("/register/captain");
            return;
          }

          const data = snap.data() as CaptainData;

          if (data.verificationStatus !== "ACTIVE") {
            router.replace("/waiting-approval");
            return;
          }

          setCaptain(data);
          setLoading(false);

          const services = data.allowedServices ?? [];

          if (services.length === 1 && SERVICE_META[services[0]]) {
            router.replace(SERVICE_META[services[0]].path);
          }
        },
        (err) => {
          console.error(err);
          setLoading(false);
        }
      );
    });

    return () => {
      unsubDoc?.();
      unsubAuth();
    };
  }, [router]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5">
        <div className="flex flex-col items-center rounded-3xl border border-[#F0E5DC] bg-white px-10 py-9 shadow-sm">
          <div className="h-11 w-11 animate-spin rounded-full border-[4px] border-[#F0E5DC] border-t-[#F47B20]" />

          <p className="mt-4 text-sm font-semibold text-[#77716B]">
            {t("dashboardPreparing")}
          </p>
        </div>
      </main>
    );
  }

  if (!captain) return null;

  const services = (captain.allowedServices ?? []).filter(
    (service) => SERVICE_META[service]
  );

  const firstName = (
    captain.fullName ||
    captain.name ||
    t("dashboardCaptain")
  )
    .trim()
    .split(" ")[0];

  if (services.length === 0) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFFAF6] px-5 py-10">
        <div className="w-full max-w-lg rounded-3xl border border-[#F0E5DC] bg-white p-7 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF2E8] text-3xl">
            🛠️
          </div>

          <h1 className="mt-5 text-xl font-extrabold text-[#142B49]">
            {t("dashboardNoServices")}
          </h1>

          <p className="mt-2 text-sm leading-6 text-[#77716B]">
            {t("dashboardNoServicesDescription")}
          </p>

          <button
            onClick={() => router.replace("/register/captain")}
            className="mt-6 w-full rounded-xl bg-gradient-to-r from-[#F47B20] to-[#D96510] px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200/50 transition hover:brightness-105 active:scale-[0.99]"
          >
            {t("dashboardGoToRegistration")}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[#FFFAF6]">
      {/* TOP HEADER */}
      <header className="w-full border-b border-[#F0E5DC] bg-white px-4 py-5 shadow-sm sm:px-6 sm:py-6 lg:px-8">
        <div className="w-full">
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F47B20] text-xl font-black text-white shadow-sm">
                JU
              </div>

              <div className="min-w-0">
                <p className="text-base font-black tracking-tight text-[#142B49] sm:text-lg">
                  {t("dashboardPortalName")}
                </p>

                <p className="text-[11px] font-medium text-[#888078] sm:text-xs">
                  {t("dashboardCaptain")}
                </p>
              </div>
            </div>

            <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10px] font-extrabold text-emerald-700 sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {t("dashboardActiveAccount")}
            </span>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="w-full space-y-7 px-4 py-6 sm:space-y-9 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* WELCOME HERO */}
        <section className="relative isolate w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#142B49] via-[#193653] to-[#254967] p-5 text-white shadow-[0_10px_30px_rgba(20,43,73,0.14)] sm:rounded-[26px] sm:p-7 lg:p-10">
          <div className="pointer-events-none absolute -right-16 -top-20 -z-10 h-64 w-64 rounded-full bg-[#F47B20]/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-20 left-1/3 -z-10 h-52 w-52 rounded-full bg-white/5 blur-3xl" />

          <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5">
                <span className="h-2 w-2 rounded-full bg-[#F47B20]" />

                <span className="text-[10px] font-black uppercase tracking-[0.18em] text-orange-100">
                  {t("dashboardHeroLabel")}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl lg:text-4xl">
                {t("dashboardHello")}, {firstName}! 👋
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100/85 sm:text-base sm:leading-7">
                {t("dashboardWelcomeDescription")}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                  🚗 {t("dashboardRides")}
                </span>

                <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                  🛍️ {t("dashboardDeliveries")}
                </span>

                <span className="rounded-xl border border-white/10 bg-white/10 px-3 py-2 text-xs font-semibold text-white">
                  📦 {t("dashboardLogistics")}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-4 self-start rounded-2xl border border-white/15 bg-white/10 p-4 lg:self-center lg:p-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F47B20] text-3xl shadow-lg sm:h-16 sm:w-16">
                👋
              </div>

              <div>
                <p className="text-sm font-extrabold text-white">
                  {t("dashboardWelcomeBack")}
                </p>

                <p className="mt-1 text-xs text-blue-100/75">
                  {t("dashboardReadyToStart")}
                </p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#FDBA74] via-[#F47B20] to-[#EA580C]" />
        </section>

        {/* SERVICE SELECTION */}
        <section className="w-full space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-[#D96510]">
                {t("dashboardGetStarted")}
              </p>

              <h2 className="mt-1 text-xl font-black tracking-tight text-[#142B49] sm:text-2xl">
                {t("dashboardChooseService")}
              </h2>

              <p className="mt-1 text-sm text-[#888078] sm:text-base">
                {t("dashboardSelectApprovedService")}
              </p>
            </div>

            <span className="w-fit rounded-full border border-[#F3D5BE] bg-[#FFF1E6] px-4 py-2 text-xs font-extrabold text-[#C66A19]">
              {services.length} {t("dashboardServicesAvailable")}
            </span>
          </div>

          {/* SERVICE CARDS */}
          <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-3">
            {services.map((service) => {
              const meta = SERVICE_META[service];

              return (
                <button
                  key={service}
                  type="button"
                  onClick={() => router.push(meta.path)}
                  className="group relative flex min-h-[180px] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#F0E5DC] bg-white p-5 text-left shadow-[0_4px_20px_rgba(35,35,35,0.035)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F47B20] hover:shadow-[0_12px_30px_rgba(244,123,32,0.11)] active:scale-[0.99] sm:min-h-[195px] sm:p-6 lg:p-7"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#FFF2E8] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                  <div className="relative flex w-full items-start justify-between gap-3">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl text-white shadow-md shadow-orange-200/40 transition-transform duration-200 group-hover:scale-105 sm:h-16 sm:w-16 ${meta.color}`}
                    >
                      {meta.icon}
                    </span>

                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFF1E6] text-lg font-bold text-[#D96510] transition-all duration-200 group-hover:bg-[#F47B20] group-hover:text-white">
                      →
                    </span>
                  </div>

                  <div className="relative mt-5 min-w-0">
                    <h3 className="break-words text-base font-black text-[#142B49] sm:text-lg">
                      {t(meta.labelKey)}
                    </h3>

                    <p className="mt-1.5 text-sm leading-5 text-[#888078]">
                      {t(meta.descriptionKey)}
                    </p>
                  </div>

                  <div className="relative mt-auto flex items-center gap-2 pt-4 text-xs font-extrabold text-[#C66A19]">
                    <span>{t("dashboardOpenDashboard")}</span>

                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 h-1 w-0 rounded-r-full bg-[#F47B20] transition-all duration-300 group-hover:w-full" />
                </button>
              );
            })}
          </div>
        </section>

        {/* FOOTER INFORMATION */}
        <section className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#F0E5DC] bg-white px-5 py-5 shadow-sm sm:flex-row sm:px-7">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1E6] text-xl">
              ✨
            </div>

            <div>
              <p className="text-sm font-extrabold text-[#142B49]">
                {t("dashboardOneAccountMultipleServices")}
              </p>

              <p className="mt-1 text-xs text-[#888078]">
                {t("dashboardManageWorkDescription")}
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold text-[#A49A91]">
            JUOne Captain · {t("dashboardAllRightsReserved")}
          </span>
        </section>
      </div>
    </main>
  );
}








