import Time "mo:core/Time";

module {
  public type UserId = Principal;
  public type RideId = Nat;
  public type Timestamp = Time.Time;

  public type RideType = {
    #Bike;
    #Auto;
    #ACCab;
    #Premium;
  };

  public type RideStatus = {
    #Requested;
    #Accepted;
    #InProgress;
    #Completed;
    #Cancelled;
  };

  public type PaymentMethod = {
    #Cash;
    #Stripe;
  };

  public type PaymentStatus = {
    #Pending;
    #Confirmed;
    #Failed;
  };
};
