# Specification

## Summary
**Goal:** Build an Air New Zealand-inspired virtual airline management system on the Internet Computer with Internet Identity auth, role-based access (passenger/staff/crew), points-based bookings, flight + crew operations, and a passenger helpdesk.

**Planned changes:**
- Implement Internet Identity authentication with role-based accounts: passenger self-registration; first-ever registration bootstraps as staff/admin; staff can create staff/crew accounts; enforce backend authorization checks and protected frontend routes.
- Create role-based dashboards and navigation (Passenger/Staff/Crew) with post-login redirect based on stored role and safe redirects on unauthorized access.
- Add staff flight management (create/edit/publish-unpublish/cancel) including flight number, route, times, aircraft, seat capacity, and flight plan/briefing; add passenger browsing of published flights with basic route/date filtering and remaining seats.
- Implement points-based bookings for passengers with validation (points balance, seat availability, published/non-cancelled), booking records, capacity decrement, and booking history + detail views.
- Implement staff-controlled points management: manual add/subtract with required reason, monthly/bulk award flow, and an immutable points ledger/audit trail viewable by staff (passengers can view their balance, optionally read-only history).
- Implement crew assignment: staff assigns compatible crew roles to flights; crew dashboard shows only assigned flights and flight plan/briefing.
- Add a passenger helpdesk ticketing module: passengers create/view their tickets and thread; staff view all tickets, filter by status, reply, and change status; include timestamps and author role.
- Apply a cohesive Air New Zealand-inspired dark theme (black-forward but not fully black) with fern-inspired accents; ensure accessible contrast and consistent UI states (loading/empty/error).
- Add robust validation and error handling across all flows with clear English messages and non-crashing failure states.

**User-visible outcome:** Users can sign in with Internet Identity and are routed to a role-appropriate dashboard: passengers can browse flights, book with points, view bookings, and manage helpdesk tickets; staff can manage flights, users/crew, crew assignments, points (with audit trail), and helpdesk; crew can view assigned flights and briefing content—all with a consistent dark, fern-accented UI and user-friendly error handling.
