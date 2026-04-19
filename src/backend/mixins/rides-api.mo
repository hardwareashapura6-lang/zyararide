import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Common "../types/common";
import UserTypes "../types/users";
import RideTypes "../types/rides";
import RideLib "../lib/rides";

mixin (
  rides : Map.Map<Common.RideId, RideLib.Ride>,
  driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
  nextRideIdRef : [var Nat],
) {
  /// Rider requests a new ride. Returns the created ride record.
  public shared ({ caller }) func requestRide(req : RideTypes.CreateRideRequest) : async RideTypes.RidePublic {
    let (ridePublic, newId) = RideLib.createRide(rides, nextRideIdRef[0], caller, req);
    nextRideIdRef[0] := newId;
    ridePublic;
  };

  /// Driver accepts a requested ride (first-come-first-served).
  public shared ({ caller }) func acceptRide(rideId : Common.RideId) : async RideTypes.RidePublic {
    RideLib.acceptRide(rides, driverExtensions, caller, rideId);
  };

  /// Driver rejects a ride request (skips it; ride remains Requested for other drivers).
  public shared ({ caller }) func rejectRide(rideId : Common.RideId) : async () {
    // Rejection is a no-op on the ride state — the ride stays Requested so other drivers can accept
    ignore rideId;
  };

  /// Driver marks ride as in-progress (started pickup).
  public shared ({ caller }) func startRide(rideId : Common.RideId) : async RideTypes.RidePublic {
    RideLib.startRide(rides, caller, rideId);
  };

  /// Driver completes the ride and sets actual fare.
  public shared ({ caller }) func completeRide(rideId : Common.RideId, actualFare : Float) : async RideTypes.RidePublic {
    RideLib.completeRide(rides, driverExtensions, caller, rideId, actualFare);
  };

  /// Rider or driver cancels a ride.
  public shared ({ caller }) func cancelRide(rideId : Common.RideId) : async RideTypes.RidePublic {
    RideLib.cancelRide(rides, caller, rideId);
  };

  /// Get a single ride by ID.
  public query func getRide(rideId : Common.RideId) : async ?RideTypes.RidePublic {
    RideLib.getRide(rides, rideId);
  };

  /// Get ride history for the calling rider.
  public shared query ({ caller }) func getRiderHistory() : async [RideTypes.RidePublic] {
    RideLib.getRiderHistory(rides, caller);
  };

  /// Get completed ride history for the calling driver.
  public shared query ({ caller }) func getDriverHistory() : async [RideTypes.RidePublic] {
    RideLib.getDriverRidesByStatus(rides, caller, #Completed);
  };

  /// Get all Requested rides visible to any online driver.
  public query func getAvailableRides() : async [RideTypes.RidePublic] {
    RideLib.getPendingRidesForDriver(rides);
  };

  /// Estimate fare for a trip before booking.
  public query func estimateFare(req : RideTypes.FareEstimateRequest) : async RideTypes.FareEstimateResponse {
    RideLib.estimateFare(req);
  };

  /// Store Stripe payment intent ID on a ride after creating a PaymentIntent.
  public shared ({ caller }) func recordPayment(rideId : Common.RideId, paymentIntentId : Text) : async () {
    RideLib.updateStripePaymentIntent(rides, rideId, paymentIntentId);
  };

  /// Get the current Stripe payment status for a ride.
  public shared query ({ caller }) func getStripePaymentStatus(rideId : Common.RideId) : async Common.PaymentStatus {
    switch (RideLib.getRide(rides, rideId)) {
      case null Runtime.trap("Ride not found");
      case (?r) r.paymentStatus;
    };
  };
};
