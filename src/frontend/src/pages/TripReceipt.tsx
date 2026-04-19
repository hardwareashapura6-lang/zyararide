import { useNavigate } from "@tanstack/react-router";
import { CheckCircle, MapPin, Star, X } from "lucide-react";
import { useState } from "react";
import { MapContainer } from "../components/MapContainer";
import { useAppState } from "../hooks/useAppState";
import { FARE_RATES, PaymentMethod, RideType } from "../types";

const MOCK_DRIVER = {
  name: "Rahul Kumar",
  rating: 4.8,
  vehicleNumber: "MH-02-AB-1234",
  initials: "RK",
};

const BASE_FARE = 35;
const TIME_RATE_PER_MIN = 5; // ₹5 per minute
const TOLLS = 0;

function calcBreakdown(
  rideType: RideType,
  distanceKm: number,
  durationMin: number,
) {
  const distCharge = Math.round(FARE_RATES[rideType] * distanceKm * 100) / 100;
  const timeCharge = Math.round(TIME_RATE_PER_MIN * durationMin * 100) / 100;
  const total =
    Math.round((BASE_FARE + distCharge + timeCharge + TOLLS) * 100) / 100;
  return { distCharge, timeCharge, total };
}

export default function TripReceipt() {
  const navigate = useNavigate();
  const { state, resetState } = useAppState();
  const [selectedRating, setSelectedRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const rideType = state.selectedRide ?? RideType.Bike;
  const distanceKm = state.distanceKm ?? 5;
  const durationMin = state.durationMinutes ?? 20;
  const { distCharge, timeCharge, total } = calcBreakdown(
    rideType,
    distanceKm,
    durationMin,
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

  return (
    <div
      className="flex flex-col min-h-screen bg-background max-w-sm mx-auto"
      data-ocid="trip_receipt.page"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-4 bg-card border-b border-border sticky top-0 z-10">
        <h1 className="text-lg font-bold font-display text-foreground">
          Trip Receipt
        </h1>
        <button
          type="button"
          data-ocid="trip_receipt.close_button"
          onClick={handleClose}
          aria-label="Close receipt"
          className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted/50 transition-smooth"
        >
          <X className="w-4 h-4 text-muted-foreground" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-6">
        {/* Map snapshot */}
        <div className="relative mt-4 rounded-xl overflow-hidden border border-border">
          <MapContainer
            pickup={state.pickup}
            dropoff={state.dropoff}
            className="h-[150px]"
          />
          {/* Duration badge overlay */}
          <div className="absolute top-2 right-2 z-[600] bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            {durationMin} min
          </div>
        </div>

        {/* Completion badge */}
        <div className="flex flex-col items-center gap-2 mt-5 mb-5">
          <div className="w-14 h-14 bg-emerald-50 border-2 border-emerald-200 rounded-full flex items-center justify-center">
            <CheckCircle className="w-7 h-7 text-emerald-500" />
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
              Total Fare
            </p>
            <p
              className="text-4xl font-black font-display text-foreground leading-none mt-1"
              data-ocid="trip_receipt.total_fare"
            >
              ₹{total.toFixed(2)}
            </p>
          </div>
          {/* Payment status pill */}
          {isPaidOnline ? (
            <div
              className="status-badge bg-emerald-50 text-emerald-700 border border-emerald-200"
              data-ocid="trip_receipt.payment_badge"
            >
              <CheckCircle className="w-3 h-3 mr-1" />
              Paid via Stripe ✓
            </div>
          ) : (
            <div
              className="status-badge bg-muted text-muted-foreground border border-border"
              data-ocid="trip_receipt.payment_badge"
            >
              Paid via Cash
            </div>
          )}
        </div>

        {/* Fare breakdown table */}
        <div
          className="card-elevated mb-4"
          data-ocid="trip_receipt.fare_breakdown"
        >
          <div className="px-4 pt-4 pb-2">
            <p className="text-xs text-muted-foreground uppercase tracking-wider font-display font-semibold mb-3">
              Fare Breakdown
            </p>
          </div>

          <div className="px-4 flex flex-col gap-2.5 pb-4">
            {/* Base fare */}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Base Fare</span>
              <span className="font-semibold text-foreground">
                ₹{BASE_FARE.toFixed(2)}
              </span>
            </div>

            {/* Distance */}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Distance ({distanceKm.toFixed(1)} km × ₹{FARE_RATES[rideType]}
                /km)
              </span>
              <span className="font-semibold text-foreground">
                ₹{distCharge.toFixed(2)}
              </span>
            </div>

            {/* Time charge */}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                Time ({durationMin} min × ₹{TIME_RATE_PER_MIN}/min)
              </span>
              <span className="font-semibold text-foreground">
                ₹{timeCharge.toFixed(2)}
              </span>
            </div>

            {/* Tolls */}
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tolls &amp; Fees</span>
              <span className="font-semibold text-foreground">
                ₹{TOLLS.toFixed(2)}
              </span>
            </div>

            {/* Divider */}
            <div className="h-px bg-border my-1" />

            {/* Total */}
            <div className="flex justify-between">
              <span className="font-bold text-foreground">Total</span>
              <span className="text-xl font-black font-display text-primary">
                ₹{total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Route summary */}
        <div className="card-elevated p-4 mb-4">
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

        {/* Rate your trip */}
        <div
          className="card-elevated p-4 mb-6"
          data-ocid="trip_receipt.rating_section"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wider font-display font-semibold mb-3">
            Rate Your Trip
          </p>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
              <span className="text-primary-foreground font-bold text-xs font-display">
                {MOCK_DRIVER.initials}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-foreground text-sm">
                {MOCK_DRIVER.name}
              </p>
              <p className="text-xs text-muted-foreground font-mono">
                {MOCK_DRIVER.vehicleNumber}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="text-xs font-semibold text-foreground">
                {MOCK_DRIVER.rating}
              </span>
            </div>
          </div>
          <div className="flex gap-1 justify-center">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                data-ocid={`trip_receipt.star_rating.${star}`}
                className="w-10 h-10 flex items-center justify-center hover:scale-110 transition-smooth"
                aria-label={`Rate ${star} stars`}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setSelectedRating(star)}
              >
                <Star
                  className={`w-7 h-7 transition-colors duration-150 ${
                    star <= (hoverRating || selectedRating)
                      ? "text-amber-400 fill-amber-400"
                      : "text-muted-foreground/40"
                  }`}
                />
              </button>
            ))}
          </div>
          {selectedRating > 0 && (
            <p
              className="text-center text-xs text-muted-foreground mt-2"
              data-ocid="trip_receipt.rating_success_state"
            >
              {selectedRating === 5
                ? "Excellent! Thanks for the feedback ✨"
                : selectedRating >= 4
                  ? "Great ride! Thanks for rating."
                  : selectedRating >= 3
                    ? "Thanks for your feedback."
                    : "Sorry about that. We'll improve."}
            </p>
          )}
        </div>

        {/* CTA */}
        <button
          type="button"
          data-ocid="trip_receipt.book_another_button"
          onClick={handleBookAnother}
          className="btn-primary text-base rounded-xl"
        >
          Book Another Ride
        </button>
      </div>
    </div>
  );
}
