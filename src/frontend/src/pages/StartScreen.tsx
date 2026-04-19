import { useNavigate } from "@tanstack/react-router";
import { Car, Loader2, User } from "lucide-react";
import { useState } from "react";
import { useAppState } from "../hooks/useAppState";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";

type RoleOption = "Rider" | "Driver";

export default function StartScreen() {
  const [selectedRole, setSelectedRole] = useState<RoleOption>("Rider");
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

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Map-like gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(155deg, oklch(0.88 0.04 240) 0%, oklch(0.92 0.02 220) 35%, oklch(0.93 0.015 200) 65%, oklch(0.89 0.04 255) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Grid lines for map feel */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.50 0.08 255) 1px, transparent 1px), linear-gradient(90deg, oklch(0.50 0.08 255) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Diagonal road streaks */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          background:
            "repeating-linear-gradient(55deg, transparent, transparent 90px, oklch(0.45 0.10 255) 90px, oklch(0.45 0.10 255) 93px)",
        }}
        aria-hidden="true"
      />

      {/* Main card */}
      <div
        data-ocid="start.card"
        className="relative z-10 w-full max-w-sm mx-4 bg-card rounded-3xl overflow-hidden"
        style={{
          boxShadow:
            "0 24px 64px oklch(0.28 0.10 258 / 0.22), 0 4px 16px oklch(0.28 0.10 258 / 0.10)",
        }}
      >
        {/* Top accent bar */}
        <div className="h-1 bg-primary w-full" />

        <div className="px-6 pt-8 pb-8 flex flex-col gap-6">
          {/* Logo + branding */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-2xl bg-primary/10 border-2 border-primary/20 flex items-center justify-center">
              <Car className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
            <div className="text-center">
              <h1 className="text-3xl font-bold text-foreground tracking-tight font-display">
                ZyaraRide
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                Your journey, your way
              </p>
            </div>
          </div>

          {/* Section divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              I am a
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3">
            {/* Rider option */}
            <label
              data-ocid="start.rider_card"
              className={[
                "flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-smooth cursor-pointer focus-within:ring-2 focus-within:ring-ring",
                selectedRole === "Rider"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/30 hover:bg-muted/20",
              ].join(" ")}
            >
              <input
                type="radio"
                name="role"
                value="Rider"
                checked={selectedRole === "Rider"}
                onChange={() => setSelectedRole("Rider")}
                className="sr-only"
              />
              <div
                className={[
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-smooth",
                  selectedRole === "Rider"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground",
                ].join(" ")}
              >
                <User className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <div className="text-center">
                <p
                  className={[
                    "text-sm font-semibold transition-smooth",
                    selectedRole === "Rider"
                      ? "text-primary"
                      : "text-foreground",
                  ].join(" ")}
                >
                  Rider
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                  Book a ride
                </p>
              </div>
              {selectedRole === "Rider" && (
                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                </div>
              )}
            </label>

            {/* Driver option */}
            <label
              data-ocid="start.driver_card"
              className={[
                "flex flex-col items-center gap-2.5 p-4 rounded-xl border-2 transition-smooth cursor-pointer focus-within:ring-2 focus-within:ring-ring",
                selectedRole === "Driver"
                  ? "border-primary bg-primary/5"
                  : "border-border bg-card hover:border-primary/30 hover:bg-muted/20",
              ].join(" ")}
            >
              <input
                type="radio"
                name="role"
                value="Driver"
                checked={selectedRole === "Driver"}
                onChange={() => setSelectedRole("Driver")}
                className="sr-only"
              />
              <div
                className={[
                  "w-12 h-12 rounded-xl flex items-center justify-center transition-smooth",
                  selectedRole === "Driver"
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/50 text-muted-foreground",
                ].join(" ")}
              >
                <Car className="w-6 h-6" strokeWidth={1.8} />
              </div>
              <div className="text-center">
                <p
                  className={[
                    "text-sm font-semibold transition-smooth",
                    selectedRole === "Driver"
                      ? "text-primary"
                      : "text-foreground",
                  ].join(" ")}
                >
                  Driver
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                  Start earning
                </p>
              </div>
              {selectedRole === "Driver" && (
                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                </div>
              )}
            </label>
          </div>

          {/* Auth hint */}
          {!isAuthenticated && (
            <p className="text-center text-xs text-muted-foreground -mt-2">
              Secure login with Internet Identity
            </p>
          )}

          {/* CTA button */}
          <button
            data-ocid="start.get_started_button"
            type="button"
            onClick={handleGetStarted}
            disabled={isLoading}
            aria-busy={isLoading}
            className="btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Connecting…</span>
              </>
            ) : (
              <span>Get Started</span>
            )}
          </button>

          {/* Terms */}
          <p className="text-center text-xs text-muted-foreground -mt-2">
            By continuing you agree to our{" "}
            <span className="text-primary font-medium cursor-pointer hover:underline">
              Terms of Service
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
