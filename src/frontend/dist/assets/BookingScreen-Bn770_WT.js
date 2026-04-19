import { j as jsxRuntimeExports, b as useNavigate, a as useAppState, r as reactExports } from "./index-DFALyPis.js";
import { B as BottomSheet } from "./BottomSheet-bCo-STXh.js";
import { M as MapContainer } from "./MapContainer-CgctROg7.js";
import { R as RIDE_LABELS, a as RIDE_SUBTITLES, b as RideType, F as FARE_RATES, P as PaymentMethod, c as RIDE_ORDER } from "./types-8lNw02ZV.js";
import { N as Navigation } from "./navigation-C170p0JX.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { M as MapPin } from "./map-pin-CTddCYto.js";
import { U as User } from "./user-LnSneuNa.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "22", x2: "18", y1: "12", y2: "12", key: "l9bcsi" }],
  ["line", { x1: "6", x2: "2", y1: "12", y2: "12", key: "13hhkx" }],
  ["line", { x1: "12", x2: "12", y1: "6", y2: "2", key: "10w3f3" }],
  ["line", { x1: "12", x2: "12", y1: "22", y2: "18", key: "15g9kq" }]
];
const Crosshair = createLucideIcon("crosshair", __iconNode);
function Layout({
  children,
  header,
  noPadding = false,
  className = "",
  hideFooter = false
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg", children: [
    header && /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "bg-card border-b border-border px-5 py-4 flex items-center justify-between shrink-0 shadow-xs", children: header }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "main",
      {
        className: `flex-1 flex flex-col overflow-y-auto ${noPadding ? "" : "p-4"} ${className}`,
        children
      }
    ),
    !hideFooter && /* @__PURE__ */ jsxRuntimeExports.jsx("footer", { className: "bg-muted/40 border-t border-border px-5 py-2 text-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      ".",
      " ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`,
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-primary hover:underline",
          children: "Built with caffeine.ai"
        }
      )
    ] }) })
  ] }) });
}
const RIDE_ICONS = {
  [RideType.Bike]: "🏍️",
  [RideType.Auto]: "🛺",
  [RideType.ACCab]: "🚗",
  [RideType.Premium]: "🚙"
};
function RideTypeCard({
  rideType,
  isSelected,
  distanceKm = 3,
  onSelect,
  showBestValue = false
}) {
  const fare = Math.round(FARE_RATES[rideType] * distanceKm);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onSelect(rideType),
      "data-ocid": `ride_type.${rideType.toLowerCase()}.card`,
      className: `ride-option-card text-left w-full relative ${isSelected ? "ride-option-card-selected" : ""}`,
      children: [
        showBestValue && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full", children: "Best Value" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-3xl shrink-0",
              role: "img",
              "aria-label": RIDE_LABELS[rideType],
              children: RIDE_ICONS[rideType]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm font-display", children: RIDE_LABELS[rideType] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: RIDE_SUBTITLES[rideType] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground mt-1 text-sm", children: [
              "₹",
              fare
            ] })
          ] })
        ] })
      ]
    }
  );
}
const DEFAULT_PICKUP = {
  lat: 28.6304,
  lng: 77.2177,
  address: "Connaught Place, New Delhi"
};
const DEFAULT_DROPOFF = {
  lat: 28.6129,
  lng: 77.2295,
  address: "India Gate, New Delhi"
};
function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
  return Math.max(0.5, R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}
function getRideLabel(ride) {
  if (ride === RideType.Bike) return "Bike";
  if (ride === RideType.Auto) return "Auto";
  if (ride === RideType.ACCab) return "AC Cab";
  return "Premium";
}
function BookingScreen() {
  const navigate = useNavigate();
  const {
    state,
    setPickup,
    setDropoff,
    setSelectedRide,
    setFareEstimate,
    setPaymentMethod
  } = useAppState();
  const [localPickup, setLocalPickup] = reactExports.useState(
    state.pickup ?? DEFAULT_PICKUP
  );
  const [localDropoff, setLocalDropoff] = reactExports.useState(
    state.dropoff ?? DEFAULT_DROPOFF
  );
  const [selectedRide, setLocalSelectedRide] = reactExports.useState(
    state.selectedRide ?? RideType.Bike
  );
  const [payment, setPayment] = reactExports.useState(PaymentMethod.Cash);
  const [editingPickup, setEditingPickup] = reactExports.useState(false);
  const [editingDropoff, setEditingDropoff] = reactExports.useState(false);
  const [pickupInput, setPickupInput] = reactExports.useState(localPickup.address);
  const [dropoffInput, setDropoffInput] = reactExports.useState(localDropoff.address);
  const [locating, setLocating] = reactExports.useState(false);
  const pickupInputRef = reactExports.useRef(null);
  const dropoffInputRef = reactExports.useRef(null);
  const distanceKm = haversineKm(
    localPickup.lat,
    localPickup.lng,
    localDropoff.lat,
    localDropoff.lng
  );
  const fare = Math.round(FARE_RATES[selectedRide] * distanceKm);
  const durationMin = Math.round(distanceKm / 25 * 60);
  const arrivalMin = Math.max(2, Math.round(durationMin / 5));
  const handleLocationResolved = reactExports.useCallback(
    (point) => {
      setLocalPickup(point);
      setPickupInput(point.address);
      setPickup(point);
    },
    [setPickup]
  );
  const handleGetCurrentLocation = () => {
    if (!("geolocation" in navigator)) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const point = {
          lat,
          lng,
          address: "My Current Location"
        };
        setLocalPickup(point);
        setPickupInput(point.address);
        setPickup(point);
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 8e3 }
    );
  };
  const commitPickup = () => {
    if (pickupInput.trim()) {
      const updated = {
        ...localPickup,
        address: pickupInput.trim()
      };
      setLocalPickup(updated);
      setPickup(updated);
    }
    setEditingPickup(false);
  };
  const commitDropoff = () => {
    if (dropoffInput.trim()) {
      const updated = {
        ...localDropoff,
        address: dropoffInput.trim()
      };
      setLocalDropoff(updated);
      setDropoff(updated);
    }
    setEditingDropoff(false);
  };
  const handleConfirm = () => {
    setPickup(localPickup);
    setDropoff(localDropoff);
    setSelectedRide(selectedRide);
    setFareEstimate(fare, distanceKm, durationMin);
    setPaymentMethod(payment);
    navigate({ to: "/booking-confirm" });
  };
  const header = /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "booking.back_button",
        onClick: () => navigate({ to: "/" }),
        className: "w-8 h-8 flex items-center justify-center text-foreground hover:text-primary transition-smooth",
        "aria-label": "Menu",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "svg",
          {
            width: "20",
            height: "20",
            viewBox: "0 0 20 20",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "5", x2: "17", y2: "5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "10", x2: "17", y2: "10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("line", { x1: "3", y1: "15", x2: "17", y2: "15" })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-lg text-foreground", children: "Zyara" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        "data-ocid": "booking.profile_button",
        className: "w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden",
        "aria-label": "Profile",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-5 h-5 text-muted-foreground" })
      }
    )
  ] });
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { header, noPadding: true, hideFooter: true, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 pb-2 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-elevated p-0 overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3 border-b border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Navigation, { className: "w-5 h-5 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: editingPickup ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: pickupInputRef,
            value: pickupInput,
            onChange: (e) => setPickupInput(e.target.value),
            onBlur: commitPickup,
            onKeyDown: (e) => e.key === "Enter" && commitPickup(),
            "data-ocid": "booking.pickup_input",
            className: "w-full bg-transparent outline-none font-bold text-foreground text-sm placeholder:text-muted-foreground",
            placeholder: "Enter pickup location"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm truncate", children: localPickup.address }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Where to?" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "booking.locate_button",
              onClick: handleGetCurrentLocation,
              disabled: locating,
              className: "text-primary hover:text-primary/80 transition-smooth p-1",
              "aria-label": "Use my location",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Crosshair,
                {
                  className: `w-4 h-4 ${locating ? "animate-spin" : ""}`
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "booking.pickup_edit_button",
              onClick: () => {
                setEditingPickup(true);
                setTimeout(() => {
                  var _a;
                  return (_a = pickupInputRef.current) == null ? void 0 : _a.focus();
                }, 0);
              },
              className: "text-xs text-muted-foreground hover:text-primary transition-smooth flex items-center gap-0.5 ml-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "svg",
                  {
                    width: "14",
                    height: "14",
                    viewBox: "0 0 24 24",
                    fill: "none",
                    stroke: "currentColor",
                    strokeWidth: "2",
                    "aria-hidden": "true",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                    ]
                  }
                ),
                "Edit"
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center pl-[26px] py-0.5 gap-0.5", children: [0, 1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0.5 h-1 bg-border rounded-full" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-4 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-5 h-5 text-primary shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 min-w-0", children: editingDropoff ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            ref: dropoffInputRef,
            value: dropoffInput,
            onChange: (e) => setDropoffInput(e.target.value),
            onBlur: commitDropoff,
            onKeyDown: (e) => e.key === "Enter" && commitDropoff(),
            "data-ocid": "booking.dropoff_input",
            className: "w-full bg-transparent outline-none font-bold text-foreground text-sm placeholder:text-muted-foreground",
            placeholder: "Enter destination"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm truncate", children: localDropoff.address }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Where to?" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "booking.dropoff_edit_button",
            onClick: () => {
              setEditingDropoff(true);
              setTimeout(() => {
                var _a;
                return (_a = dropoffInputRef.current) == null ? void 0 : _a.focus();
              }, 0);
            },
            className: "text-xs text-muted-foreground hover:text-primary transition-smooth shrink-0 flex items-center gap-0.5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "svg",
                {
                  width: "14",
                  height: "14",
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  strokeWidth: "2",
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("path", { d: "M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" })
                  ]
                }
              ),
              "Edit"
            ]
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        MapContainer,
        {
          pickup: localPickup,
          dropoff: localDropoff,
          onLocationResolved: handleLocationResolved,
          className: "h-[210px]"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-3 left-1/2 -translate-x-1/2 z-[500] bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-xl shadow-md flex flex-col items-center leading-tight", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          distanceKm.toFixed(1),
          " km"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-normal opacity-90", children: [
          durationMin,
          " min"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(BottomSheet, { className: "flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-safe pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-sm text-muted-foreground mb-3 font-medium", children: "Available Rides Near You" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-2 gap-3 mb-4",
          "data-ocid": "booking.ride_grid",
          children: RIDE_ORDER.map((rideType) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            RideTypeCard,
            {
              rideType,
              isSelected: selectedRide === rideType,
              distanceKm,
              onSelect: setLocalSelectedRide,
              showBestValue: rideType === RideType.Bike
            },
            rideType
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium shrink-0", children: "Pay via:" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex flex-1 rounded-xl border border-border overflow-hidden",
            "data-ocid": "booking.payment_toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "booking.payment_cash_button",
                  onClick: () => setPayment(PaymentMethod.Cash),
                  className: `flex-1 py-2 text-sm font-semibold transition-smooth ${payment === PaymentMethod.Cash ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/30"}`,
                  children: "💵 Cash"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": "booking.payment_online_button",
                  onClick: () => setPayment(PaymentMethod.Stripe),
                  className: `flex-1 py-2 text-sm font-semibold transition-smooth border-l border-border ${payment === PaymentMethod.Stripe ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:bg-muted/30"}`,
                  children: "💳 Online"
                }
              )
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center justify-between bg-muted/40 rounded-xl px-4 py-2.5 mb-3 border border-border",
          "data-ocid": "booking.fare_estimate",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Fare estimate" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground text-base", children: [
                "₹",
                fare
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                distanceKm.toFixed(1),
                " km · ",
                durationMin,
                " min"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                "Arriving in ",
                arrivalMin,
                " mins"
              ] })
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "button",
        {
          type: "button",
          "data-ocid": "booking.confirm_button",
          onClick: handleConfirm,
          className: "btn-primary",
          children: [
            "Confirm ",
            getRideLabel(selectedRide),
            " · ₹",
            fare
          ]
        }
      )
    ] }) })
  ] });
}
export {
  BookingScreen as default
};
