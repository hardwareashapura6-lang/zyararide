import Map "mo:core/Map";
import Common "../types/common";
import UserTypes "../types/users";
import RideLib "../lib/rides";
import UserLib "../lib/users";

mixin (
  users : Map.Map<Common.UserId, UserTypes.UserProfile>,
  driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
  rides : Map.Map<Common.RideId, RideLib.Ride>,
) {
  /// Register a new rider account. Returns existing profile if already registered.
  public shared ({ caller }) func registerUser(req : UserTypes.RegisterUserRequest) : async UserTypes.UserProfilePublic {
    UserLib.registerUser(users, driverExtensions, caller, req);
  };

  /// Register a new driver account with vehicle info.
  public shared ({ caller }) func registerDriver(req : UserTypes.RegisterDriverRequest) : async UserTypes.UserProfilePublic {
    UserLib.registerDriver(users, driverExtensions, caller, req);
  };

  /// Get the caller's full profile (includes driver extension if driver).
  public shared query ({ caller }) func getMyProfile() : async ?UserTypes.DriverProfilePublic {
    UserLib.getMyProfile(users, driverExtensions, caller);
  };

  /// Update driver's current GPS location.
  public shared ({ caller }) func updateDriverLocation(req : UserTypes.UpdateDriverLocationRequest) : async () {
    UserLib.updateDriverLocation(driverExtensions, caller, req);
  };

  /// Toggle driver online/offline status.
  public shared ({ caller }) func setDriverOnlineStatus(isOnline : Bool) : async () {
    UserLib.setDriverOnlineStatus(driverExtensions, caller, isOnline);
  };

  /// Query all currently online drivers with location.
  public query func getOnlineDrivers() : async [UserTypes.DriverProfilePublic] {
    UserLib.getOnlineDrivers(users, driverExtensions);
  };

  /// Get driver earnings summary (total, today, this week).
  public shared query ({ caller }) func getDriverEarnings() : async UserTypes.EarningsSummary {
    UserLib.getDriverEarnings(rides, caller);
  };
};
