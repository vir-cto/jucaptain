import React, { useEffect } from "react";
import { Polyline, useMap } from "react-leaflet";
import type { LatLngExpression } from "leaflet";

export interface RoutePoint {
  latitude: number;
  longitude: number;
}

export interface RoutePolylineProps {
  points: RoutePoint[];
  color?: string;
  weight?: number;
  opacity?: number;
  dashArray?: string;
  className?: string;
  fitBounds?: boolean;
  padding?: [number, number];
}

const RoutePolyline: React.FC<RoutePolylineProps> = ({
  points,
  color = "#F47B20",
  weight = 6,
  opacity = 0.9,
  dashArray,
  fitBounds = false,
  padding = [40, 40],
}) => {
  const map = useMap();

  const validPoints = points.filter(
    (point) =>
      Number.isFinite(point.latitude) &&
      Number.isFinite(point.longitude)
  );

  const positions: LatLngExpression[] = validPoints.map((point) => [
    point.latitude,
    point.longitude,
  ]);

  useEffect(() => {
    if (!fitBounds || validPoints.length < 2) {
      return;
    }

    const bounds = validPoints.map(
      (point) => [point.latitude, point.longitude] as [number, number]
    );

    map.fitBounds(bounds, {
      padding,
    });
  }, [fitBounds, map, padding, validPoints]);

  if (positions.length < 2) {
    return null;
  }

  return (
    <Polyline
      positions={positions}
      pathOptions={{
        color,
        weight,
        opacity,
        dashArray,
        lineCap: "round",
        lineJoin: "round",
      }}
    />
  );
};

export default RoutePolyline;