import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import List "mo:core/List";
import Common "../types/common";
import UserTypes "../types/users";
import RideTypes "../types/rides";

module {
  public func toPublicProfile(profile : UserTypes.UserProfile) : UserTypes.UserProfilePublic {
    {
      id = profile.id;
      name = profile.name;
      phone = profile.phone;
      role = profile.role;
      profilePicUrl = profile.profilePicUrl;
      createdAt = profile.createdAt;
    };
  };

  public func toDriverExtPublic(ext : UserTypes.DriverExtension) : UserTypes.DriverExtensionPublic {
    {
      vehicleType = ext.vehicleType;
      vehiclePlate = ext.vehiclePlate;
      vehicleColor = ext.vehicleColor;
      vehicleModel = ext.vehicleModel;
      isOnline = ext.isOnline;
      currentLat = ext.currentLat;
      currentLng = ext.currentLng;
      totalEarnings = ext.totalEarnings;
      totalTrips = ext.totalTrips;
      rating = ext.rating;
      ratingCount = ext.ratingCount;
    };
  };

  public func toDriverPublic(
    profile : UserTypes.UserProfile,
    ext : UserTypes.DriverExtension,
  ) : UserTypes.DriverProfilePublic {
    {
      profile = toPublicProfile(profile);
      extension = toDriverExtPublic(ext);
    };
  };

  public func registerUser(
    users : Map.Map<Common.UserId, UserTypes.UserProfile>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    req : UserTypes.RegisterUserRequest,
  ) : UserTypes.UserProfilePublic {
    switch (users.get(caller)) {
      case (?existing) return toPublicProfile(existing);
      case null {};
    };
    let profile : UserTypes.UserProfile = {
      id = caller;
      var name = req.name;
      var phone = req.phone;
      role = req.role;
      var profilePicUrl = null;
      createdAt = Time.now();
    };
    users.add(caller, profile);
    toPublicProfile(profile);
  };

  public func registerDriver(
    users : Map.Map<Common.UserId, UserTypes.UserProfile>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    req : UserTypes.RegisterDriverRequest,
  ) : UserTypes.UserProfilePublic {
    let profile : UserTypes.UserProfile = switch (users.get(caller)) {
      case (?p) {
        p.name := req.name;
        p.phone := req.phone;
        p;
      };
      case null {
        let p : UserTypes.UserProfile = {
          id = caller;
          var name = req.name;
          var phone = req.phone;
          role = #Driver;
          var profilePicUrl = null;
          createdAt = Time.now();
        };
        users.add(caller, p);
        p;
      };
    };
    switch (driverExtensions.get(caller)) {
      case (?e) {
        e.vehicleType := req.vehicleType;
        e.vehiclePlate := req.vehiclePlate;
        e.vehicleColor := req.vehicleColor;
        e.vehicleModel := req.vehicleModel;
      };
      case null {
        let e : UserTypes.DriverExtension = {
          var vehicleType = req.vehicleType;
          var vehiclePlate = req.vehiclePlate;
          var vehicleColor = req.vehicleColor;
          var vehicleModel = req.vehicleModel;
          var isOnline = false;
          var currentLat = null;
          var currentLng = null;
          var totalEarnings = 0.0;
          var totalTrips = 0;
          var rating = 5.0;
          var ratingCount = 0;
        };
        driverExtensions.add(caller, e);
      };
    };
    toPublicProfile(profile);
  };

  public func getMyProfile(
    users : Map.Map<Common.UserId, UserTypes.UserProfile>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
  ) : ?UserTypes.DriverProfilePublic {
    switch (users.get(caller)) {
      case null null;
      case (?profile) {
        let extPub : UserTypes.DriverExtensionPublic = switch (driverExtensions.get(caller)) {
          case (?e) toDriverExtPublic(e);
          case null {
            {
              vehicleType = #Bike;
              vehiclePlate = "";
              vehicleColor = "";
              vehicleModel = "";
              isOnline = false;
              currentLat = null;
              currentLng = null;
              totalEarnings = 0.0;
              totalTrips = 0;
              rating = 5.0;
              ratingCount = 0;
            };
          };
        };
        ?{ profile = toPublicProfile(profile); extension = extPub };
      };
    };
  };

  public func updateDriverLocation(
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    req : UserTypes.UpdateDriverLocationRequest,
  ) : () {
    switch (driverExtensions.get(caller)) {
      case null {};
      case (?ext) {
        ext.currentLat := ?req.lat;
        ext.currentLng := ?req.lng;
      };
    };
  };

  public func setDriverOnlineStatus(
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
    caller : Common.UserId,
    isOnline : Bool,
  ) : () {
    switch (driverExtensions.get(caller)) {
      case null {};
      case (?ext) {
        ext.isOnline := isOnline;
      };
    };
  };

  public func getOnlineDrivers(
    users : Map.Map<Common.UserId, UserTypes.UserProfile>,
    driverExtensions : Map.Map<Common.UserId, UserTypes.DriverExtension>,
  ) : [UserTypes.DriverProfilePublic] {
    let result = List.empty<UserTypes.DriverProfilePublic>();
    for ((driverId, ext) in driverExtensions.entries()) {
      if (ext.isOnline) {
        switch (users.get(driverId)) {
          case null {};
          case (?profile) {
            result.add(toDriverPublic(profile, ext));
          };
        };
      };
    };
    result.toArray();
  };

  let _NS_PER_DAY : Int = 86_400_000_000_000;
  let _NS_PER_WEEK : Int = 604_800_000_000_000;

  public func getDriverEarnings(
    rides : Map.Map<Common.RideId, RideTypes.Ride>,
    caller : Common.UserId,
  ) : UserTypes.EarningsSummary {
    let now = Time.now();
    let dayStart : Int = now - _NS_PER_DAY;
    let weekStart : Int = now - _NS_PER_WEEK;

    var total : Float = 0.0;
    var today : Float = 0.0;
    var thisWeek : Float = 0.0;
    var trips : Nat = 0;

    for ((_id, ride) in rides.entries()) {
      switch (ride.driverId) {
        case null {};
        case (?dId) {
          if (Principal.equal(dId, caller) and ride.status == #Completed) {
            switch (ride.actualFare) {
              case null {};
              case (?fare) {
                total += fare;
                trips += 1;
                switch (ride.completedAt) {
                  case null {};
                  case (?ts) {
                    if (ts > dayStart) today += fare;
                    if (ts > weekStart) thisWeek += fare;
                  };
                };
              };
            };
          };
        };
      };
    };

    { total; today; thisWeek; totalTrips = trips };
  };
};
