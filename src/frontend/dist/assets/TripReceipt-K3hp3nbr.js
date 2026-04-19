import { b as useNavigate, a as useAppState, r as reactExports, j as jsxRuntimeExports } from "./index-DFALyPis.js";
import { M as MapContainer } from "./MapContainer-CgctROg7.js";
import { b as RideType, P as PaymentMethod, F as FARE_RATES } from "./types-8lNw02ZV.js";
import { X, S as Star } from "./x-Btx1-IAb.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { M as MapPin } from "./map-pin-CTddCYto.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode);
const MOCK_DRIVER = {
  name: "Rahul Kumar",
  rating: 4.8,
  vehicleNumber: "MH-02-AB-1234",
  initials: "RK"
};
const BASE_FARE = 35;
const TIME_RATE_PER_MIN = 5;
const TOLLS = 0;
function calcBreakdown(rideType, distanceKm, durationMin) {
  const distCharge = Math.round(FARE_RATES[rideType] * distanceKm * 100) / 100;
  const timeCharge = Math.round(TIME_RATE_PER_MIN * durationMin * 100) / 100;
  const total = Math.round((BASE_FARE + distCharge + timeCharge + TOLLS) * 100) / 100;
  return { distCharge, timeCharge, total };
}
function TripReceipt() {
  var _a, _b;
  const navigate = useNavigate();
  const { state, resetState } = useAppState();
  const [selectedRating, setSelectedRating] = reactExports.useState(0);
  const [hoverRating, setHoverRating] = reactExports.useState(0);
  const rideType = state.selectedRide ?? RideType.Bike;
  const distanceKm = state.distanceKm ?? 5;
  const durationMin = state.durationMinutes ?? 20;
  const { distCharge, timeCharge, total } = calcBreakdown(
    rideType,
    distanceKm,
    durationMin
  );
  const isPaidOnline = state.paymentMethod === PaymentMethod.Stripe;
  const handleBookAnother = () => {
    resetState();
    navigate({ to: "/booking" });
  };
  const handleClose = () => {
    resetState();
    navigate({ to: "/booking" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col min-h-screen bg-background max-w-sm mx-auto",
      "data-ocid": "trip_receipt.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-4 py-4 bg-card border-b border-border sticky top-0 z-10", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-bold font-display text-foreground", children: "Trip Receipt" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "trip_receipt.close_button",
              onClick: handleClose,
              "aria-label": "Close receipt",
              className: "w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted/50 transition-smooth",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4 text-muted-foreground" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto px-4 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-4 rounded-xl overflow-hidden border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              MapContainer,
              {
                pickup: state.pickup,
                dropoff: state.dropoff,
                className: "h-[150px]"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute top-2 right-2 z-[600] bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full shadow-md", children: [
              durationMin,
              " min"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-2 mt-5 mb-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 bg-emerald-50 border-2 border-emerald-200 rounded-full flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-7 h-7 text-emerald-500" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: "Total Fare" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-4xl font-black font-display text-foreground leading-none mt-1",
                  "data-ocid": "trip_receipt.total_fare",
                  children: [
                    "₹",
                    total.toFixed(2)
                  ]
                }
              )
            ] }),
            isPaidOnline ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "status-badge bg-emerald-50 text-emerald-700 border border-emerald-200",
                "data-ocid": "trip_receipt.payment_badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "w-3 h-3 mr-1" }),
                  "Paid via Stripe ✓"
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "status-badge bg-muted text-muted-foreground border border-border",
                "data-ocid": "trip_receipt.payment_badge",
                children: "Paid via Cash"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-elevated mb-4",
              "data-ocid": "trip_receipt.fare_breakdown",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-4 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-display font-semibold mb-3", children: "Fare Breakdown" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 flex flex-col gap-2.5 pb-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Base Fare" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      "₹",
                      BASE_FARE.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Distance (",
                      distanceKm.toFixed(1),
                      " km × ₹",
                      FARE_RATES[rideType],
                      "/km)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      "₹",
                      distCharge.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
                      "Time (",
                      durationMin,
                      " min × ₹",
                      TIME_RATE_PER_MIN,
                      "/min)"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      "₹",
                      timeCharge.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Tolls & Fees" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                      "₹",
                      TOLLS.toFixed(2)
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-px bg-border my-1" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Total" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xl font-black font-display text-primary", children: [
                      "₹",
                      total.toFixed(2)
                    ] })
                  ] })
                ] })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-4 mb-4", children: [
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
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "card-elevated p-4 mb-6",
              "data-ocid": "trip_receipt.rating_section",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wider font-display font-semibold mb-3", children: "Rate Your Trip" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary-foreground font-bold text-xs font-display", children: MOCK_DRIVER.initials }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: MOCK_DRIVER.name }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-mono", children: MOCK_DRIVER.vehicleNumber })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: "w-3.5 h-3.5 text-amber-500 fill-amber-500" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-foreground", children: MOCK_DRIVER.rating })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 justify-center", children: [1, 2, 3, 4, 5].map((star) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `trip_receipt.star_rating.${star}`,
                    className: "w-10 h-10 flex items-center justify-center hover:scale-110 transition-smooth",
                    "aria-label": `Rate ${star} stars`,
                    onMouseEnter: () => setHoverRating(star),
                    onMouseLeave: () => setHoverRating(0),
                    onClick: () => setSelectedRating(star),
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Star,
                      {
                        className: `w-7 h-7 transition-colors duration-150 ${star <= (hoverRating || selectedRating) ? "text-amber-400 fill-amber-400" : "text-muted-foreground/40"}`
                      }
                    )
                  },
                  star
                )) }),
                selectedRating > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-center text-xs text-muted-foreground mt-2",
                    "data-ocid": "trip_receipt.rating_success_state",
                    children: selectedRating === 5 ? "Excellent! Thanks for the feedback ✨" : selectedRating >= 4 ? "Great ride! Thanks for rating." : selectedRating >= 3 ? "Thanks for your feedback." : "Sorry about that. We'll improve."
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "trip_receipt.book_another_button",
              onClick: handleBookAnother,
              className: "btn-primary text-base rounded-xl",
              children: "Book Another Ride"
            }
          )
        ] })
      ]
    }
  );
}
export {
  TripReceipt as default
};
