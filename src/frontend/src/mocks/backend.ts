import type { backendInterface } from "../backend";
import {
  PaymentMethod,
  PaymentStatus,
  RideStatus,
  RideType,
  UserRole,
} from "../backend";
import type { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = { toText: () => "aaaaa-aa" } as unknown as Principal;

const mockTimestamp = BigInt(Date.now()) * BigInt(1_000_000);

const mockUserProfile = {
  id: mockPrincipal,
  name: "Rahul Sharma",
  phone: "+91 98765 43210",
  role: UserRole.Rider,
  createdAt: mockTimestamp,
  profilePicUrl: undefined,
};

const mockDriverExtension = {
  vehicleType: RideType.Auto,
  vehiclePlate: "DL 3C AB 1234",
  vehicleModel: "Bajaj Auto",
  vehicleColor: "Yellow",
  isOnline: true,
  rating: 4.7,
  ratingCount: BigInt(128),
  totalTrips: BigInt(312),
  totalEarnings: 48500,
  currentLat: 28.6139,
  currentLng: 77.2090,
};

const mockDriverProfile = {
  profile: { ...mockUserProfile, name: "Amit Kumar", role: UserRole.Driver },
  extension: mockDriverExtension,
};

const mockRide: import("../backend").RidePublic = {
  id: BigInt(1),
  status: RideStatus.Requested,
  driverId: undefined,
  riderId: mockPrincipal,
  rideType: RideType.Auto,
  pickupLat: 28.6139,
  pickupLng: 77.2090,
  dropoffLat: 28.6304,
  dropoffLng: 77.2177,
  pickupAddress: "Connaught Place, New Delhi",
  dropoffAddress: "India Gate, New Delhi",
  fareEstimate: 96,
  actualFare: undefined,
  paymentMethod: PaymentMethod.Cash,
  paymentStatus: PaymentStatus.Pending,
  stripePaymentIntentId: undefined,
  createdAt: mockTimestamp,
  acceptedAt: undefined,
  completedAt: undefined,
};

const mockCompletedRide: import("../backend").RidePublic = {
  ...mockRide,
  id: BigInt(2),
  status: RideStatus.Completed,
  driverId: mockPrincipal,
  actualFare: 96,
  paymentStatus: PaymentStatus.Confirmed,
  completedAt: mockTimestamp,
  acceptedAt: mockTimestamp,
};

export const mockBackend: backendInterface = {
  registerUser: async (_req) => mockUserProfile,
  registerDriver: async (_req) => ({ ...mockUserProfile, role: UserRole.Driver }),
  getMyProfile: async () => mockDriverProfile,
  getOnlineDrivers: async () => [mockDriverProfile],
  setDriverOnlineStatus: async (_isOnline) => undefined,
  updateDriverLocation: async (_req) => undefined,
  getDriverEarnings: async () => ({
    today: 1200,
    thisWeek: 8400,
    total: 48500,
    totalTrips: BigInt(312),
  }),
  getDriverHistory: async () => [mockCompletedRide],
  estimateFare: async (req) => ({
    rideType: req.rideType,
    estimatedFare:
      req.rideType === RideType.Bike
        ? 70
        : req.rideType === RideType.Auto
        ? 160
        : req.rideType === RideType.ACCab
        ? 240
        : 275,
    estimatedDistanceKm: 5,
    estimatedDurationMinutes: BigInt(18),
  }),
  requestRide: async (_req) => mockRide,
  getAvailableRides: async () => [mockRide],
  acceptRide: async (_rideId) => ({
    ...mockRide,
    status: RideStatus.Accepted,
    driverId: mockPrincipal,
    acceptedAt: mockTimestamp,
  }),
  rejectRide: async (_rideId) => undefined,
  startRide: async (_rideId) => ({
    ...mockRide,
    status: RideStatus.InProgress,
    driverId: mockPrincipal,
    acceptedAt: mockTimestamp,
  }),
  completeRide: async (_rideId, actualFare) => ({
    ...mockRide,
    status: RideStatus.Completed,
    actualFare,
    paymentStatus: PaymentStatus.Confirmed,
    completedAt: mockTimestamp,
  }),
  cancelRide: async (_rideId) => ({
    ...mockRide,
    status: RideStatus.Cancelled,
  }),
  getRide: async (_rideId) => mockRide,
  getRiderHistory: async () => [mockCompletedRide],
  getStripePaymentStatus: async (_rideId) => PaymentStatus.Confirmed,
  recordPayment: async (_rideId, _intentId) => undefined,
};
