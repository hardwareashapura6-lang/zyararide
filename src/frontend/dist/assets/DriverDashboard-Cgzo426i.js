const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/leaflet-src-k3QDRvmS.js","assets/index-DFALyPis.js","assets/index-DqVRAimy.css"])))=>i.map(i=>d[i]);
import { b as useNavigate, r as reactExports, j as jsxRuntimeExports, _ as __vitePreload } from "./index-DFALyPis.js";
import { B as BottomSheet } from "./BottomSheet-bCo-STXh.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { N as Navigation } from "./navigation-C170p0JX.js";
import { S as Star, X } from "./x-Btx1-IAb.js";
import { M as MapPin } from "./map-pin-CTddCYto.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
];
const Bell = createLucideIcon("bell", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 12h16", key: "1lakjw" }],
  ["path", { d: "M4 18h16", key: "19g7jn" }],
  ["path", { d: "M4 6h16", key: "1o0s65" }]
];
const Menu = createLucideIcon("menu", __iconNode);
const MOCK_REQUESTS = [
  {
    id: 1,
    riderName: "Priya Sharma",
    riderRating: 4.7,
    fare: 224,
    pickup: "Connaught Place, New Delhi",
    dropoff: "India Gate, New Delhi",
    distanceAway: "1.2 km",
    timeAway: "4 min",
    pickupLat: 28.6315,
    pickupLng: 77.2167
  },
  {
    id: 2,
    riderName: "Arjun Mehta",
    riderRating: 4.9,
    fare: 336,
    pickup: "Lajpat Nagar Metro, Delhi",
    dropoff: "Select Citywalk, Saket",
    distanceAway: "2.8 km",
    timeAway: "7 min",
    pickupLat: 28.5672,
    pickupLng: 77.2432
  }
];
function DriverMap({
  driverLocation,
  pickupPoints,
  onCenterDriver,
  centerTrigger
}) {
  const mapRef = reactExports.useRef(null);
  const leafletMapRef = reactExports.useRef(null);
  const driverMarkerRef = reactExports.useRef(null);
  const pickupMarkersRef = reactExports.useRef([]);
  reactExports.useEffect(() => {
    if (!mapRef.current || leafletMapRef.current) return;
    let cancelled = false;
    (async () => {
      const L = (await __vitePreload(async () => {
        const { default: __vite_default__ } = await import("./leaflet-src-k3QDRvmS.js").then((n) => n.l);
        return { default: __vite_default__ };
      }, true ? __vite__mapDeps([0,1,2]) : void 0)).default;
      L.Icon.Default.prototype._getIconUrl = void 0;
      L.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png"
      });
      if (cancelled || !mapRef.current) return;
      const map = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([28.6139, 77.209], 13);
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19
      }).addTo(map);
      leafletMapRef.current = map;
    })();
    return () => {
      cancelled = true;
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);
  reactExports.useEffect(() => {
    if (!leafletMapRef.current || !driverLocation) return;
    (async () => {
      const L = (await __vitePreload(async () => {
        const { default: __vite_default__ } = await import("./leaflet-src-k3QDRvmS.js").then((n) => n.l);
        return { default: __vite_default__ };
      }, true ? __vite__mapDeps([0,1,2]) : void 0)).default;
      const map = leafletMapRef.current;
      if (!map) return;
      const carIcon = L.divIcon({
        className: "",
        html: `<div style="width:36px;height:36px;background:#2563EB;border:3px solid white;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(37,99,235,0.5);font-size:16px">🚗</div>`,
        iconSize: [36, 36],
        iconAnchor: [18, 18]
      });
      if (driverMarkerRef.current) {
        driverMarkerRef.current.setLatLng([
          driverLocation.lat,
          driverLocation.lng
        ]);
      } else {
        driverMarkerRef.current = L.marker(
          [driverLocation.lat, driverLocation.lng],
          { icon: carIcon }
        ).addTo(map).bindPopup("You are here");
        map.setView([driverLocation.lat, driverLocation.lng], 14);
      }
    })();
  }, [driverLocation]);
  reactExports.useEffect(() => {
    if (!leafletMapRef.current) return;
    (async () => {
      const L = (await __vitePreload(async () => {
        const { default: __vite_default__ } = await import("./leaflet-src-k3QDRvmS.js").then((n) => n.l);
        return { default: __vite_default__ };
      }, true ? __vite__mapDeps([0,1,2]) : void 0)).default;
      const map = leafletMapRef.current;
      if (!map) return;
      for (const m of pickupMarkersRef.current) m.remove();
      pickupMarkersRef.current = [];
      for (const pt of pickupPoints) {
        const icon = L.divIcon({
          className: "",
          html: `<div style="width:12px;height:12px;background:#f97316;border:2px solid white;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,0.3)"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6]
        });
        const m = L.marker([pt.lat, pt.lng], { icon }).addTo(map).bindPopup("Ride request here");
        pickupMarkersRef.current.push(m);
      }
    })();
  }, [pickupPoints]);
  reactExports.useEffect(() => {
    if (!leafletMapRef.current || !driverLocation || centerTrigger === 0)
      return;
    leafletMapRef.current.flyTo([driverLocation.lat, driverLocation.lng], 15, {
      animate: true,
      duration: 0.8
    });
  }, [centerTrigger, driverLocation]);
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
        className: "absolute inset-0 w-full h-full",
        "data-ocid": "driver_dashboard.map.canvas_target"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "driver_dashboard.gps_button",
        onClick: onCenterDriver,
        "aria-label": "Center map on my location",
        className: "absolute right-4 z-[500] w-11 h-11 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition-smooth",
        style: { bottom: "calc(50% + 20px)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5" })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "driver_dashboard.layers_button",
        "aria-label": "Map layers",
        className: "absolute right-4 z-[500] w-11 h-11 bg-card text-foreground rounded-full shadow-md border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth",
        style: { bottom: "calc(50% - 36px)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "w-4 h-4" })
      }
    )
  ] });
}
function EarningsCard({
  earnings,
  tripCount
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-4 mb-4 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-0.5 font-medium uppercase tracking-wide", children: "Today's Earnings" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-3xl font-black font-display text-foreground", children: [
        "₹",
        earnings.toFixed(2)
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-1.5 bg-primary/10 text-primary rounded-full px-3 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold", children: tripCount }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: tripCount === 1 ? "trip" : "trips" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-1", children: "Today" })
    ] })
  ] });
}
function RideCard({
  ride,
  index,
  onAccept,
  onDecline
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "card-elevated p-4",
      "data-ocid": `driver_dashboard.ride_request.item.${index + 1}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center text-base shrink-0", children: "👤" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground leading-tight", children: ride.riderName }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-yellow-500 fill-yellow-500" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: ride.riderRating })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-lg font-black font-display text-primary", children: [
              "₹",
              ride.fare
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] bg-muted text-muted-foreground rounded-full px-2 py-0.5", children: [
              ride.distanceAway,
              " · ",
              ride.timeAway,
              " away"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 w-3 h-3 rounded-full bg-primary shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug truncate", children: ride.pickup })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "mt-0.5 w-3.5 h-3.5 text-destructive shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-snug truncate", children: ride.dropoff })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": `driver_dashboard.decline_button.${index + 1}`,
              onClick: () => onDecline(ride.id),
              className: "flex-1 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground border border-border hover:bg-muted/50 transition-smooth flex items-center justify-center gap-1.5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3.5 h-3.5" }),
                "Decline"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `driver_dashboard.accept_button.${index + 1}`,
              onClick: () => onAccept(ride.id),
              className: "flex-[2] py-2.5 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-smooth",
              children: "Accept"
            }
          )
        ] })
      ]
    }
  );
}
function DriverDashboard() {
  const navigate = useNavigate();
  const [isOnline, setIsOnline] = reactExports.useState(false);
  const [requests, setRequests] = reactExports.useState([]);
  const [earnings] = reactExports.useState(0);
  const [tripCount] = reactExports.useState(0);
  const [driverLocation, setDriverLocation] = reactExports.useState(
    null
  );
  const [centerTrigger, setCenterTrigger] = reactExports.useState(0);
  const [notifCount] = reactExports.useState(0);
  const [menuOpen, setMenuOpen] = reactExports.useState(false);
  const menuRef = reactExports.useRef(null);
  const pollRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);
  reactExports.useEffect(() => {
    if (!("geolocation" in navigator)) return;
    const watchId = navigator.geolocation.watchPosition(
      ({ coords }) => {
        setDriverLocation({
          lat: coords.latitude,
          lng: coords.longitude,
          address: "Current Location"
        });
      },
      () => {
        setDriverLocation({
          lat: 28.6139,
          lng: 77.209,
          address: "New Delhi"
        });
      },
      { enableHighAccuracy: true, timeout: 1e4, maximumAge: 5e3 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);
  reactExports.useEffect(() => {
    if (!isOnline) {
      setRequests([]);
      if (pollRef.current) clearInterval(pollRef.current);
      return;
    }
    setRequests(MOCK_REQUESTS);
    pollRef.current = setInterval(() => {
      setRequests((prev) => prev.length === 0 ? MOCK_REQUESTS : prev);
    }, 1e4);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [isOnline]);
  const handleAccept = reactExports.useCallback(
    (id) => {
      requests.find((r) => r.id === id);
      navigate({
        to: "/ride-request"
        // Pass rideId in state when router supports it
      });
    },
    [navigate, requests]
  );
  const handleDecline = reactExports.useCallback((id) => {
    setRequests((prev) => prev.filter((r) => r.id !== id));
  }, []);
  const handleCenterDriver = reactExports.useCallback(() => {
    setCenterTrigger((n) => n + 1);
  }, []);
  const pickupPoints = isOnline ? requests.map((r) => ({ lat: r.pickupLat, lng: r.pickupLng })) : [];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative w-full max-w-sm mx-auto overflow-hidden bg-background",
      style: { height: "100dvh" },
      "data-ocid": "driver_dashboard.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          DriverMap,
          {
            driverLocation,
            pickupPoints,
            onCenterDriver: handleCenterDriver,
            centerTrigger
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute top-0 left-0 right-0 z-[600] flex items-center justify-between px-4 py-3",
            style: {
              background: "linear-gradient(to bottom, rgba(255,255,255,0.97) 70%, rgba(255,255,255,0))",
              paddingTop: "env(safe-area-inset-top, 12px)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", ref: menuRef, children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "driver_dashboard.menu_button",
                    "aria-label": "Open menu",
                    "aria-expanded": menuOpen,
                    onClick: () => setMenuOpen((v) => !v),
                    className: "w-10 h-10 bg-card rounded-full shadow-sm border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Menu, { className: "w-5 h-5 text-foreground" })
                  }
                ),
                menuOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute top-12 left-0 z-[700] bg-card border border-border rounded-xl shadow-lg overflow-hidden min-w-[160px]",
                    "data-ocid": "driver_dashboard.menu_dropdown",
                    children: [
                      { label: "My Profile", ocid: "driver_dashboard.menu_profile" },
                      { label: "Earnings", ocid: "driver_dashboard.menu_earnings" },
                      { label: "Settings", ocid: "driver_dashboard.menu_settings" },
                      { label: "Log Out", ocid: "driver_dashboard.menu_logout" }
                    ].map(({ label, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        "data-ocid": ocid,
                        onClick: () => setMenuOpen(false),
                        className: "w-full px-4 py-3 text-left text-sm font-medium text-foreground hover:bg-muted/50 transition-smooth border-b border-border last:border-b-0",
                        children: label
                      },
                      label
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground tracking-tight", children: "ZyaraRide" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  "data-ocid": "driver_dashboard.notifications_button",
                  "aria-label": `Notifications${notifCount > 0 ? `, ${notifCount} pending` : ""}`,
                  className: "relative w-10 h-10 bg-card rounded-full shadow-sm border border-border flex items-center justify-center hover:bg-muted/50 transition-smooth",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Bell, { className: "w-5 h-5 text-foreground" }),
                    notifCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center", children: notifCount }),
                    isOnline && requests.length > 0 && notifCount === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center", children: requests.length })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "absolute bottom-0 left-0 right-0 z-[600]",
            style: { paddingBottom: "env(safe-area-inset-bottom, 0px)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(BottomSheet, { hasHandle: true, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-6 overflow-y-auto max-h-[62dvh]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: "Driver Status" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: isOnline ? "You're visible to riders" : "Go online to receive rides" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    "data-ocid": "driver_dashboard.status_toggle",
                    onClick: () => setIsOnline((v) => !v),
                    "aria-pressed": isOnline,
                    "aria-label": isOnline ? "Go offline" : "Go online",
                    className: `relative inline-flex items-center rounded-full px-5 py-2.5 text-sm font-bold transition-smooth shadow-sm ${isOnline ? "bg-green-500 text-white" : "bg-muted text-muted-foreground border border-border"}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: `w-2 h-2 rounded-full mr-2 ${isOnline ? "bg-white animate-pulse" : "bg-muted-foreground/50"}`
                        }
                      ),
                      isOnline ? "ONLINE" : "OFFLINE"
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(EarningsCard, { earnings, tripCount }),
              isOnline && requests.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground mb-3", children: [
                  "Nearby Requests",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-2 bg-primary/10 text-primary text-xs font-bold rounded-full px-2 py-0.5", children: requests.length })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: requests.map((ride, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  RideCard,
                  {
                    ride,
                    index: i,
                    onAccept: handleAccept,
                    onDecline: handleDecline
                  },
                  ride.id
                )) })
              ] }),
              !isOnline && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "card-elevated p-5 text-center",
                  "data-ocid": "driver_dashboard.offline_state.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-2", children: "💤" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm mb-1", children: "You're offline" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Tap ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "OFFLINE" }),
                      " above to start receiving rides"
                    ] })
                  ]
                }
              ),
              isOnline && requests.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "card-elevated p-5 text-center",
                  "data-ocid": "driver_dashboard.no_requests.empty_state",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-2", children: "🔍" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm mb-1", children: "Looking for rides…" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "You'll be notified when a rider needs you nearby" })
                  ]
                }
              )
            ] }) })
          }
        )
      ]
    }
  );
}
export {
  DriverDashboard as default
};
