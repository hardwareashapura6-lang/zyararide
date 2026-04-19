import Map "mo:core/Map";
import Common "types/common";
import UserTypes "types/users";
import RideLib "lib/rides";
import UsersMixin "mixins/users-api";
import RidesMixin "mixins/rides-api";

actor {
  // --- Persistent state ---
  let users = Map.empty<Common.UserId, UserTypes.UserProfile>();
  let driverExtensions = Map.empty<Common.UserId, UserTypes.DriverExtension>();
  let rides = Map.empty<Common.RideId, RideLib.Ride>();
  let nextRideIdRef : [var Nat] = [var 0];

  // --- Mixin composition ---
  include UsersMixin(users, driverExtensions, rides);
  include RidesMixin(rides, driverExtensions, nextRideIdRef);
};
