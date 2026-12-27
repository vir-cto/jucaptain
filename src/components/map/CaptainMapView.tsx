// import React, { useEffect, useRef } from "react";

// export interface CaptainLocation {
//   latitude: number;
//   longitude: number;
//   accuracyMeters?: number;
//   heading?: number;
//   speedKmh?: number;
// }

// export interface MapMarker {
//   id: string;
//   latitude: number;
//   longitude: number;
//   title?: string;
//   type?: "captain" | "pickup" | "drop" | "other";
// }

// export interface CaptainMapViewProps {
//   captainLocation?: CaptainLocation | null;
//   markers?: MapMarker[];
//   height?: string;
//   zoom?: number;
//   className?: string;
//   onMapReady?: () => void;
// }

// const DEFAULT_CENTER = {
//   latitude: 16.3067,
//   longitude: 80.4365,
// };

// const CaptainMapView: React.FC<CaptainMapViewProps> = ({
//   captainLocation,
//   markers = [],
//   height = "400px",
//   zoom = 14,
//   className = "",
//   onMapReady,
// }) => {
//   const mapContainerRef = useRef<HTMLDivElement | null>(null);
//   const mapRef = useRef<any>(null);
//   const captainMarkerRef = useRef<any>(null);
//   const markerRefs = useRef<Record<string, any>>({});

//   useEffect(() => {
//     let mounted = true;

//     const initializeMap = async () => {
//       if (!mapContainerRef.current) {
//         return;
//       }

//       try {
//         const L = await import("leaflet");

//         if (!mounted || !mapContainerRef.current) {
//           return;
//         }

//         if (mapRef.current) {
//           return;
//         }

//         const initialLocation = captainLocation || DEFAULT_CENTER;

//         const map = L.map(mapContainerRef.current, {
//           center: [
//             initialLocation.latitude,
//             initialLocation.longitude,
//           ],
//           zoom,
//           zoomControl: true,
//         });

//         L.tileLayer(
//           "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
//           {
//             attribution:
//               '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
//             maxZoom: 19,
//           }
//         ).addTo(map);

//         mapRef.current = map;

//         onMapReady?.();

//         setTimeout(() => {
//           map.invalidateSize();
//         }, 100);
//       } catch (error) {
//         console.error("Failed to initialize Captain map:", error);
//       }
//     };

//     initializeMap();

//     return () => {
//       mounted = false;

//       if (mapRef.current) {
//         mapRef.current.remove();
//         mapRef.current = null;
//       }

//       captainMarkerRef.current = null;
//       markerRefs.current = {};
//     };
//   }, []);

//   useEffect(() => {
//     if (!mapRef.current || !captainLocation) {
//       return;
//     }

//     const updateCaptainMarker = async () => {
//       try {
//         const L = await import("leaflet");

//         if (!mapRef.current) {
//           return;
//         }

//         const position: [number, number] = [
//           captainLocation.latitude,
//           captainLocation.longitude,
//         ];

//         if (!captainMarkerRef.current) {
//           const captainIcon = L.divIcon({
//             className: "captain-map-marker",
//             html: `
//               <div style="
//                 width: 48px;
//                 height: 48px;
//                 border-radius: 50%;
//                 background: linear-gradient(145deg, #F47B20, #D96510);
//                 border: 4px solid #ffffff;
//                 box-shadow:
//                   0 0 0 6px rgba(244,123,32,0.15),
//                   0 5px 16px rgba(20,43,73,0.25);
//                 display: flex;
//                 align-items: center;
//                 justify-content: center;
//                 color: white;
//                 font-size: 22px;
//                 font-weight: 900;
//                 font-family: Arial, sans-serif;
//               ">
//                 C
//               </div>
//             `,
//             iconSize: [48, 48],
//             iconAnchor: [24, 24],
//           });

//           captainMarkerRef.current = L.marker(position, {
//             icon: captainIcon,
//             title: "Captain Location",
//           }).addTo(mapRef.current);
//         } else {
//           captainMarkerRef.current.setLatLng(position);
//         }

//         if (captainLocation.accuracyMeters !== undefined) {
//           captainMarkerRef.current.bindPopup(`
//             <div style="
//               min-width: 160px;
//               padding: 7px;
//               font-family: Arial, sans-serif;
//               color: #142B49;
//             ">
//               <div style="
//                 font-size: 14px;
//                 font-weight: 800;
//                 color: #D96510;
//               ">
//                 Captain Location
//               </div>
//               <div style="
//                 margin-top: 7px;
//                 font-size: 12px;
//                 color: #777777;
//               ">
//                 Accuracy: ${captainLocation.accuracyMeters} m
//               </div>
//             </div>
//           `);
//         }
//       } catch (error) {
//         console.error("Failed to update Captain marker:", error);
//       }
//     };

//     updateCaptainMarker();
//   }, [captainLocation]);

//   useEffect(() => {
//     if (!mapRef.current) {
//       return;
//     }

//     const updateMarkers = async () => {
//       try {
//         const L = await import("leaflet");

//         if (!mapRef.current) {
//           return;
//         }

//         const activeMarkerIds = new Set(
//           markers.map((marker) => marker.id)
//         );

//         Object.keys(markerRefs.current).forEach((id) => {
//           if (!activeMarkerIds.has(id)) {
//             mapRef.current.removeLayer(markerRefs.current[id]);
//             delete markerRefs.current[id];
//           }
//         });

//         markers.forEach((marker) => {
//           const position: [number, number] = [
//             marker.latitude,
//             marker.longitude,
//           ];

//           if (!markerRefs.current[marker.id]) {
//             const markerColor =
//               marker.type === "pickup"
//                 ? "#16a34a"
//                 : marker.type === "drop"
//                 ? "#dc2626"
//                 : "#F47B20";

//             const icon = L.divIcon({
//               className: "location-map-marker",
//               html: `
//                 <div style="
//                   width: 36px;
//                   height: 36px;
//                   border-radius: 50%;
//                   background: ${markerColor};
//                   border: 3px solid white;
//                   box-shadow: 0 4px 12px rgba(20,43,73,0.22);
//                   display: flex;
//                   align-items: center;
//                   justify-content: center;
//                   color: white;
//                   font-size: 13px;
//                   font-weight: 900;
//                   font-family: Arial, sans-serif;
//                 ">
//                   ${
//                     marker.type === "pickup"
//                       ? "P"
//                       : marker.type === "drop"
//                       ? "D"
//                       : "•"
//                   }
//                 </div>
//               `,
//               iconSize: [36, 36],
//               iconAnchor: [18, 18],
//             });

//             const leafletMarker = L.marker(position, {
//               icon,
//               title: marker.title || "",
//             }).addTo(mapRef.current);

//             if (marker.title) {
//               leafletMarker.bindPopup(marker.title);
//             }

//             markerRefs.current[marker.id] = leafletMarker;
//           } else {
//             markerRefs.current[marker.id].setLatLng(position);

//             if (marker.title) {
//               markerRefs.current[marker.id].bindPopup(marker.title);
//             }
//           }
//         });
//       } catch (error) {
//         console.error("Failed to update map markers:", error);
//       }
//     };

//     updateMarkers();
//   }, [markers]);

//   useEffect(() => {
//     if (!mapRef.current || !captainLocation) {
//       return;
//     }

//     const currentCenter = mapRef.current.getCenter();

//     const distance =
//       Math.abs(currentCenter.lat - captainLocation.latitude) +
//       Math.abs(currentCenter.lng - captainLocation.longitude);

//     if (distance > 0.01) {
//       mapRef.current.setView(
//         [
//           captainLocation.latitude,
//           captainLocation.longitude,
//         ],
//         mapRef.current.getZoom()
//       );
//     }
//   }, [captainLocation]);

//   return (
//     <div
//       className={`
//         relative w-full overflow-hidden rounded-2xl
//         border border-[#E9E2DC]
//         bg-white
//         shadow-[0_8px_28px_rgba(20,43,73,0.09)]
//         ${className}
//       `}
//       style={{ height }}
//     >
//       {/* Map */}
//       <div
//         ref={mapContainerRef}
//         className="h-full w-full"
//         aria-label="Captain map"
//       />

//       {/* Map Status */}
//       <div className="pointer-events-none absolute left-3 top-3 z-[500]">
//         <div className="flex items-center gap-2.5 rounded-xl border border-[#E9E2DC] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
//           <span
//             className={`h-2.5 w-2.5 rounded-full ${
//               captainLocation
//                 ? "animate-pulse bg-green-500"
//                 : "bg-[#F47B20]"
//             }`}
//           />

//           <span className="text-xs font-extrabold text-[#142B49]">
//             {captainLocation ? "Captain Location" : "Waiting for Location"}
//           </span>
//         </div>
//       </div>

//       {/* Waiting for Captain Location */}
//       {!captainLocation && (
//         <div className="pointer-events-none absolute left-1/2 top-1/2 z-[500] flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md">
//           <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-lg">
//             📍
//           </span>

//           <div>
//             <p className="text-sm font-extrabold text-[#142B49]">
//               Waiting for Captain
//             </p>
//             <p className="mt-0.5 text-xs font-medium text-[#888078]">
//               Location will appear here
//             </p>
//           </div>
//         </div>
//       )}

//       {/* Map Footer */}
//       <div className="pointer-events-none absolute bottom-3 left-3 z-[500]">
//         <div className="flex items-center gap-2 rounded-lg border border-[#E9E2DC] bg-white/95 px-3 py-2 shadow-md backdrop-blur-md">
//           <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />
//           <span className="text-[10px] font-bold tracking-wide text-[#777777]">
//             OPENSTREETMAP
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CaptainMapView;


































"use client";

import React, { useEffect, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageContext";

export interface CaptainLocation {
  latitude: number;
  longitude: number;
  accuracyMeters?: number;
  heading?: number;
  speedKmh?: number;
}

export interface MapMarker {
  id: string;
  latitude: number;
  longitude: number;
  title?: string;
  type?: "captain" | "pickup" | "drop" | "other";
}

export interface CaptainMapViewProps {
  captainLocation?: CaptainLocation | null;
  markers?: MapMarker[];
  height?: string;
  zoom?: number;
  className?: string;
  onMapReady?: () => void;
}

const DEFAULT_CENTER = {
  latitude: 16.3067,
  longitude: 80.4365,
};

const CaptainMapView: React.FC<CaptainMapViewProps> = ({
  captainLocation,
  markers = [],
  height = "400px",
  zoom = 14,
  className = "",
  onMapReady,
}) => {
  const { t } = useLanguage();

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<any>(null);
  const captainMarkerRef = useRef<any>(null);
  const markerRefs = useRef<Record<string, any>>({});

  useEffect(() => {
    let mounted = true;

    const initializeMap = async () => {
      if (!mapContainerRef.current) {
        return;
      }

      try {
        const L = await import("leaflet");

        if (!mounted || !mapContainerRef.current) {
          return;
        }

        if (mapRef.current) {
          return;
        }

        const initialLocation = captainLocation || DEFAULT_CENTER;

        const map = L.map(mapContainerRef.current, {
          center: [
            initialLocation.latitude,
            initialLocation.longitude,
          ],
          zoom,
          zoomControl: true,
        });

        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution:
              '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
            maxZoom: 19,
          }
        ).addTo(map);

        mapRef.current = map;

        onMapReady?.();

        setTimeout(() => {
          if (mounted && mapRef.current) {
            map.invalidateSize();
          }
        }, 100);
      } catch (error) {
        console.error("Failed to initialize Captain map:", error);
      }
    };

    initializeMap();

    return () => {
      mounted = false;

      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }

      captainMarkerRef.current = null;
      markerRefs.current = {};
    };
  }, []);

  // Update captain marker
  useEffect(() => {
    if (!mapRef.current || !captainLocation) {
      return;
    }

    const updateCaptainMarker = async () => {
      try {
        const L = await import("leaflet");

        if (!mapRef.current) {
          return;
        }

        const position: [number, number] = [
          captainLocation.latitude,
          captainLocation.longitude,
        ];

        if (!captainMarkerRef.current) {
          const captainIcon = L.divIcon({
            className: "captain-map-marker",
            html: `
              <div style="
                width: 48px;
                height: 48px;
                border-radius: 50%;
                background: linear-gradient(145deg, #F47B20, #D96510);
                border: 4px solid #ffffff;
                box-shadow:
                  0 0 0 6px rgba(244,123,32,0.15),
                  0 5px 16px rgba(20,43,73,0.25);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-size: 22px;
                font-weight: 900;
                font-family: Arial, sans-serif;
              ">
                C
              </div>
            `,
            iconSize: [48, 48],
            iconAnchor: [24, 24],
          });

          captainMarkerRef.current = L.marker(position, {
            icon: captainIcon,
            title: t("mapCaptainLocation"),
          }).addTo(mapRef.current);
        } else {
          captainMarkerRef.current.setLatLng(position);
        }

        if (captainLocation.accuracyMeters !== undefined) {
          captainMarkerRef.current.bindPopup(`
            <div style="
              min-width: 160px;
              padding: 7px;
              font-family: Arial, sans-serif;
              color: #142B49;
            ">
              <div style="
                font-size: 14px;
                font-weight: 800;
                color: #D96510;
              ">
                ${t("mapCaptainLocation")}
              </div>
              <div style="
                margin-top: 7px;
                font-size: 12px;
                color: #777777;
              ">
                ${t("mapAccuracy")}: ${captainLocation.accuracyMeters} m
              </div>
            </div>
          `);
        }
      } catch (error) {
        console.error("Failed to update Captain marker:", error);
      }
    };

    updateCaptainMarker();
  }, [captainLocation, t]);

  // Update pickup, drop and other markers
  useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    const updateMarkers = async () => {
      try {
        const L = await import("leaflet");

        if (!mapRef.current) {
          return;
        }

        const activeMarkerIds = new Set(
          markers.map((marker) => marker.id)
        );

        Object.keys(markerRefs.current).forEach((id) => {
          if (!activeMarkerIds.has(id)) {
            mapRef.current.removeLayer(markerRefs.current[id]);
            delete markerRefs.current[id];
          }
        });

        markers.forEach((marker) => {
          const position: [number, number] = [
            marker.latitude,
            marker.longitude,
          ];

          if (!markerRefs.current[marker.id]) {
            const markerColor =
              marker.type === "pickup"
                ? "#16a34a"
                : marker.type === "drop"
                ? "#dc2626"
                : "#F47B20";

            const icon = L.divIcon({
              className: "location-map-marker",
              html: `
                <div style="
                  width: 36px;
                  height: 36px;
                  border-radius: 50%;
                  background: ${markerColor};
                  border: 3px solid white;
                  box-shadow: 0 4px 12px rgba(20,43,73,0.22);
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: white;
                  font-size: 13px;
                  font-weight: 900;
                  font-family: Arial, sans-serif;
                ">
                  ${
                    marker.type === "pickup"
                      ? "P"
                      : marker.type === "drop"
                      ? "D"
                      : "•"
                  }
                </div>
              `,
              iconSize: [36, 36],
              iconAnchor: [18, 18],
            });

            const leafletMarker = L.marker(position, {
              icon,
              title: marker.title || "",
            }).addTo(mapRef.current);

            if (marker.title) {
              leafletMarker.bindPopup(marker.title);
            }

            markerRefs.current[marker.id] = leafletMarker;
          } else {
            markerRefs.current[marker.id].setLatLng(position);

            if (marker.title) {
              markerRefs.current[marker.id].bindPopup(marker.title);
            }
          }
        });
      } catch (error) {
        console.error("Failed to update map markers:", error);
      }
    };

    updateMarkers();
  }, [markers]);

  // Keep map centered around captain
  useEffect(() => {
    if (!mapRef.current || !captainLocation) {
      return;
    }

    const currentCenter = mapRef.current.getCenter();

    const distance =
      Math.abs(currentCenter.lat - captainLocation.latitude) +
      Math.abs(currentCenter.lng - captainLocation.longitude);

    if (distance > 0.01) {
      mapRef.current.setView(
        [
          captainLocation.latitude,
          captainLocation.longitude,
        ],
        mapRef.current.getZoom()
      );
    }
  }, [captainLocation]);

  return (
    <div
      className={`
        relative w-full overflow-hidden rounded-2xl
        border border-[#E9E2DC]
        bg-white
        shadow-[0_8px_28px_rgba(20,43,73,0.09)]
        ${className}
      `}
      style={{ height }}
    >
      {/* Map */}
      <div
        ref={mapContainerRef}
        className="h-full w-full"
        aria-label={t("mapAccessibilityLabel")}
      />

      {/* Map Status */}
      <div className="pointer-events-none absolute left-3 top-3 z-[500]">
        <div className="flex items-center gap-2.5 rounded-xl border border-[#E9E2DC] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-md">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              captainLocation
                ? "animate-pulse bg-green-500"
                : "bg-[#F47B20]"
            }`}
          />

          <span className="text-xs font-extrabold text-[#142B49]">
            {captainLocation
              ? t("mapCaptainLocation")
              : t("mapWaitingForLocation")}
          </span>
        </div>
      </div>

      {/* Waiting for Captain Location */}
      {!captainLocation && (
        <div className="pointer-events-none absolute left-1/2 top-1/2 z-[500] flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-2xl border border-[#E9E2DC] bg-white/95 px-5 py-4 shadow-xl backdrop-blur-md">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF1E7] text-lg">
            📍
          </span>

          <div>
            <p className="text-sm font-extrabold text-[#142B49]">
              {t("mapWaitingForCaptain")}
            </p>

            <p className="mt-0.5 text-xs font-medium text-[#888078]">
              {t("mapLocationWillAppearHere")}
            </p>
          </div>
        </div>
      )}

      {/* Map Footer */}
      <div className="pointer-events-none absolute bottom-3 left-3 z-[500]">
        <div className="flex items-center gap-2 rounded-lg border border-[#E9E2DC] bg-white/95 px-3 py-2 shadow-md backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F47B20]" />

          <span className="text-[10px] font-bold tracking-wide text-[#777777]">
            OPENSTREETMAP
          </span>
        </div>
      </div>
    </div>
  );
};

export default CaptainMapView;
