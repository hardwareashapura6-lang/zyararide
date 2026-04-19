import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Float "mo:core/Float";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Common "../types/common";
import RideTypes "../types/rides";
import UserTypes "../types/users";

module {
  public type Ride = RideTypes.Ride;

  // Rate per km in Indian Rupees
  let _BIKE_RATE : Float = 14.0;
  let _AUTO_RATE : Float = 32.0;
  let _ACCAB_RATE : Float = 48.0;
  let _PREMIUM_RATE : Float = 55.0;

  // Average speed in km/h for duration estimate
  let _AVG_SPEED_KMH : Float = 25.0;

  /// Haversine formula: returns distance in km between two lat/lng points
  func haversineKm(lat1 : Float, lng1 : Float, lat2 : Float, lng2 : Float) : Float {
    let r : Float = 6371.0; // Earth radius in km
    let toRad = func(deg : Float) : Float { deg * 3.14159265358979 / 180.0 };
    let dLat = toRad(lat2 - lat1);
    let dLng = toRad(lng2 - lng1);
    let sinDLat = Float.sin(dLat / 2.0);
    let sinDLng = Float.sin(dLng / 2.0);
    let a = sinDLat * sinDLat + Float.cos(toRad(lat1)) * Float.cos(toRad(lat2)) * sinDLng * sinDLng;
    let c = 2.0 * Float.arctan2(Float.sqrt(a), Float.sqrt(1.0 - a));
    r * c;
  };

  func rateForType(rideType : Common.RideType) : Float {
    switch (rideType) {
      case (#Bike) _BIKE_RATE;
      case (#Auto) _AUTO_RATE;
      case (#ACCab) _ACCAB_RATE;
      case (#Premium) _PREMIUM_RATE;
    };
  };

  public func toPublic(ride : Ride) : RideTypes.RidePublic {
    {
      id = ride.id;
      riderId = ride.riderId;
      driverId = ride.driverId;
      pickupLat = ride.pickupLat;
      pickupLng = ride.pickupLng;
      pickupAddress = ride.pickupAddress;
      dropoffLat = ride.dropoffLat;
      dropoffLng = ride.dropoffLng;
      dropoffAddress = ride.dropoffAddress;
      rideType = ride.rideType;
      fareEstimate = ride.fareEstimate;
      actualFare = ride.actualFare;
      status = ride.status;
      paymentMethod = ride.paymentMethod;
      stripePaymentIntentId = ride.stripePaymentIntentId;
      paymentStatus = ride.paymentStatus;
      createdAt = ride.createdAt;
      acceptedAt = ride.acceptedAt;
      completedAt = ride.completedAt;
    };
  };

  public func createRide(
    rides : Map.Map<Common.RideId, Ride>,
    nextRideId : Nat,
    caller : Common.UserId,
    req : RideTypes.CreateRideRequest,
  ) : (RideTypes.RidePublic, Nat) {
    let rideId = nextRideId;
    let ride : Ride = {
      id = rideId;
      riderId = caller;
      var driverId = null;
      pickupLat = req.pickupLat;
      pickupLng = req.pickupLng;
      pickupAddress = req.pickupAddress;
      dropoffLat = req.dropoffLat;
      dropoffLng = req.dropoffLng;
      dropoffAddress = req.dropoffAddress;
      rideType = req.rideType;
      fareEstimate = req.fareEstimate;
      var actualFare = null;
      var status = #Requested;
      paymentMethod = req.paymentMethod;
      var stripePaymentIntentId = null;
      var paymentStatus = #Pending;
      createdAt = Time.now();
      var acceptedAt = null;
      var completedAt = null;
    };
    rides.add(rideId, ride);
    (toPublic(ride), rideId + 1);
  };

  public func acceptRide(
    rides : Map.Map<Common.RideId, Ride>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    rideId : Common.RideId,
  ) : RideTypes.RidePublic {
    let ride = switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?r) r;
    };
    if (ride.status != #Requested) {
      Runtime.trap("Ride is no longer available");
    };
    ride.driverId := ?caller;
    ride.status := #Accepted;
    ride.acceptedAt := ?Time.now();
    toPublic(ride);
  };

  public func startRide(
    rides : Map.Map<Common.RideId, Ride>,
    caller : Common.UserId,
    rideId : Common.RideId,
  ) : RideTypes.RidePublic {
    let ride = switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?r) r;
    };
    switch (ride.driverId) {
      case null Runtime.trap("No driver assigned");
      case (?dId) {
        if (not Principal.equal(dId, caller)) {
          Runtime.trap("Not the assigned driver");
        };
      };
    };
    if (ride.status != #Accepted) {
      Runtime.trap("Ride must be in Accepted state to start");
    };
    ride.status := #InProgress;
    toPublic(ride);
  };

  public func completeRide(
    rides : Map.Map<Common.RideId, Ride>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    rideId : Common.RideId,
    actualFare : Float,
  ) : RideTypes.RidePublic {
    let ride = switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?r) r;
    };
    switch (ride.driverId) {
      case null Runtime.trap("No driver assigned");
      case (?dId) {
        if (not Principal.equal(dId, caller)) {
          Runtime.trap("Not the assigned driver");
        };
      };
    };
    if (ride.status != #InProgress) {
      Runtime.trap("Ride must be InProgress to complete");
    };
    ride.status := #Completed;
    ride.actualFare := ?actualFare;
    ride.completedAt := ?Time.now();
    // Update driver earnings and trip count
    switch (driverExtensions.get(caller)) {
      case null {};
      case (?ext) {
        ext.totalEarnings += actualFare;
        ext.totalTrips += 1;
      };
    };
    toPublic(ride);
  };

  public func cancelRide(
    rides : Map.Map<Common.RideId, Ride>,
    caller : Common.UserId,
    rideId : Common.RideId,
  ) : RideTypes.RidePublic {
    let ride = switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?r) r;
    };
    let isRider = Principal.equal(ride.riderId, caller);
    let isDriver = switch (ride.driverId) {
      case null false;
      case (?dId) Principal.equal(dId, caller);
    };
    if (not isRider and not isDriver) {
      Runtime.trap("Not authorized to cancel this ride");
    };
    if (ride.status == #Completed or ride.status == #Cancelled) {
      Runtime.trap("Ride already finished");
    };
    ride.status := #Cancelled;
    toPublic(ride);
  };

  public func getRide(
    rides : Map.Map<Common.RideId, Ride>,
    rideId : Common.RideId,
  ) : ?RideTypes.RidePublic {
    switch (rides.get(rideId)) {
      case null null;
      case (?r) ?toPublic(r);
    };
  };

  public func getRiderHistory(
    rides : Map.Map<Common.RideId, Ride>,
    riderId : Common.UserId,
  ) : [RideTypes.RidePublic] {
    let result = List.empty<RideTypes.RidePublic>();
    for ((_id, ride) in rides.entries()) {
      if (Principal.equal(ride.riderId, riderId)) {
        result.add(toPublic(ride));
      };
    };
    result.toArray();
  };

  public func getDriverRidesByStatus(
    rides : Map.Map<Common.RideId, Ride>,
    driverId : Common.UserId,
    status : Common.RideStatus,
  ) : [RideTypes.RidePublic] {
    let result = List.empty<RideTypes.RidePublic>();
    for ((_id, ride) in rides.entries()) {
      switch (ride.driverId) {
        case null {};
        case (?dId) {
          if (Principal.equal(dId, driverId) and ride.status == status) {
            result.add(toPublic(ride));
          };
        };
      };
    };
    result.toArray();
  };

  public func getPendingRidesForDriver(
    rides : Map.Map<Common.RideId, Ride>,
  ) : [RideTypes.RidePublic] {
    let result = List.empty<RideTypes.RidePublic>();
    for ((_id, ride) in rides.entries()) {
      if (ride.status == #Requested) {
        result.add(toPublic(ride));
      };
    };
    result.toArray();
  };

  public func updateStripePaymentIntent(
    rides : Map.Map<Common.RideId, Ride>,
    rideId : Common.RideId,
    paymentIntentId : Text,
  ) : () {
    switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?ride) {
        ride.stripePaymentIntentId := ?paymentIntentId;
      };
    };
  };

  public func confirmStripePayment(
    rides : Map.Map<Common.RideId, Ride>,
    rideId : Common.RideId,
  ) : () {
    switch (rides.get(rideId)) {
      case null Runtime.trap("Ride not found");
      case (?ride) {
        ride.paymentStatus := #Confirmed;
      };
    };
  };

  public func estimateFare(req : RideTypes.FareEstimateRequest) : RideTypes.FareEstimateResponse {
    let distKm = haversineKm(req.pickupLat, req.pickupLng, req.dropoffLat, req.dropoffLng);
    let effectiveDist = if (distKm < 1.0) 1.0 else distKm;
    let rate = rateForType(req.rideType);
    let fare = effectiveDist * rate;
    let durationHours = effectiveDist / _AVG_SPEED_KMH;
    let durationInt : Int = (durationHours * 60.0 + 0.5).toInt();
    let durationNat : Nat = if (durationInt < 1) 1 else Int.abs(durationInt);
    {
      rideType = req.rideType;
      estimatedFare = fare;
      estimatedDistanceKm = effectiveDist;
      estimatedDurationMinutes = durationNat;
    };
  };
};
