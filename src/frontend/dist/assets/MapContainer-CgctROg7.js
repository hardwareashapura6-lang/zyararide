const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/leaflet-src-k3QDRvmS.js","assets/index-DFALyPis.js","assets/index-DqVRAimy.css"])))=>i.map(i=>d[i]);
import { r as reactExports, _ as __vitePreload, j as jsxRuntimeExports } from "./index-DFALyPis.js";
function MapContainer({
  pickup,
  dropoff,
  onLocationResolved,
  className = ""
}) {
  const mapRef = reactExports.useRef(null);
  const leafletMapRef = reactExports.useRef(null);
  const markersRef = reactExports.useRef([]);
  const polylineRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;
    let cancelled = false;
    (async () => {
      const L = (await __vitePreload(async () => {
        const { default: __vite_default__ } = await import("./leaflet-src-k3QDRvmS.js").then((n) => n.l);
        return { default: __vite_default__ };
      }, true ? __vite__mapDeps([0,1,2]) : void 0)).default;
      const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
      const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
      const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";
      L.Icon.Default.prototype._getIconUrl = void 0;
      L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });
      if (cancelled || !mapRef.current) return;
      const map = L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false
      }).setView([20.5937, 78.9629], 5);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19
      }).addTo(map);
      leafletMapRef.current = map;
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
          },
          { enableHighAccuracy: true, timeout: 8e3 }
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
  reactExports.useEffect(() => {
    if (!leafletMapRef.current) return;
    (async () => {
      const L = (await __vitePreload(async () => {
        const { default: __vite_default__ } = await import("./leaflet-src-k3QDRvmS.js").then((n) => n.l);
        return { default: __vite_default__ };
      }, true ? __vite__mapDeps([0,1,2]) : void 0)).default;
      const map = leafletMapRef.current;
      if (!map) return;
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
        iconAnchor: [7, 7]
      });
      const dropoffIcon = L.divIcon({
        className: "",
        html: `<div style="width:14px;height:14px;background:#16a34a;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7]
      });
      const bounds = [];
      if (pickup) {
        const m = L.marker([pickup.lat, pickup.lng], { icon: pickupIcon }).addTo(map).bindPopup(`Pickup: ${pickup.address}`);
        markersRef.current.push(m);
        bounds.push([pickup.lat, pickup.lng]);
      }
      if (dropoff) {
        const m = L.marker([dropoff.lat, dropoff.lng], { icon: dropoffIcon }).addTo(map).bindPopup(`Dropoff: ${dropoff.address}`);
        markersRef.current.push(m);
        bounds.push([dropoff.lat, dropoff.lng]);
      }
      if (pickup && dropoff) {
        polylineRef.current = L.polyline(
          [
            [pickup.lat, pickup.lng],
            [dropoff.lat, dropoff.lng]
          ],
          { color: "#2563EB", weight: 4, opacity: 0.8 }
        ).addTo(map);
        map.fitBounds(L.latLngBounds(bounds), { padding: [40, 40] });
      } else if (bounds.length === 1) {
        map.setView(bounds[0], 15);
      }
    })();
  }, [pickup, dropoff]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "link",
      {
        rel: "stylesheet",
        href: "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        ref: mapRef,
        className: `w-full ${className}`,
        "data-ocid": "map.canvas_target",
        style: { minHeight: "220px" }
      }
    )
  ] });
}
export {
  MapContainer as M
};
