import { b as useNavigate, a as useAppState, r as reactExports, j as jsxRuntimeExports } from "./index-DFALyPis.js";
import { B as BottomSheet } from "./BottomSheet-bCo-STXh.js";
import { M as MapContainer } from "./MapContainer-CgctROg7.js";
import { R as RIDE_LABELS, P as PaymentMethod, b as RideType } from "./types-8lNw02ZV.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { S as Star, X } from "./x-Btx1-IAb.js";
import { P as Phone } from "./phone-B-_00upg.js";
import { M as MapPin } from "./map-pin-CTddCYto.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$1);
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
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
const MOCK_DRIVER = {
  name: "Rahul Kumar",
  rating: 4.8,
  vehicleModel: "Honda Activa",
  vehicleNumber: "MH-02-AB-1234",
  initials: "RK"
};
const RIDE_VEHICLE = {
  [RideType.Bike]: "Honda Activa",
  [RideType.Auto]: "Bajaj Auto",
  [RideType.ACCab]: "Maruti Swift Dzire",
  [RideType.Premium]: "Toyota Innova"
};
function BookingConfirm() {
  var _a, _b;
  const navigate = useNavigate();
  const { state, resetState } = useAppState();
  const [phase, setPhase] = reactExports.useState("finding");
  const [dotCount, setDotCount] = reactExports.useState(1);
  const rideLabel = state.selectedRide ? RIDE_LABELS[state.selectedRide] : "Zyara Bike";
  const fare = state.fareEstimate ?? 70;
  const distanceKm = state.distanceKm ?? 5;
  const durationMin = state.durationMinutes ?? 20;
  const etaMin = Math.max(4, Math.round(durationMin / 5));
  const vehicleModel = state.selectedRide ? RIDE_VEHICLE[state.selectedRide] : MOCK_DRIVER.vehicleModel;
  reactExports.useEffect(() => {
    if (phase !== "finding") return;
    const interval = setInterval(() => {
      setDotCount((d) => d % 3 + 1);
    }, 500);
    return () => clearInterval(interval);
  }, [phase]);
  reactExports.useEffect(() => {
    const t = setTimeout(() => setPhase("found"), 3e3);
    return () => clearTimeout(t);
  }, []);
  reactExports.useEffect(() => {
    const t = setTimeout(() => navigate({ to: "/trip-receipt" }), 3e4);
    return () => clearTimeout(t);
  }, [navigate]);
  const handleCancel = () => {
    resetState();
    navigate({ to: "/booking" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col h-screen bg-background overflow-hidden max-w-sm mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 relative min-h-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MapContainer,
        {
          pickup: state.pickup,
          dropoff: state.dropoff,
          className: "h-full"
        }
      ),
      phase === "found" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-1/2 -translate-x-1/2 z-[600]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 bg-card border border-border shadow-md rounded-full px-3 py-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-primary", children: [
          "Arriving in ",
          etaMin,
          "-",
          etaMin + 4,
          " min"
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomSheet, { className: "shrink-0 max-h-[65vh] overflow-y-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-6 pt-1", children: [
      phase === "finding" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col items-center gap-3 py-6",
          "data-ocid": "booking_confirm.finding_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-14 h-14", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full border-4 border-primary/20" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🛵" }) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-base font-bold text-foreground font-display", children: [
                "Finding your driver",
                ".".repeat(dotCount)
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Matching you with a nearby driver" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-muted/60 rounded-full px-4 py-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: rideLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-1 h-1 rounded-full bg-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary", children: [
                "₹",
                fare,
                " est."
              ] })
            ] })
          ]
        }
      ),
      phase === "found" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex flex-col gap-4 pt-2",
          "data-ocid": "booking_confirm.found_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-primary/8 border border-primary/20 rounded-xl px-4 py-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-semibold text-primary", children: [
                  "Arriving in ",
                  etaMin,
                  "–",
                  etaMin + 4,
                  " min"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                distanceKm.toFixed(1),
                " km"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "card-elevated p-4",
                "data-ocid": "booking_confirm.driver_card",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 bg-primary rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-bold text-sm font-display", children: MOCK_DRIVER.initials }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm leading-tight", children: MOCK_DRIVER.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mt-0.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3 h-3 text-amber-500 fill-amber-500" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: MOCK_DRIVER.rating }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground ml-1", children: [
                        "• ",
                        vehicleModel
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono mt-0.5", children: MOCK_DRIVER.vehicleNumber })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      "data-ocid": "booking_confirm.call_driver_button",
                      "aria-label": "Call driver",
                      className: "w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary/20 transition-smooth shrink-0",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" })
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: rideLabel }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "status-badge bg-muted text-muted-foreground text-xs", children: [
                  distanceKm.toFixed(1),
                  " km"
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-base font-black font-display text-primary", children: [
                "₹",
                fare,
                " est."
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-2.5 h-2.5 rounded-full bg-primary shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground truncate font-medium", children: ((_a = state.pickup) == null ? void 0 : _a.address) ?? "Pickup location" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "ml-[5px] w-px h-3 bg-border mb-2.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 text-destructive shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: ((_b = state.dropoff) == null ? void 0 : _b.address) ?? "Dropoff location" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2", children: state.paymentMethod === PaymentMethod.Stripe ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "status-badge bg-primary/10 text-primary border border-primary/20",
                "data-ocid": "booking_confirm.payment_badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-3 h-3 mr-1" }),
                  "Paid Online"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "status-badge bg-muted text-muted-foreground border border-border",
                "data-ocid": "booking_confirm.payment_badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "w-3 h-3 mr-1" }),
                  "Cash"
                ]
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "booking_confirm.cancel_button",
          onClick: handleCancel,
          className: "mt-4 w-full py-3 rounded-xl border-2 border-destructive/40 text-destructive text-sm font-semibold hover:bg-destructive/5 active:scale-[0.98] transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 inline mr-1.5 -mt-0.5" }),
            "Cancel Ride"
          ]
        }
      )
    ] }) })
  ] });
}
export {
  BookingConfirm as default
};
