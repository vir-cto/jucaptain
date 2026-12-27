// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import {
//   GoogleMap,
//   MarkerF,
//   PolylineF,
//   DirectionsRenderer,
//   useJsApiLoader,
// } from "@react-google-maps/api";
// import { onAuthStateChanged } from "firebase/auth";
// import {
//   collection,
//   doc,
//   onSnapshot,
//   query,
//   serverTimestamp,
//   updateDoc,
//   where,
// } from "firebase/firestore";
// import { auth, db } from "@/lib/firebase";
// import { writeCaptainLocation } from "@/services/firebase/firestore";

// /* -------------------------------------------------------------------------- */
// /* Types                                                                      */
// /* -------------------------------------------------------------------------- */

// export type LatLng = { lat: number; lng: number };

// export type OfferPin = {
//   id: string;
//   lat: number;
//   lng: number;
//   title?: string;
//   serviceType?: string;
// };

// export type ActiveJobPins = {
//   orderId?: string;
//   pickup: LatLng;
//   drop?: LatLng;
//   waypoints?: LatLng[];
//   title?: string;
//   status?: string;
//   serviceType?: string;
// };

// export type CaptainLiveMapProps = {
//   isOnline?: boolean;
//   activeJob?: ActiveJobPins | null;
//   className?: string;
//   showHud?: boolean;
// };

// /* -------------------------------------------------------------------------- */
// /* Constants & Helpers                                                        */
// /* -------------------------------------------------------------------------- */

// const GUNTUR_FALLBACK: LatLng = { lat: 16.3067, lng: 80.4365 };

// const MAP_CONTAINER_STYLE: React.CSSProperties = {
//   width: "100%",
//   height: "100%",
// };

// const MAP_OPTIONS: google.maps.MapOptions = {
//   disableDefaultUI: true,
//   zoomControl: false,
//   mapTypeControl: false,
//   streetViewControl: false,
//   fullscreenControl: false,
//   clickableIcons: false,
//   gestureHandling: "greedy",
//   styles: [
//     { featureType: "poi", stylers: [{ visibility: "off" }] },
//     { featureType: "transit", stylers: [{ visibility: "off" }] },
//   ],
// };

// export function haversineMeters(a: LatLng, b: LatLng): number {
//   const R = 6371000;
//   const toRad = (d: number) => (d * Math.PI) / 180;
//   const dLat = toRad(b.lat - a.lat);
//   const dLng = toRad(b.lng - a.lng);
//   const s1 = Math.sin(dLat / 2);
//   const s2 = Math.sin(dLng / 2);
//   const h =
//     s1 * s1 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * s2 * s2;

//   return 2 * R * Math.asin(Math.sqrt(h));
// }

// export function pointLatLng(point?: {
//   latitude?: number;
//   longitude?: number;
//   lat?: number;
//   lng?: number;
// }): LatLng | null {
//   if (!point) return null;

//   const lat = point.latitude ?? point.lat;
//   const lng = point.longitude ?? point.lng;

//   if (typeof lat !== "number" || typeof lng !== "number") return null;
//   if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

//   return { lat, lng };
// }

// /* -------------------------------------------------------------------------- */
// /* Component                                                                  */
// /* -------------------------------------------------------------------------- */

// export default function CaptainLiveMap({
//   isOnline = false,
//   activeJob = null,
//   className = "h-[48vh]",
//   showHud = true,
// }: CaptainLiveMapProps) {
//   const { isLoaded, loadError } = useJsApiLoader({
//     googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
//   });

//   const [captainId, setCaptainId] = useState<string | null>(null);
//   const [pos, setPos] = useState<LatLng | null>(null);
//   const [heading, setHeading] = useState<number | null>(null);
//   const [locationError, setLocationError] = useState("");
//   const [offers, setOffers] = useState<OfferPin[]>([]);

//   const [directions, setDirections] =
//     useState<google.maps.DirectionsResult | null>(null);
//   const [distanceText, setDistanceText] = useState<string>("");
//   const [durationText, setDurationText] = useState<string>("");

//   const mapRef = useRef<google.maps.Map | null>(null);
//   const lastSent = useRef<{ pos: LatLng; at: number } | null>(null);
//   const lastDirectionsAt = useRef<number>(0);

//   const onMapLoad = useCallback((map: google.maps.Map) => {
//     mapRef.current = map;
//   }, []);

//   // Subscribe to auth -> captainId
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (user) => {
//       setCaptainId(user ? user.uid : null);
//     });

//     return () => unsub();
//   }, []);

//   // Determine current navigation phase (Pickup vs Drop)
//   const isDropPhase = useMemo(() => {
//     if (!activeJob?.status) return false;

//     const s = activeJob.status.toUpperCase();

//     return (
//       s === "IN_PROGRESS" ||
//       s === "IN_TRANSIT" ||
//       s === "TRANSPORT" ||
//       s === "PIN_VERIFIED" ||
//       s === "ARRIVED_DROP" ||
//       s === "DELIVERING" ||
//       s === "UNLOADING" ||
//       s === "REASSEMBLY"
//     );
//   }, [activeJob?.status]);

//   const navTarget = useMemo(() => {
//     if (!activeJob) return null;

//     if (isDropPhase && activeJob.drop) {
//       return activeJob.drop;
//     }

//     return activeJob.pickup;
//   }, [activeJob, isDropPhase]);

//   // Realtime GPS tracking and Firestore location publisher
//   useEffect(() => {
//     if (typeof window === "undefined" || !navigator.geolocation) {
//       setLocationError("Geolocation is not supported on this device.");
//       return;
//     }

//     const watchId = navigator.geolocation.watchPosition(
//       (p) => {
//         const next: LatLng = {
//           lat: p.coords.latitude,
//           lng: p.coords.longitude,
//         };

//         const currentHeading = p.coords.heading ?? null;
//         if (currentHeading !== null) setHeading(currentHeading);

//         const now = Date.now();
//         const prev = lastSent.current;
//         const movedFar = !prev || haversineMeters(prev.pos, next) > 15;
//         const timeOk = !prev || now - prev.at > 3500;

//         if (movedFar || timeOk) {
//           setPos(next);
//           lastSent.current = { pos: next, at: now };

//           if (mapRef.current) {
//             const c = mapRef.current.getCenter();

//             if (c) {
//               const center = { lat: c.lat(), lng: c.lng() };

//               if (haversineMeters(center, next) > 50) {
//                 mapRef.current.panTo(next);
//               }
//             } else {
//               mapRef.current.panTo(next);
//             }
//           }

//           if (captainId) {
//             writeCaptainLocation(captainId, {
//               latitude: next.lat,
//               longitude: next.lng,
//               accuracyMeters: p.coords.accuracy || 10,
//               heading: p.coords.heading ?? undefined,
//               speedKmh: p.coords.speed ? p.coords.speed * 3.6 : undefined,
//               onlineStatus: isOnline ? "ONLINE" : "OFFLINE",
//               availabilityStatus: activeJob ? "BUSY" : "AVAILABLE",
//             }).catch(() => {});

//             if (activeJob?.orderId) {
//               updateDoc(doc(db, "orders", activeJob.orderId), {
//                 captainLocation: {
//                   latitude: next.lat,
//                   longitude: next.lng,
//                   heading: p.coords.heading ?? 0,
//                   speedKmh: p.coords.speed ? p.coords.speed * 3.6 : 0,
//                   updatedAt: serverTimestamp(),
//                 },
//               }).catch(() => {});
//             }
//           }
//         }

//         setLocationError("");
//       },
//       (err) => {
//         if (err.code === err.PERMISSION_DENIED) {
//           setLocationError(
//             "Location permission denied. Please allow location access."
//           );
//         } else {
//           setLocationError("Unable to acquire high-accuracy GPS signal.");
//         }
//       },
//       {
//         enableHighAccuracy: true,
//         maximumAge: 3000,
//         timeout: 10000,
//       }
//     );

//     return () => navigator.geolocation.clearWatch(watchId);
//   }, [captainId, isOnline, activeJob]);

//   // Calculate Turn-by-Turn Route using Google DirectionsService
//   useEffect(() => {
//     if (!isLoaded || typeof google === "undefined" || !pos || !navTarget) {
//       setDirections(null);
//       return;
//     }

//     const now = Date.now();

//     if (now - lastDirectionsAt.current < 8000 && directions) {
//       return;
//     }

//     const directionsService = new google.maps.DirectionsService();
//     const waypoints: google.maps.DirectionsWaypoint[] = [];

//     if (activeJob?.waypoints && !isDropPhase) {
//       for (const wp of activeJob.waypoints) {
//         waypoints.push({ location: wp, stopover: true });
//       }
//     }

//     directionsService.route(
//       {
//         origin: pos,
//         destination: navTarget,
//         waypoints: waypoints.length > 0 ? waypoints : undefined,
//         travelMode: google.maps.TravelMode.DRIVING,
//       },
//       (result, status) => {
//         lastDirectionsAt.current = Date.now();

//         if (status === google.maps.DirectionsStatus.OK && result) {
//           setDirections(result);

//           const leg = result.routes[0]?.legs[0];

//           if (leg) {
//             setDistanceText(leg.distance?.text || "");
//             setDurationText(leg.duration?.text || "");
//           }
//         } else {
//           const distM = haversineMeters(pos, navTarget);
//           const distKm = (distM / 1000).toFixed(1);

//           setDistanceText(`${distKm} km`);

//           const approxMinutes = Math.max(1, Math.round(distM / 400));
//           setDurationText(`${approxMinutes} min`);
//         }
//       }
//     );
//   }, [isLoaded, pos, navTarget, isDropPhase, activeJob]);

//   // Listen to open offers when there is no active job
//   useEffect(() => {
//     if (!captainId || activeJob) {
//       setOffers([]);
//       return;
//     }

//     const unsubs: Array<() => void> = [];

//     const extractPins = (
//       snapshot: {
//         docs: Array<{ id: string; data: () => Record<string, unknown> }>;
//       },
//       source: "order" | "job"
//     ): OfferPin[] => {
//       const pins: OfferPin[] = [];

//       for (const docSnap of snapshot.docs) {
//         const d = docSnap.data();

//         const lat =
//           Number(d.pickupLat) ||
//           Number((d.pickup as { lat?: number })?.lat) ||
//           Number(
//             (d.pickupLocation as { latitude?: number })?.latitude
//           );

//         const lng =
//           Number(d.pickupLng) ||
//           Number((d.pickup as { lng?: number })?.lng) ||
//           Number(
//             (d.pickupLocation as { longitude?: number })?.longitude
//           );

//         if (!Number.isFinite(lat) || !Number.isFinite(lng)) continue;

//         pins.push({
//           id: `${source}_${docSnap.id}`,
//           lat,
//           lng,
//           title:
//             typeof d.title === "string"
//               ? d.title
//               : source === "order"
//                 ? "Delivery offer"
//                 : "Job offer",
//           serviceType:
//             typeof d.serviceType === "string"
//               ? d.serviceType
//               : undefined,
//         });
//       }

//       return pins;
//     };

//     try {
//       const q1 = query(
//         collection(db, "order_assignments"),
//         where("captainId", "==", captainId),
//         where("status", "==", "OFFERED")
//       );

//       unsubs.push(
//         onSnapshot(q1, (snap) => {
//           setOffers((prev) => [
//             ...prev.filter((p) => !p.id.startsWith("order_")),
//             ...extractPins(snap, "order"),
//           ]);
//         })
//       );
//     } catch {
//       /* ignore */
//     }

//     try {
//       const q2 = query(
//         collection(db, "offers"),
//         where("captainId", "==", captainId),
//         where("status", "==", "OFFERED")
//       );

//       unsubs.push(
//         onSnapshot(q2, (snap) => {
//           setOffers((prev) => [
//             ...prev.filter((p) => !p.id.startsWith("job_")),
//             ...extractPins(snap, "job"),
//           ]);
//         })
//       );
//     } catch {
//       /* ignore */
//     }

//     return () => unsubs.forEach((u) => u());
//   }, [captainId, activeJob]);

//   // Center coordinate
//   const center = pos ?? activeJob?.pickup ?? GUNTUR_FALLBACK;

//   // Fallback straight-line polyline if Directions API is not available
//   const fallbackRoutePath = useMemo(() => {
//     if (!activeJob?.pickup || directions) return null;

//     const pts: LatLng[] = [];

//     if (pos) pts.push(pos);

//     if (!isDropPhase) {
//       pts.push(activeJob.pickup);
//     } else if (activeJob.drop) {
//       pts.push(activeJob.drop);
//     }

//     return pts.length >= 2 ? pts : null;
//   }, [pos, activeJob, isDropPhase, directions]);

//   // Google Maps custom pin icons
//   const icons = useMemo(() => {
//     if (!isLoaded || typeof google === "undefined") return null;

//     return {
//       captain: {
//         path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
//         scale: 6,
//         rotation: heading ?? 0,
//         fillColor: "#142B49",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 2,
//       } as google.maps.Symbol,

//       offer: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 7,
//         fillColor: "#F47B20",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 2,
//       } as google.maps.Symbol,

//       pickup: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 9,
//         fillColor: "#16a34a",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 3,
//       } as google.maps.Symbol,

//       drop: {
//         path: google.maps.SymbolPath.CIRCLE,
//         scale: 9,
//         fillColor: "#dc2626",
//         fillOpacity: 1,
//         strokeColor: "#ffffff",
//         strokeWeight: 3,
//       } as google.maps.Symbol,
//     };
//   }, [isLoaded, heading]);

//   /* ------------------------------------------------------------------------ */
//   /* Loading and Error UI                                                     */
//   /* ------------------------------------------------------------------------ */

//   if (loadError) {
//     return (
//       <div
//         className={`flex items-center justify-center rounded-2xl border border-red-200 bg-white p-6 shadow-sm ${className}`}
//       >
//         <div className="max-w-xs text-center">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl font-bold text-red-600">
//             !
//           </div>

//           <p className="mt-4 text-base font-extrabold text-[#142B49]">
//             Google Maps failed to load
//           </p>

//           <p className="mt-2 text-xs leading-5 text-[#888078]">
//             Check API Key restrictions.
//           </p>
//         </div>
//       </div>
//     );
//   }

//   if (!isLoaded || !icons) {
//     return (
//       <div
//         className={`flex items-center justify-center rounded-2xl border border-[#E9E2DC] bg-white p-6 shadow-sm ${className}`}
//       >
//         <div className="text-center">
//           <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1E7]">
//             <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-[#F5DCC7] border-t-[#F47B20]" />
//           </div>

//           <p className="mt-4 text-sm font-extrabold text-[#142B49]">
//             Loading live tracking map...
//           </p>

//           <p className="mt-1.5 text-xs text-[#999087]">
//             Please wait a moment
//           </p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div
//       className={`relative w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] shadow-[0_8px_28px_rgba(20,43,73,0.09)] ${className}`}
//     >
//       {/* Top Left: Online/Offline Chip */}
//       <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
//         <span
//           className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-extrabold shadow-lg backdrop-blur-md ${
//             isOnline
//               ? "border-emerald-100 bg-white/95 text-emerald-700"
//               : "border-[#E9E2DC] bg-white/95 text-[#777777]"
//           }`}
//         >
//           <span
//             className={`h-2.5 w-2.5 rounded-full ${
//               isOnline ? "animate-pulse bg-emerald-500" : "bg-gray-400"
//             }`}
//           />
//           {isOnline ? "Online" : "Offline"}
//         </span>
//       </div>

//       {/* Top Right: Realtime Navigation HUD */}
//       {showHud && activeJob && (distanceText || durationText) && (
//         <div className="absolute right-3 top-3 z-10 max-w-[68%] rounded-2xl border border-[#E9E2DC] bg-white/95 p-3 shadow-lg backdrop-blur-md sm:right-4 sm:top-4 sm:max-w-none sm:p-4">
//           <div className="flex items-center gap-3">
//             <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-lg text-[#D96510]">
//               <span>🧭</span>
//             </div>

//             <div className="min-w-0">
//               <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
//                 {isDropPhase ? "To Destination" : "To Pickup"}
//               </div>

//               <div className="mt-1 break-words text-sm font-black text-[#142B49]">
//                 {distanceText} <span className="text-[#F47B20]">•</span>{" "}
//                 {durationText}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* GPS Error Alert */}
//       {locationError && (
//         <div className="absolute inset-x-3 top-[4.5rem] z-10 flex items-start gap-2 rounded-xl border border-amber-200 bg-white/95 px-3.5 py-3 text-xs font-semibold leading-5 text-amber-800 shadow-lg backdrop-blur-sm sm:inset-x-4">
//           <span className="shrink-0 text-base">⚠️</span>
//           <span>{locationError}</span>
//         </div>
//       )}

//       {/* Recenter Button */}
//       <button
//         type="button"
//         onClick={() => {
//           if (pos && mapRef.current) {
//             mapRef.current.panTo(pos);
//             mapRef.current.setZoom(16);
//           }
//         }}
//         className="absolute bottom-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-[#142B49] text-xl text-white shadow-[0_5px_18px_rgba(20,43,73,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F47B20] active:scale-95"
//         title="Recenter location"
//         aria-label="Recenter location"
//       >
//         🎯
//       </button>

//       {/* Google Map View */}
//       <GoogleMap
//         mapContainerStyle={MAP_CONTAINER_STYLE}
//         center={center}
//         zoom={15}
//         options={MAP_OPTIONS}
//         onLoad={onMapLoad}
//       >
//         {/* Real Captain GPS Marker */}
//         {pos && (
//           <MarkerF
//             position={pos}
//             icon={icons.captain}
//             title="Captain Current Location"
//             zIndex={100}
//           />
//         )}

//         {/* Pickup Marker */}
//         {activeJob?.pickup && (
//           <MarkerF
//             position={activeJob.pickup}
//             icon={icons.pickup}
//             title={activeJob.title || "Customer Pickup"}
//             zIndex={60}
//           />
//         )}

//         {/* Drop Destination Marker */}
//         {activeJob?.drop && (
//           <MarkerF
//             position={activeJob.drop}
//             icon={icons.drop}
//             title="Drop Destination"
//             zIndex={60}
//           />
//         )}

//         {/* Directions Service Rendered Route */}
//         {directions && (
//           <DirectionsRenderer
//             directions={directions}
//             options={{
//               suppressMarkers: true,
//               polylineOptions: {
//                 strokeColor: isDropPhase ? "#F47B20" : "#16a34a",
//                 strokeWeight: 5,
//                 strokeOpacity: 0.9,
//               },
//             }}
//           />
//         )}

//         {/* Geodesic Fallback Polyline */}
//         {fallbackRoutePath && (
//           <PolylineF
//             path={fallbackRoutePath}
//             options={{
//               strokeColor: isDropPhase ? "#F47B20" : "#16a34a",
//               strokeOpacity: 0.9,
//               strokeWeight: 4,
//             }}
//           />
//         )}

//         {/* Nearby Offers (when idle) */}
//         {!activeJob &&
//           offers.map((o) => (
//             <MarkerF
//               key={o.id}
//               position={{ lat: o.lat, lng: o.lng }}
//               icon={icons.offer}
//               title={
//                 o.serviceType
//                   ? `${o.title} · ${o.serviceType}`
//                   : o.title
//               }
//               zIndex={20}
//             />
//           ))}
//       </GoogleMap>
//     </div>
//   );
// }















"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  GoogleMap,
  MarkerF,
  PolylineF,
  DirectionsRenderer,
  useJsApiLoader,
} from "@react-google-maps/api";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";
import { writeCaptainLocation } from "@/services/firebase/firestore";
import { useLanguage } from "@/i18n/LanguageContext";

/* Types */

export type LatLng = { lat: number; lng: number };

export type OfferPin = {
  id: string;
  lat: number;
  lng: number;
  title?: string;
  serviceType?: string;
};

export type ActiveJobPins = {
  orderId?: string;
  pickup: LatLng;
  drop?: LatLng;
  waypoints?: LatLng[];
  title?: string;
  status?: string;
  serviceType?: string;
};

export type CaptainLiveMapProps = {
  isOnline?: boolean;
  activeJob?: ActiveJobPins | null;
  className?: string;
  showHud?: boolean;
};

/* Constants & Helpers */

const GUNTUR_FALLBACK: LatLng = {
  lat: 16.3067,
  lng: 80.4365,
};

const MAP_CONTAINER_STYLE: React.CSSProperties = {
  width: "100%",
  height: "100%",
};

const MAP_OPTIONS: google.maps.MapOptions = {
  disableDefaultUI: true,
  zoomControl: false,
  mapTypeControl: false,
  streetViewControl: false,
  fullscreenControl: false,
  clickableIcons: false,
  gestureHandling: "greedy",
  styles: [
    { featureType: "poi", stylers: [{ visibility: "off" }] },
    { featureType: "transit", stylers: [{ visibility: "off" }] },
  ],
};

export function haversineMeters(a: LatLng, b: LatLng): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s1 = Math.sin(dLat / 2);
  const s2 = Math.sin(dLng / 2);

  const h =
    s1 * s1 +
    Math.cos(toRad(a.lat)) *
      Math.cos(toRad(b.lat)) *
      s2 *
      s2;

  return 2 * R * Math.asin(Math.sqrt(h));
}

export function pointLatLng(point?: {
  latitude?: number;
  longitude?: number;
  lat?: number;
  lng?: number;
}): LatLng | null {
  if (!point) return null;

  const lat = point.latitude ?? point.lat;
  const lng = point.longitude ?? point.lng;

  if (typeof lat !== "number" || typeof lng !== "number") {
    return null;
  }

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return null;
  }

  return { lat, lng };
}

/* Component */

export default function CaptainLiveMap({
  isOnline = false,
  activeJob = null,
  className = "h-[48vh]",
  showHud = true,
}: CaptainLiveMapProps) {
  const { t } = useLanguage();

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey:
      process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const [captainId, setCaptainId] = useState<string | null>(null);
  const [pos, setPos] = useState<LatLng | null>(null);
  const [heading, setHeading] = useState<number | null>(null);

  const [locationError, setLocationError] = useState<
    | "unsupported"
    | "permission"
    | "gps"
    | ""
  >("");

  const [offers, setOffers] = useState<OfferPin[]>([]);

  const [directions, setDirections] =
    useState<google.maps.DirectionsResult | null>(null);

  const [distanceText, setDistanceText] = useState("");
  const [durationText, setDurationText] = useState("");

  const mapRef = useRef<google.maps.Map | null>(null);
  const lastSent = useRef<{ pos: LatLng; at: number } | null>(null);
  const lastDirectionsAt = useRef<number>(0);

  const onMapLoad = useCallback((map: google.maps.Map) => {
    mapRef.current = map;
  }, []);

  /* Authentication */

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setCaptainId(user ? user.uid : null);
    });

    return () => unsub();
  }, []);

  /* Determine Navigation Phase */

  const isDropPhase = useMemo(() => {
    if (!activeJob?.status) return false;

    const s = activeJob.status.toUpperCase();

    return (
      s === "IN_PROGRESS" ||
      s === "IN_TRANSIT" ||
      s === "TRANSPORT" ||
      s === "PIN_VERIFIED" ||
      s === "ARRIVED_DROP" ||
      s === "DELIVERING" ||
      s === "UNLOADING" ||
      s === "REASSEMBLY"
    );
  }, [activeJob?.status]);

  const navTarget = useMemo(() => {
    if (!activeJob) return null;

    if (isDropPhase && activeJob.drop) {
      return activeJob.drop;
    }

    return activeJob.pickup;
  }, [activeJob, isDropPhase]);

  /* Realtime GPS Tracking and Firestore Location Publisher */

  useEffect(() => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      setLocationError("unsupported");
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (p) => {
        const next: LatLng = {
          lat: p.coords.latitude,
          lng: p.coords.longitude,
        };

        const currentHeading = p.coords.heading ?? null;

        if (currentHeading !== null) {
          setHeading(currentHeading);
        }

        const now = Date.now();
        const prev = lastSent.current;

        const movedFar =
          !prev || haversineMeters(prev.pos, next) > 15;

        const timeOk = !prev || now - prev.at > 3500;

        if (movedFar || timeOk) {
          setPos(next);
          lastSent.current = { pos: next, at: now };

          if (mapRef.current) {
            const c = mapRef.current.getCenter();

            if (c) {
              const center = { lat: c.lat(), lng: c.lng() };

              if (haversineMeters(center, next) > 50) {
                mapRef.current.panTo(next);
              }
            } else {
              mapRef.current.panTo(next);
            }
          }

          if (captainId) {
            writeCaptainLocation(captainId, {
              latitude: next.lat,
              longitude: next.lng,
              accuracyMeters: p.coords.accuracy || 10,
              heading: p.coords.heading ?? undefined,
              speedKmh: p.coords.speed
                ? p.coords.speed * 3.6
                : undefined,
              onlineStatus: isOnline ? "ONLINE" : "OFFLINE",
              availabilityStatus: activeJob
                ? "BUSY"
                : "AVAILABLE",
            }).catch(() => {});

            if (activeJob?.orderId) {
              updateDoc(doc(db, "orders", activeJob.orderId), {
                captainLocation: {
                  latitude: next.lat,
                  longitude: next.lng,
                  heading: p.coords.heading ?? 0,
                  speedKmh: p.coords.speed
                    ? p.coords.speed * 3.6
                    : 0,
                  updatedAt: serverTimestamp(),
                },
              }).catch(() => {});
            }
          }
        }

        setLocationError("");
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setLocationError("permission");
        } else {
          setLocationError("gps");
        }
      },
      {
        enableHighAccuracy: true,
        maximumAge: 3000,
        timeout: 10000,
      }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [captainId, isOnline, activeJob]);

  /* Calculate Turn-by-Turn Route */

  useEffect(() => {
    if (
      !isLoaded ||
      typeof google === "undefined" ||
      !pos ||
      !navTarget
    ) {
      setDirections(null);
      return;
    }

    const now = Date.now();

    if (now - lastDirectionsAt.current < 8000 && directions) {
      return;
    }

    const directionsService = new google.maps.DirectionsService();
    const waypoints: google.maps.DirectionsWaypoint[] = [];

    if (activeJob?.waypoints && !isDropPhase) {
      for (const wp of activeJob.waypoints) {
        waypoints.push({ location: wp, stopover: true });
      }
    }

    directionsService.route(
      {
        origin: pos,
        destination: navTarget,
        waypoints: waypoints.length > 0 ? waypoints : undefined,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        lastDirectionsAt.current = Date.now();

        if (
          status === google.maps.DirectionsStatus.OK &&
          result
        ) {
          setDirections(result);

          const leg = result.routes[0]?.legs[0];

          if (leg) {
            setDistanceText(leg.distance?.text || "");
            setDurationText(leg.duration?.text || "");
          }
        } else {
          const distM = haversineMeters(pos, navTarget);
          const distKm = (distM / 1000).toFixed(1);

          setDistanceText(`${distKm} km`);

          const approxMinutes = Math.max(
            1,
            Math.round(distM / 400)
          );

          setDurationText(`${approxMinutes} min`);
        }
      }
    );
  }, [isLoaded, pos, navTarget, isDropPhase, activeJob]);

  /* Listen to Open Offers */

  useEffect(() => {
    if (!captainId || activeJob) {
      setOffers([]);
      return;
    }

    const unsubs: Array<() => void> = [];

    const extractPins = (
      snapshot: {
        docs: Array<{
          id: string;
          data: () => Record<string, unknown>;
        }>;
      },
      source: "order" | "job"
    ): OfferPin[] => {
      const pins: OfferPin[] = [];

      for (const docSnap of snapshot.docs) {
        const d = docSnap.data();

        const lat =
          Number(d.pickupLat) ||
          Number((d.pickup as { lat?: number })?.lat) ||
          Number(
            (d.pickupLocation as { latitude?: number })?.latitude
          );

        const lng =
          Number(d.pickupLng) ||
          Number((d.pickup as { lng?: number })?.lng) ||
          Number(
            (d.pickupLocation as { longitude?: number })?.longitude
          );

        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          continue;
        }

        pins.push({
          id: `${source}_${docSnap.id}`,
          lat,
          lng,
          title:
            typeof d.title === "string"
              ? d.title
              : source === "order"
                ? t("mapDeliveryOffer")
                : t("mapJobOffer"),
          serviceType:
            typeof d.serviceType === "string"
              ? d.serviceType
              : undefined,
        });
      }

      return pins;
    };

    try {
      const q1 = query(
        collection(db, "order_assignments"),
        where("captainId", "==", captainId),
        where("status", "==", "OFFERED")
      );

      unsubs.push(
        onSnapshot(q1, (snap) => {
          setOffers((prev) => [
            ...prev.filter((p) => !p.id.startsWith("order_")),
            ...extractPins(snap, "order"),
          ]);
        })
      );
    } catch {
      /* Ignore */
    }

    try {
      const q2 = query(
        collection(db, "offers"),
        where("captainId", "==", captainId),
        where("status", "==", "OFFERED")
      );

      unsubs.push(
        onSnapshot(q2, (snap) => {
          setOffers((prev) => [
            ...prev.filter((p) => !p.id.startsWith("job_")),
            ...extractPins(snap, "job"),
          ]);
        })
      );
    } catch {
      /* Ignore */
    }

    return () => unsubs.forEach((u) => u());
  }, [captainId, activeJob, t]);

  /* Center Coordinate */

  const center = pos ?? activeJob?.pickup ?? GUNTUR_FALLBACK;

  /* Fallback Straight-line Polyline */

  const fallbackRoutePath = useMemo(() => {
    if (!activeJob?.pickup || directions) return null;

    const pts: LatLng[] = [];

    if (pos) pts.push(pos);

    if (!isDropPhase) {
      pts.push(activeJob.pickup);
    } else if (activeJob.drop) {
      pts.push(activeJob.drop);
    }

    return pts.length >= 2 ? pts : null;
  }, [pos, activeJob, isDropPhase, directions]);

  /* Google Maps Custom Pin Icons */

  const icons = useMemo(() => {
    if (!isLoaded || typeof google === "undefined") return null;

    return {
      captain: {
        path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
        scale: 6,
        rotation: heading ?? 0,
        fillColor: "#142B49",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      } as google.maps.Symbol,

      offer: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 7,
        fillColor: "#F47B20",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 2,
      } as google.maps.Symbol,

      pickup: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 9,
        fillColor: "#16a34a",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 3,
      } as google.maps.Symbol,

      drop: {
        path: google.maps.SymbolPath.CIRCLE,
        scale: 9,
        fillColor: "#dc2626",
        fillOpacity: 1,
        strokeColor: "#ffffff",
        strokeWeight: 3,
      } as google.maps.Symbol,
    };
  }, [isLoaded, heading]);

  /* Loading and Error UI */

  if (loadError) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-red-200 bg-white p-6 shadow-sm ${className}`}
      >
        <div className="max-w-xs text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-2xl font-bold text-red-600">
            !
          </div>

          <p className="mt-4 text-base font-extrabold text-[#142B49]">
            {t("mapGoogleLoadFailed")}
          </p>

          <p className="mt-2 text-xs leading-5 text-[#888078]">
            {t("mapCheckApiRestrictions")}
          </p>
        </div>
      </div>
    );
  }

  if (!isLoaded || !icons) {
    return (
      <div
        className={`flex items-center justify-center rounded-2xl border border-[#E9E2DC] bg-white p-6 shadow-sm ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1E7]">
            <span className="h-7 w-7 animate-spin rounded-full border-[3px] border-[#F5DCC7] border-t-[#F47B20]" />
          </div>

          <p className="mt-4 text-sm font-extrabold text-[#142B49]">
            {t("mapLoadingTracking")}
          </p>

          <p className="mt-1.5 text-xs text-[#999087]">
            {t("mapPleaseWait")}
          </p>
        </div>
      </div>
    );
  }

  const locationErrorMessage =
    locationError === "unsupported"
      ? t("mapLocationUnsupported")
      : locationError === "permission"
        ? t("mapPermissionDenied")
        : locationError === "gps"
          ? t("mapGpsUnavailable")
          : "";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl border border-[#E9E2DC] bg-[#FFFAF6] shadow-[0_8px_28px_rgba(20,43,73,0.09)] ${className}`}
    >
      {/* Top Left: Online/Offline Chip */}
      <div className="absolute left-3 top-3 z-10 sm:left-4 sm:top-4">
        <span
          className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-extrabold shadow-lg backdrop-blur-md ${
            isOnline
              ? "border-emerald-100 bg-white/95 text-emerald-700"
              : "border-[#E9E2DC] bg-white/95 text-[#777777]"
          }`}
        >
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isOnline
                ? "animate-pulse bg-emerald-500"
                : "bg-gray-400"
            }`}
          />
          {isOnline ? t("mapOnline") : t("mapOffline")}
        </span>
      </div>

      {/* Top Right: Realtime Navigation HUD */}
      {showHud && activeJob && (distanceText || durationText) && (
        <div className="absolute right-3 top-3 z-10 max-w-[68%] rounded-2xl border border-[#E9E2DC] bg-white/95 p-3 shadow-lg backdrop-blur-md sm:right-4 sm:top-4 sm:max-w-none sm:p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-lg text-[#D96510]">
              <span>🧭</span>
            </div>

            <div className="min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#D96510]">
                {isDropPhase
                  ? t("mapToDestination")
                  : t("mapToPickup")}
              </div>

              <div className="mt-1 break-words text-sm font-black text-[#142B49]">
                {distanceText}{" "}
                <span className="text-[#F47B20]">•</span>{" "}
                {durationText}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GPS Error Alert */}
      {locationErrorMessage && (
        <div className="absolute inset-x-3 top-[4.5rem] z-10 flex items-start gap-2 rounded-xl border border-amber-200 bg-white/95 px-3.5 py-3 text-xs font-semibold leading-5 text-amber-800 shadow-lg backdrop-blur-sm sm:inset-x-4">
          <span className="shrink-0 text-base">⚠️</span>
          <span>{locationErrorMessage}</span>
        </div>
      )}

      {/* Recenter Button */}
      <button
        type="button"
        onClick={() => {
          if (pos && mapRef.current) {
            mapRef.current.panTo(pos);
            mapRef.current.setZoom(16);
          }
        }}
        className="absolute bottom-4 right-4 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-white bg-[#142B49] text-xl text-white shadow-[0_5px_18px_rgba(20,43,73,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F47B20] active:scale-95"
        title={t("mapRecenter")}
        aria-label={t("mapRecenter")}
      >
        🎯
      </button>

      {/* Google Map View */}
      <GoogleMap
        mapContainerStyle={MAP_CONTAINER_STYLE}
        center={center}
        zoom={15}
        options={MAP_OPTIONS}
        onLoad={onMapLoad}
      >
        {/* Real Captain GPS Marker */}
        {pos && (
          <MarkerF
            position={pos}
            icon={icons.captain}
            title={t("mapCaptainCurrentLocation")}
            zIndex={100}
          />
        )}

        {/* Pickup Marker */}
        {activeJob?.pickup && (
          <MarkerF
            position={activeJob.pickup}
            icon={icons.pickup}
            title={activeJob.title || t("mapCustomerPickup")}
            zIndex={60}
          />
        )}

        {/* Drop Destination Marker */}
        {activeJob?.drop && (
          <MarkerF
            position={activeJob.drop}
            icon={icons.drop}
            title={t("mapDropDestination")}
            zIndex={60}
          />
        )}

        {/* Directions Service Rendered Route */}
        {directions && (
          <DirectionsRenderer
            directions={directions}
            options={{
              suppressMarkers: true,
              polylineOptions: {
                strokeColor: isDropPhase ? "#F47B20" : "#16a34a",
                strokeWeight: 5,
                strokeOpacity: 0.9,
              },
            }}
          />
        )}

        {/* Geodesic Fallback Polyline */}
        {fallbackRoutePath && (
          <PolylineF
            path={fallbackRoutePath}
            options={{
              strokeColor: isDropPhase ? "#F47B20" : "#16a34a",
              strokeOpacity: 0.9,
              strokeWeight: 4,
            }}
          />
        )}

        {/* Nearby Offers */}
        {!activeJob &&
          offers.map((o) => (
            <MarkerF
              key={o.id}
              position={{ lat: o.lat, lng: o.lng }}
              icon={icons.offer}
              title={
                o.serviceType
                  ? `${o.title} · ${o.serviceType}`
                  : o.title
              }
              zIndex={20}
            />
          ))}
      </GoogleMap>
    </div>
  );
}
