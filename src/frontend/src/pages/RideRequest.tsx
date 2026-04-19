import { useNavigate } from "@tanstack/react-router";
import { MapPin, Navigation, TrendingUp, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BottomSheet } from "../components/BottomSheet";
import { MapContainer } from "../components/MapContainer";
import { useAppState } from "../hooks/useAppState";
import { RIDE_LABELS, RideType } from "../types";

const MOCK = {
  pickup: "Bandra West, Mumbai",
  dropoff: "Mumbai Airport T2",
  fare: 420,
  distanceKm: 2.4,
  etaMin: 6,
  tripMin: 25,
  rideType: RideType.ACCab,
  surgeMultiplier: 1.3,
};

const TIMER_SECONDS = 30;

export default function RideRequest() {
  const navigate = useNavigate();
  const { state, setActiveRideId } = useAppState();
  const [secondsLeft, setSecondsLeft] = useState(TIMER_SECONDS);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Read ride details from state or fall back to mock
  const pickup = state.pickup?.address ?? MOCK.pickup;
  const dropoff = state.dropoff?.address ?? MOCK.dropoff;
  const fare = state.fareEstimate ?? MOCK.fare;
  const distanceKm = state.distanceKm ?? MOCK.distanceKm;
  const etaMin = state.durationMinutes ?? MOCK.etaMin;
  const rideType = state.selectedRide ?? MOCK.rideType;
  const tripMin = Math.round(distanceKm * 6 + 5);
  const rideLabel = RIDE_LABELS[rideType];

  // 30-second countdown timer
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current!);
          navigate({ to: "/driver-dashboard" });
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [navigate]);

  const progressPct = (secondsLeft / TIMER_SECONDS) * 100;
  const isUrgent = secondsLeft <= 10;

  const handleAccept = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    // Simulate a ride ID assignment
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
    { label: `${tripMin} min trip`, icon: "🛣️" },
  ];

  return (
    <div className="min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center">
      <div className="relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg">
        {/* Full-screen map */}
        <div className="flex-1 relative">
          <MapContainer
            pickup={state.pickup}
            dropoff={state.dropoff}
            className="absolute inset-0 h-full"
          />
        </div>

        {/* Bottom sheet overlay */}
        <div className="relative z-10 shrink-0">
          {/* Surge notification bar */}
          <div className="bg-amber-500 text-white text-xs font-semibold px-4 py-2 flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span>Surge pricing active — 1.3× multiplier applied</span>
            <Zap className="w-3.5 h-3.5 ml-auto shrink-0" />
          </div>

          <BottomSheet hasHandle={true} className="pb-safe">
            <div className="px-5 pb-6">
              {/* Heading row + timer badge */}
              <div className="flex items-center justify-between mb-1">
                <h2 className="heading-h2 text-foreground">New Request</h2>
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-smooth ${
                    isUrgent
                      ? "bg-destructive/10 text-destructive"
                      : "bg-muted text-muted-foreground"
                  }`}
                  data-ocid="ride_request.timer_badge"
                >
                  <div
                    className={`w-1.5 h-1.5 rounded-full ${isUrgent ? "bg-destructive animate-pulse" : "bg-muted-foreground"}`}
                  />
                  {secondsLeft}s
                </div>
              </div>

              {/* Ride type badge */}
              <span className="inline-flex items-center gap-1.5 bg-primary/10 text-primary text-xs font-semibold px-3 py-1 rounded-full mb-3">
                <span>🚗</span>
                {rideLabel}
              </span>

              {/* Timer progress bar */}
              <div className="w-full h-1.5 bg-muted rounded-full mb-4 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ease-linear ${isUrgent ? "bg-destructive" : "bg-primary"}`}
                  style={{ width: `${progressPct}%` }}
                  data-ocid="ride_request.timer_progress"
                />
              </div>

              {/* Fare */}
              <div className="text-center mb-4">
                <p className="text-4xl font-black font-display text-foreground">
                  ₹{fare.toFixed(0)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Estimated fare
                </p>
              </div>

              {/* Stats chips row */}
              <div className="flex gap-2 mb-4">
                {STATS.map((s) => (
                  <div
                    key={s.label}
                    className="flex-1 bg-muted/60 rounded-xl py-2 px-1.5 text-center"
                  >
                    <span className="text-base leading-none">{s.icon}</span>
                    <p className="text-[11px] font-semibold text-foreground mt-1 leading-tight">
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="border-t border-border mb-4" />

              {/* Pickup row */}
              <div className="flex items-start gap-3 mb-3">
                <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <Navigation className="w-3.5 h-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                    Pickup
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {pickup}
                  </p>
                </div>
              </div>

              {/* Connector line */}
              <div className="ml-3.5 h-4 border-l-2 border-dashed border-border mb-3" />

              {/* Dropoff row */}
              <div className="flex items-start gap-3 mb-5">
                <div className="w-7 h-7 bg-destructive/10 rounded-full flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-destructive" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wide">
                    Dropoff
                  </p>
                  <p className="text-sm font-semibold text-foreground truncate">
                    {dropoff}
                  </p>
                </div>
              </div>

              {/* Accept button */}
              <button
                type="button"
                data-ocid="ride_request.accept_button"
                onClick={handleAccept}
                className="btn-primary mb-3"
              >
                ✓ Accept Request
              </button>

              {/* Decline link */}
              <div className="text-center">
                <button
                  type="button"
                  data-ocid="ride_request.decline_button"
                  onClick={handleDecline}
                  className="text-sm text-muted-foreground hover:text-foreground transition-smooth py-1 px-4"
                >
                  Decline
                </button>
              </div>
            </div>
          </BottomSheet>
        </div>
      </div>
    </div>
  );
}
