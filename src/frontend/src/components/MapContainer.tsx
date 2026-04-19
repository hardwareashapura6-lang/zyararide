import { useEffect, useRef } from "react";
import type { LocationPoint } from "../types";

interface MapContainerProps {
  pickup?: LocationPoint | null;
  dropoff?: LocationPoint | null;
  /** Called when user's geolocation is resolved */
  onLocationResolved?: (point: LocationPoint) => void;
  className?: string;
}

/**
 * Leaflet.js map using OpenStreetMap tiles.
 * Dynamically imported to avoid SSR issues with window/document.
 * Centers on user's GPS position, shows pickup/dropoff markers and route polyline.
 */
export function MapContainer({
  pickup,
  dropoff,
  onLocationResolved,
  className = "",
}: MapContainerProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<any>(null); // leaflet Map instance
  const markersRef = useRef<any[]>([]); // leaflet layer refs
  const polylineRef = useRef<any>(null); // polyline layer

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;

    let cancelled = false;

    (async () => {
      const L = (await import("leaflet")).default;

      // Fix default marker icon paths broken by bundlers
      const iconUrl =
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
      const iconRetinaUrl =
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
      const shadowUrl =
        "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

      // Reset the icon URL resolver that Leaflet uses — bundlers break the default path
      (L.Icon.Default.prototype as any)._getIconUrl = undefined;
      L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

      if (cancelled || !mapRef.current) return;

      const map = L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false,
      }).setView([20.5937, 78.9629], 5); // Default: India center

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(map);

      leafletMapRef.current = map;

      // Get user geolocation
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            if (cancelled || !leafletMapRef.current) return;
            const { latitude: lat, longitude: lng } = pos.coords;
            leafletMapRef.current.setView([lat, lng], 15);
            if (onLocationResolved) {
              onLocationResolved({ lat, lng, address: "Current Location" });
            }
          },
          () => {
            // Silently fall back to default view (geolocation denied)
          },
          { enableHighAccuracy: true, timeout: 8000 },
        );
      }
    })();

    return () => {
      cancelled = true;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, [onLocationResolved]);

  // Update markers and polyline when pickup/dropoff change
  useEffect(() => {
    if (!leafletMapRef.current) return;

    (async () => {
      const L = (await import("leaflet")).default;
      const map = leafletMapRef.current;
      if (!map) return;

      // Clear previous markers and polyline
      for (const marker of markersRef.current) marker.remove();
      markersRef.current = [];
      if (polylineRef.current) {
        polylineRef.current.remove();
        polylineRef.current = null;
      }

      const pickupIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#2563EB;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const dropoffIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#16a34a;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const bounds: [number, number][] = [];

      if (pickup) {
        const m = L.marker([pickup.lat, pickup.lng], { icon: pickupIcon })
          .addTo(map)
          .bindPopup(`Pickup: ${pickup.address}`);
        markersRef.current.push(m);
        bounds.push([pickup.lat, pickup.lng]);
      }

      if (dropoff) {
        const m = L.marker([dropoff.lat, dropoff.lng], { icon: dropoffIcon })
          .addTo(map)
          .bindPopup(`Dropoff: ${dropoff.address}`);
        markersRef.current.push(m);
        bounds.push([dropoff.lat, dropoff.lng]);
      }

      if (pickup && dropoff) {
        polylineRef.current = L.polyline(
          [
            [pickup.lat, pickup.lng],
            [dropoff.lat, dropoff.lng],
          ],
          { color: "#2563EB", weight: 4, opacity: 0.8 },
        ).addTo(map);
        map.fitBounds(L.latLngBounds(bounds), { padding: [40, 40] });
      } else if (bounds.length === 1) {
        map.setView(bounds[0], 15);
      }
    })();
  }, [pickup, dropoff]);

  return (
    <>
      {/* Leaflet CSS — loaded once globally */}
      <link
        rel="stylesheet"
        href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      />
      <div
        ref={mapRef}
        className={`w-full ${className}`}
        data-ocid="map.canvas_target"
        style={{ minHeight: "220px" }}
      />
    </>
  );
}
