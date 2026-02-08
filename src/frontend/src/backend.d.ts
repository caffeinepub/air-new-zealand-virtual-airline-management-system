import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Reply {
    author: Principal;
    message: string;
    timestamp: bigint;
}
export interface Flight {
    status: FlightStatus;
    destination: string;
    arrivalTime: bigint;
    flightNumber: string;
    departureTime: bigint;
    origin: string;
    capacity: bigint;
    briefing: string;
}
export interface Booking {
    id: bigint;
    status: BookingStatus;
    passenger: Principal;
    flight: string;
    bookingTime: bigint;
}
export interface Ticket {
    id: bigint;
    status: Status;
    creator: Principal;
    subject: string;
    description: string;
    timestamp: bigint;
    replies: Array<Reply>;
    category: Category;
}
export interface FlightWithBookings {
    status: FlightStatus;
    destination: string;
    bookings: Array<Booking>;
    arrivalTime: bigint;
    flightNumber: string;
    departureTime: bigint;
    origin: string;
    capacity: bigint;
    briefing: string;
}
export interface UserProfile {
    name: string;
    points: bigint;
}
export enum BookingStatus {
    cancelled = "cancelled",
    pending = "pending",
    confirmed = "confirmed"
}
export enum Category {
    other = "other",
    flight = "flight",
    account = "account",
    points = "points"
}
export enum FlightStatus {
    scheduled = "scheduled",
    cancelled = "cancelled",
    completed = "completed",
    inProgress = "inProgress"
}
export enum Status {
    closed = "closed",
    pending = "pending",
    open = "open"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addPointsToUser(user: Principal, points: bigint, reason: string): Promise<void>;
    addTicketReply(ticketId: bigint, message: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    bookFlight(flightNumber: string): Promise<bigint>;
    createFlightData(flightData: Flight): Promise<string>;
    createSupportTicket(category: Category, subject: string, description: string): Promise<bigint>;
    findUserPrincipal(name: string): Promise<Principal | null>;
    getAllFlights(): Promise<Array<Flight>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFlight(flightNumber: string): Promise<FlightWithBookings>;
    getFlightBookings(flightNumber: string): Promise<Array<Booking>>;
    getPassengerBookings(passenger: Principal): Promise<Array<Booking>>;
    getTopEarnerPassengers(): Promise<Array<UserProfile>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getUserSupportTickets(user: Principal): Promise<Array<Ticket>>;
    isCallerAdmin(): Promise<boolean>;
    registerPassenger(name: string): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    subtractPointsFromUser(user: Principal, points: bigint, reason: string): Promise<void>;
}
