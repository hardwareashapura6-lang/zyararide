import Common "common";

module {
  public type Ride = {
    id : Common.RideId;
    riderId : Common.UserId;
    var driverId : ?Common.UserId;
    pickupLat : Float;
    pickupLng : Float;
    pickupAddress : Text;
    dropoffLat : Float;
    dropoffLng : Float;
    dropoffAddress : Text;
    rideType : Common.RideType;
    fareEstimate : Float;
    var actualFare : ?Float;
    var status : Common.RideStatus;
    paymentMethod : Common.PaymentMethod;
    var stripePaymentIntentId : ?Text;
    var paymentStatus : Common.PaymentStatus;
    createdAt : Common.Timestamp;
    var acceptedAt : ?Common.Timestamp;
    var completedAt : ?Common.Timestamp;
  };

  // Shared immutable type for API boundary
  public type RidePublic = {
    id : Common.RideId;
    riderId : Common.UserId;
    driverId : ?Common.UserId;
    pickupLat : Float;
    pickupLng : Float;
    pickupAddress : Text;
    dropoffLat : Float;
    dropoffLng : Float;
    dropoffAddress : Text;
    rideType : Common.RideType;
    fareEstimate : Float;
    actualFare : ?Float;
    status : Common.RideStatus;
    paymentMethod : Common.PaymentMethod;
    stripePaymentIntentId : ?Text;
    paymentStatus : Common.PaymentStatus;
    createdAt : Common.Timestamp;
    acceptedAt : ?Common.Timestamp;
    completedAt : ?Common.Timestamp;
  };

  public type CreateRideRequest = {
    pickupLat : Float;
    pickupLng : Float;
    pickupAddress : Text;
    dropoffLat : Float;
    dropoffLng : Float;
    dropoffAddress : Text;
    rideType : Common.RideType;
    fareEstimate : Float;
    paymentMethod : Common.PaymentMethod;
  };

  public type FareEstimateRequest = {
    pickupLat : Float;
    pickupLng : Float;
    dropoffLat : Float;
    dropoffLng : Float;
    rideType : Common.RideType;
  };

  public type FareEstimateResponse = {
    rideType : Common.RideType;
    estimatedFare : Float;
    estimatedDistanceKm : Float;
    estimatedDurationMinutes : Nat;
  };
};
