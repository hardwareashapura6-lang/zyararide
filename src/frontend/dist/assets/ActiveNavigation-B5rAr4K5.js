import { b as useNavigate, a as useAppState, r as reactExports, j as jsxRuntimeExports } from "./index-DFALyPis.js";
import { B as BottomSheet } from "./BottomSheet-bCo-STXh.js";
import { M as MapContainer } from "./MapContainer-CgctROg7.js";
import { b as RideType, R as RIDE_LABELS, F as FARE_RATES } from "./types-8lNw02ZV.js";
import { N as Navigation } from "./navigation-C170p0JX.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { P as Phone } from "./phone-B-_00upg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }]
];
const ArrowRight = createLucideIcon("arrow-right", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]
];
const MessageCircle = createLucideIcon("message-circle", __iconNode);
const MOCK_RIDER = { name: "Sarah Jenkins", rating: 4.8 };
const TURN_INSTRUCTIONS = [
  "Turn right onto MG Road",
  "Continue straight for 1.2 km",
  "Take the ramp towards T2 Terminal",
  "Turn left onto Airport Road",
  "Arrive at destination on the right"
];
function useSpeedTracker() {
  const [speedKmh, setSpeedKmh] = reactExports.useState(0);
  const prevRef = reactExports.useRef(
    null
  );
  reactExports.useEffect(() => {
    if (!("geolocation" in navigator)) return;
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const now = Date.now();
        if (prevRef.current) {
          const dLat = lat - prevRef.current.lat;
          const dLng = lng - prevRef.current.lng;
          const distM = Math.sqrt(dLat * dLat + dLng * dLng) * 111320;
          const dtH = (now - prevRef.current.time) / 36e5;
          const speed = dtH > 0 ? Math.round(distM / 1e3 / dtH) : 0;
          setSpeedKmh(Math.min(speed, 120));
        }
        prevRef.current = { lat, lng, time: now };
      },
      () => {
        setSpeedKmh(32);
      },
      { enableHighAccuracy: true, maximumAge: 2e3 }
    );
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);
  return speedKmh;
}
function useElapsedTimer() {
  const [elapsed, setElapsed] = reactExports.useState(0);
  reactExports.useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1e3);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}
function ActiveNavigation() {
  const navigate = useNavigate();
  const { state, setActiveRideId } = useAppState();
  const [phase, setPhase] = reactExports.useState("toPickup");
  const [turnIdx, setTurnIdx] = reactExports.useState(0);
  const speedKmh = useSpeedTracker();
  const elapsed = useElapsedTimer();
  const rideType = state.selectedRide ?? RideType.ACCab;
  const rideLabel = RIDE_LABELS[rideType];
  const distanceKm = state.distanceKm ?? 2.4;
  const farePerKm = FARE_RATES[rideType];
  const estimatedFare = Math.round(farePerKm * distanceKm);
  const arrivalTime = new Date(
    Date.now() + (phase === "toPickup" ? 6 : 25) * 6e4
  );
  const arrivalStr = arrivalTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
  const distanceRemaining = phase === "toPickup" ? "1.8 km" : `${distanceKm} km`;
  reactExports.useEffect(() => {
    const id = setInterval(() => {
      setTurnIdx((i) => (i + 1) % TURN_INSTRUCTIONS.length);
    }, 15e3);
    return () => clearInterval(id);
  }, []);
  const handleLocationResolved = reactExports.useCallback((_point) => {
  }, []);
  const handleArrivedAtPickup = () => {
    setPhase("inProgress");
  };
  const handleCompleteRide = () => {
    setActiveRideId(null);
    navigate({ to: "/driver-dashboard" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "absolute top-0 inset-x-0 z-[600] bg-primary text-primary-foreground px-4 py-3 flex items-center gap-3 shadow-md",
        "data-ocid": "active_navigation.turn_banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-4 h-4 text-primary-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] opacity-80 font-medium", children: "Next turn" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-bold truncate", children: TURN_INSTRUCTIONS[turnIdx] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 opacity-70 shrink-0" })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative pt-[60px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MapContainer,
        {
          pickup: state.pickup,
          dropoff: phase === "inProgress" ? state.dropoff : void 0,
          onLocationResolved: handleLocationResolved,
          className: "absolute inset-0 h-full"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "absolute bottom-4 left-4 z-[500] w-16 h-16 bg-card border-2 border-primary rounded-full shadow-lg flex flex-col items-center justify-center",
          "data-ocid": "active_navigation.speed_indicator",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-black font-display text-primary leading-none", children: speedKmh }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground font-semibold uppercase tracking-wide", children: "km/h" })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BottomSheet, { hasHandle: true, className: "pb-safe", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-h2 text-foreground", children: phase === "toPickup" ? "Heading to Pickup" : "Passenger On Board" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-subtitle mt-0.5", children: [
            MOCK_RIDER.name,
            " · ⭐ ",
            MOCK_RIDER.rating
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "active_navigation.chat_button",
              "aria-label": "Chat with rider",
              className: "w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "w-4 h-4" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "active_navigation.call_button",
              "aria-label": "Call rider",
              className: "w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4" })
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 mb-4 mt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-1 h-1.5 rounded-full transition-smooth ${phase === "toPickup" ? "bg-primary" : "bg-primary/30"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `flex-1 h-1.5 rounded-full transition-smooth ${phase === "inProgress" ? "bg-primary" : "bg-muted"}`
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mb-1 leading-tight", children: "Arrival" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-black font-display text-foreground", children: arrivalStr })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mb-1 leading-tight", children: "Distance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-black font-display text-foreground", children: distanceRemaining })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-3 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mb-1 leading-tight", children: "Est. Fare" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-black font-display text-primary", children: [
            "₹",
            estimatedFare
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-mono font-semibold", children: [
          elapsed,
          " elapsed · ",
          rideLabel
        ] })
      ] }),
      phase === "toPickup" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "active_navigation.arrived_at_pickup_button",
          onClick: handleArrivedAtPickup,
          className: "btn-primary",
          children: "📍 Arrived at Pickup"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "active_navigation.complete_ride_button",
          onClick: handleCompleteRide,
          className: "btn-primary",
          children: "✓ Complete Ride"
        }
      )
    ] }) }) })
  ] }) });
}
export {
  ActiveNavigation as default
};
