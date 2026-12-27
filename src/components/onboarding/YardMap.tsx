
// "use client";

// import { useEffect, useRef, useState, type KeyboardEvent } from "react";

// type Pin = {
//   latitude: number;
//   longitude: number;
// };

// type GMaps = {
//   maps: {
//     Map: new (el: HTMLElement, opts: Record<string, unknown>) => MapHandle;
//     Marker: new (opts: Record<string, unknown>) => MarkerHandle;
//     Geocoder: new () => {
//       geocode: (
//         req: Record<string, unknown>,
//         cb: (
//           results: Array<{ geometry: { location: LatLng } }> | null,
//           status: string
//         ) => void
//       ) => void;
//     };
//   };
// };

// type LatLng = {
//   lat: () => number;
//   lng: () => number;
// };

// type MapHandle = {
//   setCenter: (c: { lat: number; lng: number }) => void;
//   setZoom: (z: number) => void;
//   addListener: (
//     name: string,
//     fn: (event: { latLng?: LatLng }) => void
//   ) => void;
// };

// type MarkerHandle = {
//   setPosition: (c: { lat: number; lng: number } | LatLng) => void;
//   getPosition: () => LatLng | null | undefined;
//   getMap: () => MapHandle | null | undefined;
//   addListener: (name: string, fn: () => void) => void;
// };

// const SCRIPT_ID = "google-maps-js";

// function mapsApi() {
//   return (window as unknown as { google?: GMaps }).google;
// }

// export default function YardMap({
//   latitude,
//   longitude,
//   onChange,
// }: {
//   latitude: number | null;
//   longitude: number | null;
//   onChange: (pin: Pin) => void;
// }) {
//   const mapRef = useRef<HTMLDivElement>(null);
//   const markerRef = useRef<MarkerHandle | null>(null);
//   const onChangeRef = useRef(onChange);

//   const [query, setQuery] = useState("");
//   const [error, setError] = useState("");
//   const [gpsLoading, setGpsLoading] = useState(false);

//   useEffect(() => {
//     onChangeRef.current = onChange;
//   }, [onChange]);

//   useEffect(() => {
//     const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

//     if (!key || !mapRef.current) {
//       setError("Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY.");
//       return;
//     }

//     const start = () => {
//       const google = mapsApi();

//       if (!google || !mapRef.current || markerRef.current) return;

//       const center = {
//         lat: latitude ?? 16.5062,
//         lng: longitude ?? 80.648,
//       };

//       const map = new google.maps.Map(mapRef.current, {
//         center,
//         zoom: latitude ? 17 : 12,
//       });

//       const marker = new google.maps.Marker({
//         position: center,
//         map,
//         draggable: true,
//       });

//       markerRef.current = marker;

//       const save = (pos: LatLng) =>
//         onChangeRef.current({
//           latitude: Number(pos.lat().toFixed(6)),
//           longitude: Number(pos.lng().toFixed(6)),
//         });

//       marker.addListener("dragend", () => {
//         const pos = marker.getPosition();
//         if (pos) save(pos);
//       });

//       map.addListener("click", (event) => {
//         if (!event.latLng) return;
//         marker.setPosition(event.latLng);
//         save(event.latLng);
//       });
//     };

//     if (mapsApi()) start();
//     else {
//       let script = document.getElementById(
//         SCRIPT_ID
//       ) as HTMLScriptElement | null;

//       if (!script) {
//         script = document.createElement("script");
//         script.id = SCRIPT_ID;
//         script.src = `https://maps.googleapis.com/maps/api/js?key=${key}`;
//         script.async = true;
//         document.head.appendChild(script);
//       }

//       script.addEventListener("load", start);
//     }
//   }, [latitude, longitude]);

//   function moveTo(pin: Pin) {
//     const point = {
//       lat: pin.latitude,
//       lng: pin.longitude,
//     };

//     markerRef.current?.setPosition(point);
//     markerRef.current?.getMap()?.setCenter(point);
//     markerRef.current?.getMap()?.setZoom(17);

//     onChange(pin);
//   }

//   function search() {
//     const google = mapsApi();

//     if (!google || !query.trim()) return;

//     new google.maps.Geocoder().geocode(
//       {
//         address: query,
//         componentRestrictions: { country: "IN" },
//       },
//       (results, status) => {
//         const loc = results?.[0]?.geometry.location;

//         if (status !== "OK" || !loc) {
//           return setError("No place found.");
//         }

//         setError("");

//         moveTo({
//           latitude: Number(loc.lat().toFixed(6)),
//           longitude: Number(loc.lng().toFixed(6)),
//         });
//       }
//     );
//   }

//   function useGps() {
//     setGpsLoading(true);

//     navigator.geolocation.getCurrentPosition(
//       (p) => {
//         setGpsLoading(false);
//         setError("");

//         moveTo({
//           latitude: Number(p.coords.latitude.toFixed(6)),
//           longitude: Number(p.coords.longitude.toFixed(6)),
//         });
//       },
//       () => {
//         setGpsLoading(false);
//         setError("Allow location, or search and drop the pin.");
//       }
//     );
//   }

//   return (
//     <div className="w-full space-y-4">
//       {/* Search and GPS Controls */}
//       <div className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_14px_rgba(20,43,73,0.04)] sm:p-4">
//         <div className="mb-3 flex items-center gap-2">
//           <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF0E4] text-[#D96510]">
//             <svg
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="h-4 w-4"
//               aria-hidden="true"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
//               />
//               <circle cx="12" cy="10" r="2.5" />
//             </svg>
//           </span>

//           <div>
//             <h3 className="text-sm font-extrabold text-[#142B49]">
//               Yard location
//             </h3>
//             <p className="text-xs text-[#888078]">
//               Find your yard or select a location on the map
//             </p>
//           </div>
//         </div>

//         <div className="flex flex-col gap-2 sm:flex-row">
//           <div className="relative min-w-0 flex-1">
//             <svg
//               viewBox="0 0 24 24"
//               fill="none"
//               stroke="currentColor"
//               strokeWidth="2"
//               className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999087]"
//               aria-hidden="true"
//             >
//               <circle cx="11" cy="11" r="7" />
//               <path d="m20 20-4-4" />
//             </svg>

//             <input
//               className="min-h-11 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-2.5 pl-10 pr-3 text-sm text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15"
//               placeholder="Search the yard location..."
//               value={query}
//               onChange={(e) => setQuery(e.target.value)}
//               onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
//                 if (e.key === "Enter") {
//                   e.preventDefault();
//                   search();
//                 }
//               }}
//             />
//           </div>

//           <div className="flex gap-2">
//             <button
//               type="button"
//               className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30 focus:ring-offset-2 sm:flex-none"
//               onClick={search}
//             >
//               <svg
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="2"
//                 className="h-4 w-4"
//                 aria-hidden="true"
//               >
//                 <circle cx="11" cy="11" r="7" />
//                 <path d="m20 20-4-4" />
//               </svg>
//               Search
//             </button>

//             <button
//               type="button"
//               className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-4 py-2.5 text-sm font-bold text-[#142B49] transition-all hover:border-[#F47B20] hover:bg-[#FFF7F0] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
//               onClick={useGps}
//               disabled={gpsLoading}
//             >
//               {gpsLoading ? (
//                 <svg
//                   className="h-4 w-4 animate-spin"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   aria-hidden="true"
//                 >
//                   <circle
//                     cx="12"
//                     cy="12"
//                     r="9"
//                     stroke="currentColor"
//                     strokeWidth="3"
//                     opacity=".25"
//                   />
//                   <path
//                     d="M21 12a9 9 0 0 0-9-9"
//                     stroke="currentColor"
//                     strokeWidth="3"
//                     strokeLinecap="round"
//                   />
//                 </svg>
//               ) : (
//                 <svg
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   className="h-4 w-4"
//                   aria-hidden="true"
//                 >
//                   <circle cx="12" cy="12" r="3" />
//                   <path
//                     strokeLinecap="round"
//                     d="M12 2v3m0 14v3M2 12h3m14 0h3"
//                   />
//                 </svg>
//               )}
//               {gpsLoading ? "Locating..." : "Use GPS"}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Map */}
//       <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.07)]">
//         <div className="flex items-center justify-between border-b border-[#EEE7E1] bg-[#FFFAF6] px-4 py-3">
//           <div className="flex items-center gap-2">
//             <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
//             <span className="text-xs font-bold text-[#142B49]">
//               Map selection
//             </span>
//           </div>
//           <span className="text-[11px] font-medium text-[#888078]">
//             Drag the pin or tap the map
//           </span>
//         </div>

//         <div
//           ref={mapRef}
//           className="h-64 w-full bg-[#F5F0EB] sm:h-80"
//         />
//       </div>

//       {/* Coordinates Information */}
//       <div
//         className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 transition-colors ${
//           latitude != null
//             ? "border-[#D9E9DD] bg-[#F4FAF5]"
//             : "border-[#E9E2DC] bg-[#FFFAF6]"
//         }`}
//       >
//         <span
//           className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
//             latitude != null
//               ? "bg-[#E1F1E5] text-[#26834A]"
//               : "bg-[#FFF0E4] text-[#D96510]"
//           }`}
//         >
//           <svg
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             className="h-4 w-4"
//             aria-hidden="true"
//           >
//             <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
//             <circle cx="12" cy="10" r="2.5" />
//           </svg>
//         </span>

//         <div className="min-w-0 flex-1">
//           <p className="text-xs font-bold text-[#142B49]">
//             {latitude != null ? "Location selected" : "Location not selected"}
//           </p>

//           <p className="mt-1 break-all text-xs leading-relaxed text-[#77716B]">
//             {latitude != null
//               ? `Latitude: ${latitude}  |  Longitude: ${longitude}`
//               : "Search, tap the map, or use GPS to select your yard location."}
//           </p>
//         </div>

//         {latitude != null && (
//           <span className="shrink-0 rounded-full bg-[#E1F1E5] px-2.5 py-1 text-[10px] font-bold text-[#26834A]">
//             Selected
//           </span>
//         )}
//       </div>

//       {/* Error Message */}
//       {error && (
//         <p
//           role="alert"
//           className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
//         >
//           <svg
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             className="mt-0.5 h-4 w-4 shrink-0"
//             aria-hidden="true"
//           >
//             <circle cx="12" cy="12" r="9" />
//             <path d="M12 8v4m0 4h.01" />
//           </svg>
//           {error}
//         </p>
//       )}
//     </div>
//   );
// }
















"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

type Pin = {
  latitude: number;
  longitude: number;
};

type GMaps = {
  maps: {
    Map: new (el: HTMLElement, opts: Record<string, unknown>) => MapHandle;
    Marker: new (opts: Record<string, unknown>) => MarkerHandle;
    Geocoder: new () => {
      geocode: (
        req: Record<string, unknown>,
        cb: (
          results: Array<{ geometry: { location: LatLng } }> | null,
          status: string
        ) => void
      ) => void;
    };
  };
};

type LatLng = {
  lat: () => number;
  lng: () => number;
};

type MapHandle = {
  setCenter: (c: { lat: number; lng: number }) => void;
  setZoom: (z: number) => void;
  addListener: (
    name: string,
    fn: (event: { latLng?: LatLng }) => void
  ) => void;
};

type MarkerHandle = {
  setPosition: (c: { lat: number; lng: number } | LatLng) => void;
  getPosition: () => LatLng | null | undefined;
  getMap: () => MapHandle | null | undefined;
  addListener: (name: string, fn: () => void) => void;
};

const SCRIPT_ID = "google-maps-js";

function mapsApi() {
  return (window as unknown as { google?: GMaps }).google;
}

export default function YardMap({
  latitude,
  longitude,
  onChange,
}: {
  latitude: number | null;
  longitude: number | null;
  onChange: (pin: Pin) => void;
}) {
  const { t } = useLanguage();

  const mapRef = useRef<HTMLDivElement>(null);
  const markerRef = useRef<MarkerHandle | null>(null);
  const onChangeRef = useRef(onChange);

  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [gpsLoading, setGpsLoading] = useState(false);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

    if (!key || !mapRef.current) {
      setError(t("yardMapApiKeyError"));
      return;
    }

    const start = () => {
      const google = mapsApi();

      if (!google || !mapRef.current || markerRef.current) return;

      const center = {
        lat: latitude ?? 16.5062,
        lng: longitude ?? 80.648,
      };

      const map = new google.maps.Map(mapRef.current, {
        center,
        zoom: latitude ? 17 : 12,
      });

      const marker = new google.maps.Marker({
        position: center,
        map,
        draggable: true,
      });

      markerRef.current = marker;

      const save = (pos: LatLng) =>
        onChangeRef.current({
          latitude: Number(pos.lat().toFixed(6)),
          longitude: Number(pos.lng().toFixed(6)),
        });

      marker.addListener("dragend", () => {
        const pos = marker.getPosition();
        if (pos) save(pos);
      });

      map.addListener("click", (event) => {
        if (!event.latLng) return;
        marker.setPosition(event.latLng);
        save(event.latLng);
      });
    };

    if (mapsApi()) start();
    else {
      let script = document.getElementById(
        SCRIPT_ID
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${key}`;
        script.async = true;
        document.head.appendChild(script);
      }

      script.addEventListener("load", start);
    }
  }, [latitude, longitude, t]);

  function moveTo(pin: Pin) {
    const point = {
      lat: pin.latitude,
      lng: pin.longitude,
    };

    markerRef.current?.setPosition(point);
    markerRef.current?.getMap()?.setCenter(point);
    markerRef.current?.getMap()?.setZoom(17);

    onChange(pin);
  }

  function search() {
    const google = mapsApi();

    if (!google || !query.trim()) return;

    new google.maps.Geocoder().geocode(
      {
        address: query,
        componentRestrictions: { country: "IN" },
      },
      (results, status) => {
        const loc = results?.[0]?.geometry.location;

        if (status !== "OK" || !loc) {
          return setError(t("yardMapNoPlaceFound"));
        }

        setError("");

        moveTo({
          latitude: Number(loc.lat().toFixed(6)),
          longitude: Number(loc.lng().toFixed(6)),
        });
      }
    );
  }

  function useGps() {
    setGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      (p) => {
        setGpsLoading(false);
        setError("");

        moveTo({
          latitude: Number(p.coords.latitude.toFixed(6)),
          longitude: Number(p.coords.longitude.toFixed(6)),
        });
      },
      () => {
        setGpsLoading(false);
        setError(t("yardMapLocationPermissionError"));
      }
    );
  }

  return (
    <div className="w-full space-y-4">
      {/* Search and GPS Controls */}
      <div className="rounded-2xl border border-[#E9E2DC] bg-white p-3 shadow-[0_3px_14px_rgba(20,43,73,0.04)] sm:p-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FFF0E4] text-[#D96510]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"
              />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
          </span>

          <div>
            <h3 className="text-sm font-extrabold text-[#142B49]">
              {t("yardMapTitle")}
            </h3>
            <p className="text-xs text-[#888078]">
              {t("yardMapDescription")}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999087]"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              className="min-h-11 w-full rounded-xl border border-[#E9E2DC] bg-[#FFFAF6] py-2.5 pl-10 pr-3 text-sm text-[#142B49] outline-none transition placeholder:text-[#A39A92] focus:border-[#F47B20] focus:bg-white focus:ring-2 focus:ring-[#F47B20]/15"
              placeholder={t("yardMapSearchPlaceholder")}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e: KeyboardEvent<HTMLInputElement>) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  search();
                }
              }}
            />
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-[#F47B20] px-4 py-2.5 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#D96510] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#F47B20]/30 focus:ring-offset-2 sm:flex-none"
              onClick={search}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              {t("yardMapSearch")}
            </button>

            <button
              type="button"
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#E9E2DC] bg-white px-4 py-2.5 text-sm font-bold text-[#142B49] transition-all hover:border-[#F47B20] hover:bg-[#FFF7F0] disabled:cursor-not-allowed disabled:opacity-60 sm:flex-none"
              onClick={useGps}
              disabled={gpsLoading}
            >
              {gpsLoading ? (
                <svg
                  className="h-4 w-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="9"
                    stroke="currentColor"
                    strokeWidth="3"
                    opacity=".25"
                  />
                  <path
                    d="M21 12a9 9 0 0 0-9-9"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path
                    strokeLinecap="round"
                    d="M12 2v3m0 14v3M2 12h3m14 0h3"
                  />
                </svg>
              )}
              {gpsLoading ? t("yardMapLocating") : t("yardMapUseGps")}
            </button>
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="overflow-hidden rounded-2xl border border-[#E9E2DC] bg-white shadow-[0_4px_18px_rgba(20,43,73,0.07)]">
        <div className="flex items-center justify-between border-b border-[#EEE7E1] bg-[#FFFAF6] px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#F47B20]" />
            <span className="text-xs font-bold text-[#142B49]">
              {t("yardMapSelection")}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#888078]">
            {t("yardMapDragPinInstruction")}
          </span>
        </div>

        <div
          ref={mapRef}
          className="h-64 w-full bg-[#F5F0EB] sm:h-80"
        />
      </div>

      {/* Coordinates Information */}
      <div
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 transition-colors ${
          latitude != null
            ? "border-[#D9E9DD] bg-[#F4FAF5]"
            : "border-[#E9E2DC] bg-[#FFFAF6]"
        }`}
      >
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
            latitude != null
              ? "bg-[#E1F1E5] text-[#26834A]"
              : "bg-[#FFF0E4] text-[#D96510]"
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
        </span>

        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold text-[#142B49]">
            {latitude != null
              ? t("yardMapLocationSelected")
              : t("yardMapLocationNotSelected")}
          </p>

          <p className="mt-1 break-all text-xs leading-relaxed text-[#77716B]">
            {latitude != null
              ? `${t("yardMapLatitude")}: ${latitude}  |  ${t("yardMapLongitude")}: ${longitude}`
              : t("yardMapSelectLocationInstruction")}
          </p>
        </div>

        {latitude != null && (
          <span className="shrink-0 rounded-full bg-[#E1F1E5] px-2.5 py-1 text-[10px] font-bold text-[#26834A]">
            {t("yardMapSelected")}
          </span>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="mt-0.5 h-4 w-4 shrink-0"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v4m0 4h.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}