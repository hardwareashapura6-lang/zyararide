import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateDriverLocationRequest {
    lat: number;
    lng: number;
}
export interface RegisterUserRequest {
    name: string;
    role: UserRole;
    phone: string;
}
export type Timestamp = bigint;
export interface FareEstimateRequest {
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    rideType: RideType;
}
export interface RegisterDriverRequest {
    vehicleType: RideType;
    vehiclePlate: string;
    name: string;
    vehicleModel: string;
    vehicleColor: string;
    phone: string;
}
export interface EarningsSummary {
    today: number;
    total: number;
    totalTrips: bigint;
    thisWeek: number;
}
export type RideId = bigint;
export interface DriverExtensionPublic {
    vehicleType: RideType;
    totalTrips: bigint;
    vehiclePlate: string;
    ratingCount: bigint;
    isOnline: boolean;
    vehicleModel: string;
    vehicleColor: string;
    totalEarnings: number;
    rating: number;
    currentLat?: number;
    currentLng?: number;
}
export interface CreateRideRequest {
    fareEstimate: number;
    paymentMethod: PaymentMethod;
    pickupLat: number;
    pickupLng: number;
    dropoffLat: number;
    dropoffLng: number;
    pickupAddress: string;
    dropoffAddress: string;
    rideType: RideType;
}
export interface UserProfilePublic {
    id: UserId;
    profilePicUrl?: string;
    name: string;
    createdAt: Timestamp;
    role: UserRole;
    phone: string;
}
export type UserId = Principal;
export interface RidePublic {
    id: RideId;
    status: RideStatus;
    completedAt?: Timestamp;
    driverId?: UserId;
    paymentStatus: PaymentStatus;
    fareEstimate: number;
    paymentMethod: PaymentMethod;
    pickupLat: number;
    pickupLng: number;
    createdAt: Timestamp;
    riderId: UserId;
    dropoffLat: number;
    dropoffLng: number;
    actualFare?: number;
    pickupAddress: string;
    dropoffAddress: string;
    stripePaymentIntentId?: string;
    acceptedAt?: Timestamp;
    rideType: RideType;
}
export interface FareEstimateResponse {
    estimatedDurationMinutes: bigint;
    estimatedFare: number;
    rideType: RideType;
    estimatedDistanceKm: number;
}
export interface DriverProfilePublic {
    extension: DriverExtensionPublic;
    profile: UserProfilePublic;
}
export enum PaymentMethod {
    Cash = "Cash",
    Stripe = "Stripe"
}
export enum PaymentStatus {
    Failed = "Failed",
    Confirmed = "Confirmed",
    Pending = "Pending"
}
export enum RideStatus {
    Accepted = "Accepted",
    Requested = "Requested",
    Cancelled = "Cancelled",
    InProgress = "InProgress",
    Completed = "Completed"
}
export enum RideType {
    Premium = "Premium",
    Auto = "Auto",
    Bike = "Bike",
    ACCab = "ACCab"
}
export enum UserRole {
    Driver = "Driver",
    Rider = "Rider"
}
export interface backendInterface {
    acceptRide(rideId: RideId): Promise<RidePublic>;
    cancelRide(rideId: RideId): Promise<RidePublic>;
    completeRide(rideId: RideId, actualFare: number): Promise<RidePublic>;
    estimateFare(req: FareEstimateRequest): Promise<FareEstimateResponse>;
    getAvailableRides(): Promise<Array<RidePublic>>;
    getDriverEarnings(): Promise<EarningsSummary>;
    getDriverHistory(): Promise<Array<RidePublic>>;
    getMyProfile(): Promise<DriverProfilePublic | null>;
    getOnlineDrivers(): Promise<Array<DriverProfilePublic>>;
    getRide(rideId: RideId): Promise<RidePublic | null>;
    getRiderHistory(): Promise<Array<RidePublic>>;
    getStripePaymentStatus(rideId: RideId): Promise<PaymentStatus>;
    recordPayment(rideId: RideId, paymentIntentId: string): Promise<void>;
    registerDriver(req: RegisterDriverRequest): Promise<UserProfilePublic>;
    registerUser(req: RegisterUserRequest): Promise<UserProfilePublic>;
    rejectRide(rideId: RideId): Promise<void>;
    requestRide(req: CreateRideRequest): Promise<RidePublic>;
    setDriverOnlineStatus(isOnline: boolean): Promise<void>;
    startRide(rideId: RideId): Promise<RidePublic>;
    updateDriverLocation(req: UpdateDriverLocationRequest): Promise<void>;
}
