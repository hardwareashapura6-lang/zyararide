import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, MessageCircle, Navigation, Phone } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { BottomSheet } from "../components/BottomSheet";
import { MapContainer } from "../components/MapContainer";
import { useAppState } from "../hooks/useAppState";
import { FARE_RATES, RIDE_LABELS, RideType } from "../types";
import type { LocationPoint } from "../types";

type RidePhase = "toPickup" | "inProgress";

const MOCK_RIDER = { name: "Sarah Jenkins", rating: 4.8 };

const TURN_INSTRUCTIONS = [
  "Turn right onto MG Road",
  "Continue straight for 1.2 km",
  "Take the ramp towards T2 Terminal",
  "Turn left onto Airport Road",
  "Arrive at destination on the right",
];

function useSpeedTracker() {
  const [speedKmh, setSpeedKmh] = useState(0);
  const prevRef = useRef<{ lat: number; lng: number; time: number } | null>(
    null,
  );

  useEffect(() => {
    if (!("geolocation" in navigator)) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const now = Date.now();

        if (prevRef.current) {
          const dLat = lat - prevRef.current.lat;
          const dLng = lng - prevRef.current.lng;
          const distM = Math.sqrt(dLat * dLat + dLng * dLng) * 111_320;
          const dtH = (now - prevRef.current.time) / 3_600_000;
          const speed = dtH > 0 ? Math.round(distM / 1000 / dtH) : 0;
          setSpeedKmh(Math.min(speed, 120));
        }
        prevRef.current = { lat, lng, time: now };
      },
      () => {
        setSpeedKmh(32); // Fallback simulated speed
      },
      { enableHighAccuracy: true, maximumAge: 2000 },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return speedKmh;
}

function useElapsedTimer() {
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, []);
  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");
  return `${mm}:${ss}`;
}

export default function ActiveNavigation() {
  const navigate = useNavigate();
  const { state, setActiveRideId } = useAppState();
  const [phase, setPhase] = useState<RidePhase>("toPickup");
  const [turnIdx, setTurnIdx] = useState(0);
  const speedKmh = useSpeedTracker();
  const elapsed = useElapsedTimer();

  const rideType = state.selectedRide ?? RideType.ACCab;
  const rideLabel = RIDE_LABELS[rideType];
  const distanceKm = state.distanceKm ?? 2.4;
  const farePerKm = FARE_RATES[rideType];
  const estimatedFare = Math.round(farePerKm * distanceKm);

  const arrivalTime = new Date(
    Date.now() + (phase === "toPickup" ? 6 : 25) * 60_000,
  );
  const arrivalStr = arrivalTime.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  const distanceRemaining =
    phase === "toPickup" ? "1.8 km" : `${distanceKm} km`;

  // Cycle turn instruction every 15 seconds
  useEffect(() => {
    const id = setInterval(() => {
      setTurnIdx((i) => (i + 1) % TURN_INSTRUCTIONS.length);
    }, 15_000);
    return () => clearInterval(id);
  }, []);

  const handleLocationResolved = useCallback((_point: LocationPoint) => {
    // Driver location used by MapContainer internally for centering
  }, []);

  const handleArrivedAtPickup = () => {
    setPhase("inProgress");
  };

  const handleCompleteRide = () => {
    setActiveRideId(null);
    navigate({ to: "/driver-dashboard" });
  };

  return (
    <div className="min-h-screen bg-[oklch(0.94_0.01_264)] flex items-start justify-center">
      <div className="relative w-full max-w-sm min-h-screen bg-background flex flex-col overflow-hidden shadow-lg">
        {/* Turn-by-turn instruction banner — absolute over map */}
        <div
          className="absolute top-0 inset-x-0 z-[600] bg-primary text-primary-foreground px-4 py-3 flex items-center gap-3 shadow-md"
          data-ocid="active_navigation.turn_banner"
        >
          <div className="w-8 h-8 bg-primary-foreground/20 rounded-lg flex items-center justify-center shrink-0">
            <Navigation className="w-4 h-4 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] opacity-80 font-medium">Next turn</p>
            <p className="text-sm font-bold truncate">
              {TURN_INSTRUCTIONS[turnIdx]}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 opacity-70 shrink-0" />
        </div>

        {/* Full-screen map */}
        <div className="flex-1 relative pt-[60px]">
          <MapContainer
            pickup={state.pickup}
            dropoff={phase === "inProgress" ? state.dropoff : undefined}
            onLocationResolved={handleLocationResolved}
            className="absolute inset-0 h-full"
          />
          {/* Speed indicator — floating over map */}
          <div
            className="absolute bottom-4 left-4 z-[500] w-16 h-16 bg-card border-2 border-primary rounded-full shadow-lg flex flex-col items-center justify-center"
            data-ocid="active_navigation.speed_indicator"
          >
            <span className="text-xl font-black font-display text-primary leading-none">
              {speedKmh}
            </span>
            <span className="text-[9px] text-muted-foreground font-semibold uppercase tracking-wide">
              km/h
            </span>
          </div>
        </div>

        {/* Bottom sheet overlay */}
        <div className="relative z-10 shrink-0">
          <BottomSheet hasHandle={true} className="pb-safe">
            <div className="px-5 pb-6">
              {/* Header row with status + actions */}
              <div className="flex items-start justify-between mb-1">
                <div>
                  <h2 className="heading-h2 text-foreground">
                    {phase === "toPickup"
                      ? "Heading to Pickup"
                      : "Passenger On Board"}
                  </h2>
                  <p className="text-subtitle mt-0.5">
                    {MOCK_RIDER.name} · ⭐ {MOCK_RIDER.rating}
                  </p>
                </div>

                {/* Chat + Call icons */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-ocid="active_navigation.chat_button"
                    aria-label="Chat with rider"
                    className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth"
                  >
                    <MessageCircle className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    data-ocid="active_navigation.call_button"
                    aria-label="Call rider"
                    className="w-9 h-9 border border-border rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-smooth"
                  >
                    <Phone className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Phase indicator pill */}
              <div className="flex gap-2 mb-4 mt-2">
                <div
                  className={`flex-1 h-1.5 rounded-full transition-smooth ${phase === "toPickup" ? "bg-primary" : "bg-primary/30"}`}
                />
                <div
                  className={`flex-1 h-1.5 rounded-full transition-smooth ${phase === "inProgress" ? "bg-primary" : "bg-muted"}`}
                />
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-2 mb-4">
                <div className="card-elevated p-3 text-center">
                  <p className="text-[11px] text-muted-foreground mb-1 leading-tight">
                    Arrival
                  </p>
                  <p className="text-sm font-black font-display text-foreground">
                    {arrivalStr}
                  </p>
                </div>
                <div className="card-elevated p-3 text-center">
                  <p className="text-[11px] text-muted-foreground mb-1 leading-tight">
                    Distance
                  </p>
                  <p className="text-sm font-black font-display text-foreground">
                    {distanceRemaining}
                  </p>
                </div>
                <div className="card-elevated p-3 text-center">
                  <p className="text-[11px] text-muted-foreground mb-1 leading-tight">
                    Est. Fare
                  </p>
                  <p className="text-sm font-black font-display text-primary">
                    ₹{estimatedFare}
                  </p>
                </div>
              </div>

              {/* Elapsed time */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-muted-foreground font-mono font-semibold">
                  {elapsed} elapsed · {rideLabel}
                </span>
              </div>

              {/* Action button */}
              {phase === "toPickup" ? (
                <button
                  type="button"
                  data-ocid="active_navigation.arrived_at_pickup_button"
                  onClick={handleArrivedAtPickup}
                  className="btn-primary"
                >
                  📍 Arrived at Pickup
                </button>
              ) : (
                <button
                  type="button"
                  data-ocid="active_navigation.complete_ride_button"
                  onClick={handleCompleteRide}
                  className="btn-primary"
                >
                  ✓ Complete Ride
                </button>
              )}
            </div>
          </BottomSheet>
        </div>
      </div>
    </div>
  );
}
