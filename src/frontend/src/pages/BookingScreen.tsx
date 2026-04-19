import { useNavigate } from "@tanstack/react-router";
import { Crosshair, MapPin, Navigation, User } from "lucide-react";
import { useCallback, useRef, useState } from "react";
import { BottomSheet } from "../components/BottomSheet";
import { Layout } from "../components/Layout";
import { MapContainer } from "../components/MapContainer";
import { RideTypeCard } from "../components/RideTypeCard";
import { useAppState } from "../hooks/useAppState";
import { FARE_RATES, type LocationPoint, RIDE_ORDER, RideType } from "../types";
import { PaymentMethod } from "../types";

// Default fallback locations (New Delhi landmarks)
const DEFAULT_PICKUP: LocationPoint = {
  lat: 28.6304,
  lng: 77.2177,
  address: "Connaught Place, New Delhi",
};

const DEFAULT_DROPOFF: LocationPoint = {
  lat: 28.6129,
  lng: 77.2295,
  address: "India Gate, New Delhi",
};

function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return Math.max(0.5, R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

function getRideLabel(ride: RideType): string {
  if (ride === RideType.Bike) return "Bike";
  if (ride === RideType.Auto) return "Auto";
  if (ride === RideType.ACCab) return "AC Cab";
  return "Premium";
}

export default function BookingScreen() {
  const navigate = useNavigate();
  const {
    state,
    setPickup,
    setDropoff,
    setSelectedRide,
    setFareEstimate,
    setPaymentMethod,
  } = useAppState();

  const [localPickup, setLocalPickup] = useState<LocationPoint>(
    state.pickup ?? DEFAULT_PICKUP,
  );
  const [localDropoff, setLocalDropoff] = useState<LocationPoint>(
    state.dropoff ?? DEFAULT_DROPOFF,
  );
  const [selectedRide, setLocalSelectedRide] = useState<RideType>(
    state.selectedRide ?? RideType.Bike,
  );
  const [payment, setPayment] = useState<PaymentMethod>(PaymentMethod.Cash);
  const [editingPickup, setEditingPickup] = useState(false);
  const [editingDropoff, setEditingDropoff] = useState(false);
  const [pickupInput, setPickupInput] = useState(localPickup.address);
  const [dropoffInput, setDropoffInput] = useState(localDropoff.address);
  const [locating, setLocating] = useState(false);
  const pickupInputRef = useRef<HTMLInputElement>(null);
  const dropoffInputRef = useRef<HTMLInputElement>(null);

  const distanceKm = haversineKm(
    localPickup.lat,
    localPickup.lng,
    localDropoff.lat,
    localDropoff.lng,
  );
  const fare = Math.round(FARE_RATES[selectedRide] * distanceKm);
  const durationMin = Math.round((distanceKm / 25) * 60);
  const arrivalMin = Math.max(2, Math.round(durationMin / 5));

  const handleLocationResolved = useCallback(
    (point: LocationPoint) => {
      setLocalPickup(point);
      setPickupInput(point.address);
      setPickup(point);
    },
    [setPickup],
  );

  const handleGetCurrentLocation = () => {
    if (!("geolocation" in navigator)) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        const point: LocationPoint = {
          lat,
          lng,
          address: "My Current Location",
        };
        setLocalPickup(point);
        setPickupInput(point.address);
        setPickup(point);
        setLocating(false);
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  };

  const commitPickup = () => {
    if (pickupInput.trim()) {
      const updated: LocationPoint = {
        ...localPickup,
        address: pickupInput.trim(),
      };
      setLocalPickup(updated);
      setPickup(updated);
    }
    setEditingPickup(false);
  };

  const commitDropoff = () => {
    if (dropoffInput.trim()) {
      const updated: LocationPoint = {
        ...localDropoff,
        address: dropoffInput.trim(),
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

  const header = (
    <>
      <button
        type="button"
        data-ocid="booking.back_button"
        onClick={() => navigate({ to: "/" })}
        className="w-8 h-8 flex items-center justify-center text-foreground hover:text-primary transition-smooth"
        aria-label="Menu"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <line x1="3" y1="5" x2="17" y2="5" />
          <line x1="3" y1="10" x2="17" y2="10" />
          <line x1="3" y1="15" x2="17" y2="15" />
        </svg>
      </button>
      <span className="font-display font-bold text-lg text-foreground">
        Zyara
      </span>
      <button
        type="button"
        data-ocid="booking.profile_button"
        className="w-9 h-9 rounded-full bg-muted border border-border flex items-center justify-center overflow-hidden"
        aria-label="Profile"
      >
        <User className="w-5 h-5 text-muted-foreground" />
      </button>
    </>
  );

  return (
    <Layout header={header} noPadding hideFooter>
      {/* ── Location Input Card ─────────────────────────────────── */}
      <div className="px-4 pt-3 pb-2 shrink-0">
        <div className="card-elevated p-0 overflow-hidden">
          {/* Pickup row */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <Navigation className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1 min-w-0">
              {editingPickup ? (
                <input
                  ref={pickupInputRef}
                  value={pickupInput}
                  onChange={(e) => setPickupInput(e.target.value)}
                  onBlur={commitPickup}
                  onKeyDown={(e) => e.key === "Enter" && commitPickup()}
                  data-ocid="booking.pickup_input"
                  className="w-full bg-transparent outline-none font-bold text-foreground text-sm placeholder:text-muted-foreground"
                  placeholder="Enter pickup location"
                />
              ) : (
                <>
                  <p className="font-bold text-foreground text-sm truncate">
                    {localPickup.address}
                  </p>
                  <p className="text-xs text-muted-foreground">Where to?</p>
                </>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                data-ocid="booking.locate_button"
                onClick={handleGetCurrentLocation}
                disabled={locating}
                className="text-primary hover:text-primary/80 transition-smooth p-1"
                aria-label="Use my location"
              >
                <Crosshair
                  className={`w-4 h-4 ${locating ? "animate-spin" : ""}`}
                />
              </button>
              <button
                type="button"
                data-ocid="booking.pickup_edit_button"
                onClick={() => {
                  setEditingPickup(true);
                  setTimeout(() => pickupInputRef.current?.focus(), 0);
                }}
                className="text-xs text-muted-foreground hover:text-primary transition-smooth flex items-center gap-0.5 ml-1"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
                Edit
              </button>
            </div>
          </div>

          {/* Dotted connector */}
          <div className="flex items-center pl-[26px] py-0.5 gap-0.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-0.5 h-1 bg-border rounded-full" />
            ))}
          </div>

          {/* Dropoff row */}
          <div className="flex items-center gap-3 px-4 py-3">
            <MapPin className="w-5 h-5 text-primary shrink-0" />
            <div className="flex-1 min-w-0">
              {editingDropoff ? (
                <input
                  ref={dropoffInputRef}
                  value={dropoffInput}
                  onChange={(e) => setDropoffInput(e.target.value)}
                  onBlur={commitDropoff}
                  onKeyDown={(e) => e.key === "Enter" && commitDropoff()}
                  data-ocid="booking.dropoff_input"
                  className="w-full bg-transparent outline-none font-bold text-foreground text-sm placeholder:text-muted-foreground"
                  placeholder="Enter destination"
                />
              ) : (
                <>
                  <p className="font-bold text-foreground text-sm truncate">
                    {localDropoff.address}
                  </p>
                  <p className="text-xs text-muted-foreground">Where to?</p>
                </>
              )}
            </div>
            <button
              type="button"
              data-ocid="booking.dropoff_edit_button"
              onClick={() => {
                setEditingDropoff(true);
                setTimeout(() => dropoffInputRef.current?.focus(), 0);
              }}
              className="text-xs text-muted-foreground hover:text-primary transition-smooth shrink-0 flex items-center gap-0.5"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
              </svg>
              Edit
            </button>
          </div>
        </div>
      </div>

      {/* ── Map ─────────────────────────────────────────────────── */}
      <div className="relative shrink-0">
        <MapContainer
          pickup={localPickup}
          dropoff={localDropoff}
          onLocationResolved={handleLocationResolved}
          className="h-[210px]"
        />
        {/* Distance + duration badge */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-[500] bg-primary text-primary-foreground text-xs font-bold px-3 py-1.5 rounded-xl shadow-md flex flex-col items-center leading-tight">
          <span>{distanceKm.toFixed(1)} km</span>
          <span className="font-normal opacity-90">{durationMin} min</span>
        </div>
      </div>

      {/* ── Ride selector bottom sheet ───────────────────────────── */}
      <BottomSheet className="flex-1">
        <div className="px-4 pb-safe pb-4">
          {/* Section header */}
          <p className="text-center text-sm text-muted-foreground mb-3 font-medium">
            Available Rides Near You
          </p>

          {/* 2×2 ride grid */}
          <div
            className="grid grid-cols-2 gap-3 mb-4"
            data-ocid="booking.ride_grid"
          >
            {RIDE_ORDER.map((rideType) => (
              <RideTypeCard
                key={rideType}
                rideType={rideType}
                isSelected={selectedRide === rideType}
                distanceKm={distanceKm}
                onSelect={setLocalSelectedRide}
                showBestValue={rideType === RideType.Bike}
              />
            ))}
          </div>

          {/* Payment method toggle */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs text-muted-foreground font-medium shrink-0">
              Pay via:
            </span>
            <div
              className="flex flex-1 rounded-xl border border-border overflow-hidden"
              data-ocid="booking.payment_toggle"
            >
              <button
                type="button"
                data-ocid="booking.payment_cash_button"
                onClick={() => setPayment(PaymentMethod.Cash)}
                className={`flex-1 py-2 text-sm font-semibold transition-smooth ${
                  payment === PaymentMethod.Cash
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted/30"
                }`}
              >
                💵 Cash
              </button>
              <button
                type="button"
                data-ocid="booking.payment_online_button"
                onClick={() => setPayment(PaymentMethod.Stripe)}
                className={`flex-1 py-2 text-sm font-semibold transition-smooth border-l border-border ${
                  payment === PaymentMethod.Stripe
                    ? "bg-primary text-primary-foreground"
                    : "bg-card text-muted-foreground hover:bg-muted/30"
                }`}
              >
                💳 Online
              </button>
            </div>
          </div>

          {/* Fare estimate */}
          <div
            className="flex items-center justify-between bg-muted/40 rounded-xl px-4 py-2.5 mb-3 border border-border"
            data-ocid="booking.fare_estimate"
          >
            <div>
              <p className="text-xs text-muted-foreground">Fare estimate</p>
              <p className="font-bold text-foreground text-base">₹{fare}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">
                {distanceKm.toFixed(1)} km · {durationMin} min
              </p>
              <p className="text-xs text-muted-foreground">
                Arriving in {arrivalMin} mins
              </p>
            </div>
          </div>

          {/* Confirm button */}
          <button
            type="button"
            data-ocid="booking.confirm_button"
            onClick={handleConfirm}
            className="btn-primary"
          >
            Confirm {getRideLabel(selectedRide)} · ₹{fare}
          </button>
        </div>
      </BottomSheet>
    </Layout>
  );
}
