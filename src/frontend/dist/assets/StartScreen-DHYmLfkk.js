import { u as useInternetIdentity, r as reactExports, a as useAppState, b as useNavigate, j as jsxRuntimeExports } from "./index-DFALyPis.js";
import { U as UserRole } from "./types-8lNw02ZV.js";
import { c as createLucideIcon } from "./createLucideIcon-CLFRJq9e.js";
import { U as User } from "./user-LnSneuNa.js";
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
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
];
const Car = createLucideIcon("car", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode);
function useAuth() {
  const {
    identity,
    login,
    clear,
    loginStatus,
    isAuthenticated,
    isInitializing,
    isLoggingIn
  } = useInternetIdentity();
  const principal = (identity == null ? void 0 : identity.getPrincipal().toText()) ?? null;
  const isLoading = isInitializing || isLoggingIn || loginStatus === "logging-in";
  return {
    isAuthenticated,
    principal,
    login,
    logout: clear,
    isLoading
  };
}
function StartScreen() {
  const [selectedRole, setSelectedRole] = reactExports.useState("Rider");
  const { isAuthenticated, login, isLoading } = useAuth();
  const { setUserRole } = useAppState();
  const navigate = useNavigate();
  function applyRoleAndNavigate() {
    if (selectedRole === "Rider") {
      setUserRole(UserRole.Rider);
      navigate({ to: "/booking" });
    } else {
      setUserRole(UserRole.Driver);
      navigate({ to: "/driver-dashboard" });
    }
  }
  function handleGetStarted() {
    if (!isAuthenticated) {
      login();
      return;
    }
    applyRoleAndNavigate();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-h-screen flex items-center justify-center overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0",
        style: {
          background: "linear-gradient(155deg, oklch(0.88 0.04 240) 0%, oklch(0.92 0.02 220) 35%, oklch(0.93 0.015 200) 65%, oklch(0.89 0.04 255) 100%)"
        },
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.12]",
        style: {
          backgroundImage: "linear-gradient(oklch(0.50 0.08 255) 1px, transparent 1px), linear-gradient(90deg, oklch(0.50 0.08 255) 1px, transparent 1px)",
          backgroundSize: "48px 48px"
        },
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "absolute inset-0 opacity-[0.07]",
        style: {
          background: "repeating-linear-gradient(55deg, transparent, transparent 90px, oklch(0.45 0.10 255) 90px, oklch(0.45 0.10 255) 93px)"
        },
        "aria-hidden": "true"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "start.card",
        className: "relative z-10 w-full max-w-sm mx-4 bg-card rounded-3xl overflow-hidden",
        style: {
          boxShadow: "0 24px 64px oklch(0.28 0.10 258 / 0.22), 0 4px 16px oklch(0.28 0.10 258 / 0.10)"
        },
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-primary w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 pt-8 pb-8 flex flex-col gap-6", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-10 h-10 text-primary", strokeWidth: 1.5 }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl font-bold text-foreground tracking-tight font-display", children: "ZyaraRide" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Your journey, your way" })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wider", children: "I am a" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  "data-ocid": "start.rider_card",
                  className: [
                    "flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-smooth cursor-pointer focus-within:ring-2 focus-within:ring-ring",
                    selectedRole === "Rider" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30 hover:bg-muted/20"
                  ].join(" "),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "radio",
                        name: "role",
                        value: "Rider",
                        checked: selectedRole === "Rider",
                        onChange: () => setSelectedRole("Rider"),
                        className: "sr-only"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: [
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-smooth",
                          selectedRole === "Rider" ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground"
                        ].join(" "),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-6 h-6", strokeWidth: 1.8 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: [
                            "text-sm font-semibold transition-smooth",
                            selectedRole === "Rider" ? "text-primary" : "text-foreground"
                          ].join(" "),
                          children: "Rider"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: "Book a ride" })
                    ] }),
                    selectedRole === "Rider" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-primary-foreground" }) })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "label",
                {
                  "data-ocid": "start.driver_card",
                  className: [
                    "flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-smooth cursor-pointer focus-within:ring-2 focus-within:ring-ring",
                    selectedRole === "Driver" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-primary/30 hover:bg-muted/20"
                  ].join(" "),
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        type: "radio",
                        name: "role",
                        value: "Driver",
                        checked: selectedRole === "Driver",
                        onChange: () => setSelectedRole("Driver"),
                        className: "sr-only"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: [
                          "w-12 h-12 rounded-xl flex items-center justify-center transition-smooth",
                          selectedRole === "Driver" ? "bg-primary text-primary-foreground" : "bg-muted/50 text-muted-foreground"
                        ].join(" "),
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(Car, { className: "w-6 h-6", strokeWidth: 1.8 })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: [
                            "text-sm font-semibold transition-smooth",
                            selectedRole === "Driver" ? "text-primary" : "text-foreground"
                          ].join(" "),
                          children: "Driver"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5 leading-tight", children: "Start earning" })
                    ] }),
                    selectedRole === "Driver" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 rounded-full bg-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-primary-foreground" }) })
                  ]
                }
              )
            ] }),
            !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground -mt-2", children: "Secure login with Internet Identity" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                "data-ocid": "start.get_started_button",
                type: "button",
                onClick: handleGetStarted,
                disabled: isLoading,
                "aria-busy": isLoading,
                className: "btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed",
                children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin", "aria-hidden": "true" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Connecting…" })
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Get Started" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-center text-xs text-muted-foreground -mt-2", children: [
              "By continuing you agree to our",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-medium cursor-pointer hover:underline", children: "Terms of Service" })
            ] })
          ] })
        ]
      }
    )
  ] });
}
export {
  StartScreen as default
};
