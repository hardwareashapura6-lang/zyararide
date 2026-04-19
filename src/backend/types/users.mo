import Common "common";

module {
  public type UserRole = {
    #Rider;
    #Driver;
  };

  public type UserProfile = {
    id : Common.UserId;
    var name : Text;
    var phone : Text;
    role : UserRole;
    var profilePicUrl : ?Text;
    createdAt : Common.Timestamp;
  };

  public type DriverExtension = {
    var vehicleType : Common.RideType;
    var vehiclePlate : Text;
    var vehicleColor : Text;
    var vehicleModel : Text;
    var isOnline : Bool;
    var currentLat : ?Float;
    var currentLng : ?Float;
    var totalEarnings : Float;
    var totalTrips : Nat;
    var rating : Float;
    var ratingCount : Nat;
  };

  // Shared (immutable) types for API boundary
  public type UserProfilePublic = {
    id : Common.UserId;
    name : Text;
    phone : Text;
    role : UserRole;
    profilePicUrl : ?Text;
    createdAt : Common.Timestamp;
  };

  public type DriverExtensionPublic = {
    vehicleType : Common.RideType;
    vehiclePlate : Text;
    vehicleColor : Text;
    vehicleModel : Text;
    isOnline : Bool;
    currentLat : ?Float;
    currentLng : ?Float;
    totalEarnings : Float;
    totalTrips : Nat;
    rating : Float;
    ratingCount : Nat;
  };

  public type DriverProfilePublic = {
    profile : UserProfilePublic;
    extension : DriverExtensionPublic;
  };

  public type RegisterUserRequest = {
    name : Text;
    phone : Text;
    role : UserRole;
  };

  public type RegisterDriverRequest = {
    name : Text;
    phone : Text;
    vehicleType : Common.RideType;
    vehiclePlate : Text;
    vehicleColor : Text;
    vehicleModel : Text;
  };

  public type UpdateDriverLocationRequest = {
    lat : Float;
    lng : Float;
  };

  public type EarningsSummary = {
    total : Float;
    today : Float;
    thisWeek : Float;
    totalTrips : Nat;
  };
};
