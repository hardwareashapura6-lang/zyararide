import { FARE_RATES, RIDE_LABELS, RIDE_SUBTITLES, RideType } from "../types";

interface RideTypeCardProps {
  rideType: RideType;
  isSelected: boolean;
  distanceKm?: number;
  onSelect: (ride: RideType) => void;
  showBestValue?: boolean;
}

const RIDE_ICONS: Record<RideType, string> = {
  [RideType.Bike]: "🏍️",
  [RideType.Auto]: "🛺",
  [RideType.ACCab]: "🚗",
  [RideType.Premium]: "🚙",
};

/**
 * Ride option card — matches the screenshot grid layout exactly.
 * Shows icon, name, subtitle, and calculated price.
 * Selected state: blue border + light blue background.
 */
export function RideTypeCard({
  rideType,
  isSelected,
  distanceKm = 3,
  onSelect,
  showBestValue = false,
}: RideTypeCardProps) {
  const fare = Math.round(FARE_RATES[rideType] * distanceKm);

  return (
    <button
      type="button"
      onClick={() => onSelect(rideType)}
      data-ocid={`ride_type.${rideType.toLowerCase()}.card`}
      className={`ride-option-card text-left w-full relative ${
        isSelected ? "ride-option-card-selected" : ""
      }`}
    >
      {showBestValue && (
        <span className="absolute top-2 right-2 text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
          Best Value
        </span>
      )}

      <div className="flex items-center gap-3">
        <span
          className="text-3xl shrink-0"
          role="img"
          aria-label={RIDE_LABELS[rideType]}
        >
          {RIDE_ICONS[rideType]}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-foreground text-sm font-display">
            {RIDE_LABELS[rideType]}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {RIDE_SUBTITLES[rideType]}
          </p>
          <p className="font-bold text-foreground mt-1 text-sm">₹{fare}</p>
        </div>
      </div>
    </button>
  );
}
