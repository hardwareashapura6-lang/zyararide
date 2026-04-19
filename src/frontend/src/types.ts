import { PaymentMethod, RideType, UserRole } from "./backend";

// Re-export backend enums for convenience
export { RideType, UserRole, PaymentMethod };
export type {
  RidePublic,
  DriverProfilePublic,
  UserProfilePublic,
  FareEstimateResponse,
  CreateRideRequest,
  EarningsSummary,
} from "./backend";

// Fare rates per km in ₹ — keyed by RideType enum
export const FARE_RATES: Record<RideType, number> = {
  [RideType.Bike]: 14,
  [RideType.Auto]: 32,
  [RideType.ACCab]: 48,
  [RideType.Premium]: 55,
};

export const RIDE_LABELS: Record<RideType, string> = {
  [RideType.Bike]: "Zyara Bike",
  [RideType.Auto]: "Auto",
  [RideType.ACCab]: "AC Cab",
  [RideType.Premium]: "Premium",
};

export const RIDE_SUBTITLES: Record<RideType, string> = {
  [RideType.Bike]: "Fastest for solo travel",
  [RideType.Auto]: "Economical three-wheeler",
  [RideType.ACCab]: "Comfortable sedan",
  [RideType.Premium]: "Luxury sedan",
};

export const RIDE_ORDER: RideType[] = [
  RideType.Bike,
  RideType.Auto,
  RideType.ACCab,
  RideType.Premium,
];

export interface LocationPoint {
  lat: number;
  lng: number;
  address: string;
}

export interface AppState {
  pickup: LocationPoint | null;
  dropoff: LocationPoint | null;
  selectedRide: RideType | null;
  fareEstimate: number | null;
  distanceKm: number | null;
  durationMinutes: number | null;
  activeRideId: bigint | null;
  userRole: UserRole | null;
  driverName: string | null;
  driverPhone: string | null;
  driverVehicle: string | null;
  driverRating: number | null;
  paymentMethod: PaymentMethod | null;
}

export function calculateFare(rideType: RideType, distanceKm: number): number {
  return FARE_RATES[rideType] * distanceKm;
}

// Static drivers for matching simulation
export interface DriverInfo {
  name: string;
  vehicleNumber: string;
  rating: number;
  phone: string;
  vehicleModel: string;
}

export const SAMPLE_DRIVERS: DriverInfo[] = [
  {
    name: "Rajesh Kumar",
    vehicleNumber: "MH-12-AB-3456",
    rating: 4.8,
    phone: "+91 98765 43210",
    vehicleModel: "Maruti Swift",
  },
  {
    name: "Suresh Patel",
    vehicleNumber: "DL-09-CD-7890",
    rating: 4.6,
    phone: "+91 87654 32109",
    vehicleModel: "Honda City",
  },
  {
    name: "Amit Singh",
    vehicleNumber: "KA-03-EF-1234",
    rating: 4.9,
    phone: "+91 76543 21098",
    vehicleModel: "Hyundai Verna",
  },
];
