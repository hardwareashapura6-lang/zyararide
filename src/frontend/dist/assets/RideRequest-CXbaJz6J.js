import { b as useNavigate, a as useAppState, r as reactExports, j as jsxRuntimeExports } from "./index-DFALyPis.js";
import { B as BottomSheet } from "./BottomSheet-bCo-STXh.js";
import { M as MapContainer } from "./MapContainer-CgctROg7.js";
import { b as RideType, R as RIDE_LABELS } from "./types-8lNw02ZV.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { N as Navigation } from "./navigation-C170p0JX.js";
import { M as MapPin } from "./map-pin-CTddCYto.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
const MOCK = {
  pickup: "Bandra West, Mumbai",
  dropoff: "Mumbai Airport T2",
  fare: 420,
  distanceKm: 2.4,
  etaMin: 6,
  rideType: RideType.ACCab
};
const TIMER_SECONDS = 30;
function RideRequest() {
  var _a, _b;
  const navigate = useNavigate();
  const { state, setActiveRideId } = useAppState();
  const [secondsLeft, setSecondsLeft] = reactExports.useState(TIMER_SECONDS);
  const intervalRef = reactExports.useRef(null);
  const pickup = ((_a = state.pickup) == null ? void 0 : _a.address) ?? MOCK.pickup;
  const dropoff = ((_b = state.dropoff) == null ? void 0 : _b.address) ?? MOCK.dropoff;
  const fare = state.fareEstimate ?? MOCK.fare;
  const distanceKm = state.distanceKm ?? MOCK.distanceKm;
  const etaMin = state.durationMinutes ?? MOCK.etaMin;
  const rideType = state.selectedRide ?? MOCK.rideType;
  const tripMin = Math.round(distanceKm * 6 + 5);
  const rideLabel = RIDE_LABELS[rideType];
  reactExports.useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          navigate({ to: "/driver-dashboard" });
          return 0;
        }
        return s - 1;
      });
    }, 1e3);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [navigate]);
  const progressPct = secondsLeft / TIMER_SECONDS * 100;
  const isUrgent = secondsLeft <= 10;
  const handleAccept = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setActiveRideId(BigInt(Date.now()));
    navigate({ to: "/active-navigation" });
  };
  const handleDecline = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    navigate({ to: "/driver-dashboard" });
  };
  const STATS = [
    { label: `${etaMin} min away`, icon: "🕐" },
    { label: `${distanceKm} km`, icon: "📍" },
    { label: `${tripMin} min trip`, icon: "🛣️" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 relative", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      MapContainer,
      {
        pickup: state.pickup,
        dropoff: state.dropoff,
        className: "absolute inset-0 h-full"
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-amber-500 text-white text-xs font-semibold px-4 py-2 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-3.5 h-3.5 shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Surge pricing active — 1.3× multiplier applied" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3.5 h-3.5 ml-auto shrink-0" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(BottomSheet, { hasHandle: true, className: "pb-safe", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "heading-h2 text-foreground", children: "New Request" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: `flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-smooth ${isUrgent ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"}`,
              "data-ocid": "ride_request.timer_badge",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: `w-1.5 h-1.5 rounded-full ${isUrgent ? "bg-destructive animate-pulse" : "bg-muted-foreground"}`
                  }
                ),
                secondsLeft,
                "s"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "🚗" }),
          rideLabel
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-1.5 bg-muted rounded-full mb-4 overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-full rounded-full transition-all duration-1000 ease-linear ${isUrgent ? "bg-destructive" : "bg-primary"}`,
            style: { width: `${progressPct}%` },
            "data-ocid": "ride_request.timer_progress"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-4xl font-black font-display text-foreground", children: [
            "₹",
            fare.toFixed(0)
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Estimated fare" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2 mb-4", children: STATS.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 bg-muted/60 rounded-xl py-2 px-1.5 text-center",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base leading-none", children: s.icon }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold text-foreground mt-1 leading-tight", children: s.label })
            ]
          },
          s.label
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border mb-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-3.5 h-3.5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium uppercase tracking-wide", children: "Pickup" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: pickup })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-3.5 h-4 border-l-2 border-dashed border-border mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 mb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 bg-destructive/10 rounded-full flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-destructive" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium uppercase tracking-wide", children: "Dropoff" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: dropoff })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "ride_request.accept_button",
            onClick: handleAccept,
            className: "btn-primary mb-3",
            children: "✓ Accept Request"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "ride_request.decline_button",
            onClick: handleDecline,
            className: "text-sm text-muted-foreground hover:text-foreground transition-smooth py-1 px-4",
            children: "Decline"
          }
        ) })
      ] }) })
    ] })
  ] }) });
}
export {
  RideRequest as default
};
