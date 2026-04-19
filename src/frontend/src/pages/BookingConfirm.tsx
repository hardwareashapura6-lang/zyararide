import { useNavigate } from "@tanstack/react-router";
import {
  Clock,
  CreditCard,
  MapPin,
  Phone,
  Star,
  Wallet,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { BottomSheet } from "../components/BottomSheet";
import { MapContainer } from "../components/MapContainer";
import { useAppState } from "../hooks/useAppState";
import { PaymentMethod, RIDE_LABELS, RideType } from "../types";

const MOCK_DRIVER = {
  name: "Rahul Kumar",
  rating: 4.8,
  phone: "+91 98201 45678",
  vehicleModel: "Honda Activa",
  vehicleNumber: "MH-02-AB-1234",
  initials: "RK",
};

const RIDE_VEHICLE: Record<RideType, string> = {
  [RideType.Bike]: "Honda Activa",
  [RideType.Auto]: "Bajaj Auto",
  [RideType.ACCab]: "Maruti Swift Dzire",
  [RideType.Premium]: "Toyota Innova",
};

type MatchPhase = "finding" | "found";

export default function BookingConfirm() {
  const navigate = useNavigate();
  const { state, resetState } = useAppState();
  const [phase, setPhase] = useState<MatchPhase>("finding");
  const [dotCount, setDotCount] = useState(1);

  const rideLabel = state.selectedRide
    ? RIDE_LABELS[state.selectedRide]
    : "Zyara Bike";
  const fare = state.fareEstimate ?? 70;
  const distanceKm = state.distanceKm ?? 5;
  const durationMin = state.durationMinutes ?? 20;
  const etaMin = Math.max(4, Math.round(durationMin / 5));
  const vehicleModel = state.selectedRide
    ? RIDE_VEHICLE[state.selectedRide]
    : MOCK_DRIVER.vehicleModel;

  // Animate pulsing dots while finding
  useEffect(() => {
    if (phase !== "finding") return;
    const interval = setInterval(() => {
      setDotCount((d) => (d % 3) + 1);
    }, 500);
    return () => clearInterval(interval);
  }, [phase]);

  // Transition to "found" after 3 seconds
  useEffect(() => {
    const t = setTimeout(() => setPhase("found"), 3000);
    return () => clearTimeout(t);
  }, []);

  // Auto-navigate to receipt after 30 seconds
  useEffect(() => {
    const t = setTimeout(() => navigate({ to: "/trip-receipt" }), 30_000);
    return () => clearTimeout(t);
  }, [navigate]);

  const handleCancel = () => {
    resetState();
    navigate({ to: "/booking" });
  };

  return (
    <div className="flex flex-col h-screen bg-background overflow-hidden max-w-sm mx-auto">
      {/* Map — fills upper portion */}
      <div className="flex-1 relative min-h-0">
        <MapContainer
          pickup={state.pickup}
          dropoff={state.dropoff}
          className="h-full"
        />

        {/* Live ETA badge on map */}
        {phase === "found" && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[600]">
            <div className="flex items-center gap-1.5 bg-card border border-border shadow-md rounded-full px-3 py-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-primary">
                Arriving in {etaMin}-{etaMin + 4} min
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom sheet */}
      <BottomSheet className="shrink-0 max-h-[65vh] overflow-y-auto">
        <div className="px-4 pb-6 pt-1">
          {/* ── FINDING PHASE ── */}
          {phase === "finding" && (
            <div
              className="flex flex-col items-center gap-3 py-6"
              data-ocid="booking_confirm.finding_state"
            >
              {/* Pulsing spinner ring */}
              <div className="relative w-14 h-14">
                <div className="absolute inset-0 rounded-full border-4 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xl">🛵</span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-base font-bold text-foreground font-display">
                  Finding your driver{".".repeat(dotCount)}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Matching you with a nearby driver
                </p>
              </div>
              {/* Fare row */}
              <div className="flex items-center gap-2 bg-muted/60 rounded-full px-4 py-1.5">
                <span className="text-sm font-semibold text-foreground">
                  {rideLabel}
                </span>
                <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="text-sm font-bold text-primary">
                  ₹{fare} est.
                </span>
              </div>
            </div>
          )}

          {/* ── FOUND PHASE ── */}
          {phase === "found" && (
            <div
              className="flex flex-col gap-4 pt-2"
              data-ocid="booking_confirm.found_state"
            >
              {/* ETA banner */}
              <div className="flex items-center justify-between bg-primary/8 border border-primary/20 rounded-xl px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <span className="text-sm font-semibold text-primary">
                    Arriving in {etaMin}–{etaMin + 4} min
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {distanceKm.toFixed(1)} km
                </span>
              </div>

              {/* Driver card */}
              <div
                className="card-elevated p-4"
                data-ocid="booking_confirm.driver_card"
              >
                <div className="flex items-center gap-3">
                  {/* Avatar */}
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shrink-0">
                    <span className="text-primary-foreground font-bold text-sm font-display">
                      {MOCK_DRIVER.initials}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-foreground text-sm leading-tight">
                      {MOCK_DRIVER.name}
                    </p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                      <span className="text-xs font-semibold text-foreground">
                        {MOCK_DRIVER.rating}
                      </span>
                      <span className="text-xs text-muted-foreground ml-1">
                        • {vehicleModel}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {MOCK_DRIVER.vehicleNumber}
                    </p>
                  </div>

                  {/* Call button */}
                  <button
                    type="button"
                    data-ocid="booking_confirm.call_driver_button"
                    aria-label="Call driver"
                    className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center hover:bg-primary/20 transition-smooth shrink-0"
                  >
                    <Phone className="w-4 h-4 text-primary" />
                  </button>
                </div>
              </div>

              {/* Ride label + fare */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {rideLabel}
                  </span>
                  <span className="status-badge bg-muted text-muted-foreground text-xs">
                    {distanceKm.toFixed(1)} km
                  </span>
                </div>
                <span className="text-base font-black font-display text-primary">
                  ₹{fare} est.
                </span>
              </div>

              {/* Route row */}
              <div className="card-elevated p-3">
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" />
                  <p className="text-xs text-foreground truncate font-medium">
                    {state.pickup?.address ?? "Pickup location"}
                  </p>
                </div>
                <div className="ml-[5px] w-px h-3 bg-border mb-2.5" />
                <div className="flex items-center gap-3">
                  <MapPin className="w-3.5 h-3.5 text-destructive shrink-0" />
                  <p className="text-xs text-muted-foreground truncate">
                    {state.dropoff?.address ?? "Dropoff location"}
                  </p>
                </div>
              </div>

              {/* Payment badge */}
              <div className="flex items-center gap-2">
                {state.paymentMethod === PaymentMethod.Stripe ? (
                  <div
                    className="status-badge bg-primary/10 text-primary border border-primary/20"
                    data-ocid="booking_confirm.payment_badge"
                  >
                    <CreditCard className="w-3 h-3 mr-1" />
                    Paid Online
                  </div>
                ) : (
                  <div
                    className="status-badge bg-muted text-muted-foreground border border-border"
                    data-ocid="booking_confirm.payment_badge"
                  >
                    <Wallet className="w-3 h-3 mr-1" />
                    Cash
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Cancel button — always visible */}
          <button
            type="button"
            data-ocid="booking_confirm.cancel_button"
            onClick={handleCancel}
            className="mt-4 w-full py-3 rounded-xl border-2 border-destructive/40 text-destructive text-sm font-semibold hover:bg-destructive/5 active:scale-[0.98] transition-smooth"
          >
            <X className="w-4 h-4 inline mr-1.5 -mt-0.5" />
            Cancel Ride
          </button>
        </div>
      </BottomSheet>
    </div>
  );
}
