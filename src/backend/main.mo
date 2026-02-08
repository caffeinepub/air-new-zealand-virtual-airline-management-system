import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Types
  public type UserProfile = {
    name : Text;
    points : Nat;
  };

  public type Flight = {
    flightNumber : Text;
    origin : Text;
    destination : Text;
    departureTime : Int;
    arrivalTime : Int;
    status : FlightStatus;
    capacity : Nat;
    briefing : Text;
  };

  public type FlightWithBookings = {
    flightNumber : Text;
    origin : Text;
    destination : Text;
    departureTime : Int;
    arrivalTime : Int;
    status : FlightStatus;
    capacity : Nat;
    briefing : Text;
    bookings : [Booking];
  };

  public type Booking = {
    id : Nat;
    passenger : Principal;
    flight : Text;
    status : BookingStatus;
    bookingTime : Int;
  };

  public type FlightStatus = {
    #scheduled;
    #inProgress;
    #completed;
    #cancelled;
  };

  public type BookingStatus = {
    #confirmed;
    #pending;
    #cancelled;
  };

  public type PointsTransaction = {
    id : Nat;
    user : Principal;
    amount : Int;
    reason : Text;
    operator : ?Principal;
    timestamp : Int;
  };

  public type Category = {
    #flight;
    #account;
    #points;
    #other;
  };

  type Status = {
    #open;
    #pending;
    #closed;
  };

  public type Ticket = {
    id : Nat;
    creator : Principal;
    category : Category;
    subject : Text;
    description : Text;
    status : Status;
    timestamp : Int;
    replies : [Reply];
  };

  public type Reply = {
    author : Principal;
    message : Text;
    timestamp : Int;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();
  let flights = Map.empty<Text, Flight>();
  let bookings = Map.empty<Nat, Booking>();
  let pointsLedger = Map.empty<Nat, PointsTransaction>();
  let supportTickets = Map.empty<Nat, Ticket>();

  // Utility for generating IDs
  var nextBookingId = 1;
  var nextPointsTransactionId = 1;
  var nextTicketId = 1;

  // Passenger registration - any caller can register as user
  public shared ({ caller }) func registerPassenger(name : Text) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Anonymous users cannot register");
    };
    if (userProfiles.containsKey(caller)) { Runtime.trap("This user is already registered.") };
    let profile : UserProfile = { name; points = 0 };
    userProfiles.add(caller, profile);
  };

  // Flight management - admin only
  public shared ({ caller }) func createFlightData(flightData : Flight) : async Text {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only staff can create flights");
    };

    flights.add(flightData.flightNumber, flightData);
    flightData.flightNumber;
  };

  // Booking - requires registered user
  public shared ({ caller }) func bookFlight(flightNumber : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can book flights");
    };

    let passengerProfile = switch (userProfiles.get(caller)) {
      case (null) {
        Runtime.trap("Passenger not found/registered");
      };
      case (?profile) { profile };
    };

    let flight = switch (flights.get(flightNumber)) {
      case (null) {
        Runtime.trap("Flight not found");
      };
      case (?flight) { flight };
    };

    // Validate points and capacity
    if (passengerProfile.points < 500) {
      Runtime.trap("Insufficient points. Each booking requires 500 points.");
    };

    let newBooking = {
      id = nextBookingId;
      passenger = caller;
      flight = flightNumber;
      status = #confirmed;
      bookingTime = Time.now();
    };

    bookings.add(nextBookingId, newBooking);

    // Deduct points
    let updatedPoints = passengerProfile.points - 500;
    let updatedProfile = {
      name = passengerProfile.name;
      points = updatedPoints;
    };
    userProfiles.add(caller, updatedProfile);

    // Record the transaction in ledger
    let transactionId = nextPointsTransactionId;
    let transaction = {
      id = transactionId;
      user = caller;
      amount = -500;
      reason = "Flight booking";
      operator = null;
      timestamp = Time.now();
    };
    pointsLedger.add(transactionId, transaction);

    nextBookingId += 1;
    nextPointsTransactionId += 1;

    newBooking.id;
  };

  // Support tickets - requires registered user
  public shared ({ caller }) func createSupportTicket(category : Category, subject : Text, description : Text) : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only registered users can create support tickets");
    };

    let ticketId = nextTicketId;
    let newTicket = {
      id = ticketId;
      creator = caller;
      category;
      subject;
      description;
      status = #open;
      timestamp = Time.now();
      replies = [];
    };
    supportTickets.add(ticketId, newTicket);
    nextTicketId += 1;
    ticketId;
  };

  // Add ticket reply - ticket owner or admin only
  public shared ({ caller }) func addTicketReply(ticketId : Nat, message : Text) : async () {
    let ticket = switch (supportTickets.get(ticketId)) {
      case (null) {
        Runtime.trap("Ticket not found");
      };
      case (?ticket) { ticket };
    };

    // Only ticket creator or admin can reply
    if (caller != ticket.creator and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only ticket creator or staff can reply");
    };

    let newReply = {
      author = caller;
      message;
      timestamp = Time.now();
    };

    let replies = ticket.replies.concat([newReply : Reply]);

    let updatedTicket = {
      id = ticket.id;
      creator = ticket.creator;
      category = ticket.category;
      subject = ticket.subject;
      description = ticket.description;
      status = ticket.status;
      timestamp = ticket.timestamp;
      replies;
    };

    supportTickets.add(ticketId, updatedTicket);
  };

  // Get user support tickets - user can only see their own, admin can see any
  public query ({ caller }) func getUserSupportTickets(user : Principal) : async [Ticket] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own tickets");
    };

    supportTickets.values().toArray().filter(func(ticket) { Principal.equal(ticket.creator, user) });
  };

  // Get all flights - public (passengers can browse published flights)
  public query ({ caller }) func getAllFlights() : async [Flight] {
    flights.values().toArray();
  };

  // Get flight details - briefing only visible to admin/staff
  public query ({ caller }) func getFlight(flightNumber : Text) : async FlightWithBookings {
    let flight = switch (flights.get(flightNumber)) {
      case (null) {
        Runtime.trap("Flight not found");
      };
      case (?flight) { flight };
    };

    let flightBookings = bookings.values().toArray().filter(func(booking) { Text.equal(booking.flight, flightNumber) });

    // Hide briefing from non-admin users
    let briefingText = if (AccessControl.isAdmin(accessControlState, caller)) {
      flight.briefing;
    } else {
      "";
    };

    let flightWithBookings : FlightWithBookings = {
      flightNumber = flight.flightNumber;
      origin = flight.origin;
      destination = flight.destination;
      departureTime = flight.departureTime;
      arrivalTime = flight.arrivalTime;
      status = flight.status;
      capacity = flight.capacity;
      briefing = briefingText;
      bookings = flightBookings;
    };

    flightWithBookings;
  };

  // Points management - admin only
  public shared ({ caller }) func addPointsToUser(user : Principal, points : Nat, reason : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only staff can manage points");
    };
    let currentProfile = switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
    let updatedProfile = {
      name = currentProfile.name;
      points = currentProfile.points + points;
    };
    userProfiles.add(user, updatedProfile);

    recordTransaction(user, Int.abs(points), reason, caller);
  };

  public shared ({ caller }) func subtractPointsFromUser(user : Principal, points : Nat, reason : Text) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only staff can manage points");
    };
    let currentProfile = switch (userProfiles.get(user)) {
      case (null) { Runtime.trap("User not found") };
      case (?profile) { profile };
    };
    if (points > currentProfile.points) {
      Runtime.trap("Insufficient points to complete transaction");
    };

    let updatedProfile = {
      name = currentProfile.name;
      points = currentProfile.points - points;
    };
    userProfiles.add(user, updatedProfile);

    recordTransaction(user, -Int.abs(points), reason, caller);
  };

  // Points ledger entry helper
  func recordTransaction(user : Principal, amount : Int, reason : Text, operator : Principal) {
    let transaction = {
      id = nextPointsTransactionId;
      user;
      amount;
      reason;
      operator = ?operator;
      timestamp = Time.now();
    };

    pointsLedger.add(nextPointsTransactionId, transaction);
    nextPointsTransactionId += 1;
  };

  // Get flight bookings - admin only
  public query ({ caller }) func getFlightBookings(flightNumber : Text) : async [Booking] {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only staff can view flight bookings");
    };

    bookings.values().toArray().filter(func(booking) { Text.equal(booking.flight, flightNumber) });
  };

  // Get passenger bookings - passenger can only see their own, admin can see any
  public query ({ caller }) func getPassengerBookings(passenger : Principal) : async [Booking] {
    if (not Principal.equal(caller, passenger) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own bookings");
    };

    bookings.values().toArray().filter(func(booking) { Principal.equal(booking.passenger, passenger) });
  };

  // Get top earner passengers - public
  public query ({ caller }) func getTopEarnerPassengers() : async [UserProfile] {
    let userProfilesArray = userProfiles.values().toArray();
    userProfilesArray.filter(func(profile) { true }).sort(func(x, y) { Nat.compare(x.points, y.points) });
  };

  // Find user principal by name - public
  public query ({ caller }) func findUserPrincipal(name : Text) : async ?Principal {
    var result : ?Principal = null;
    userProfiles.entries().forEach(func((principal, profile)) { if (Text.equal(profile.name, name)) { result := ?principal } });
    result;
  };

  // Role management for authenticated users
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not Principal.equal(caller, user) and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };
};
