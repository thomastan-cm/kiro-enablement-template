# Requirements Document

## Introduction

Passengers want to choose their seats when they book. This feature adds a seat map for each flight and lets a booking request name a seat for each passenger. Choosing a seat is optional: bookings without seats keep working as they do today, and seats are assigned at check-in.

Cabins by row: business is rows 1–3, premium is rows 4–8, and economy is every row after that.

## Requirements

### Requirement 1: View a seat map

**User Story:** As a passenger, I want to see which seats are free on a flight, so that I can pick one.

#### Acceptance Criteria

1. WHEN a client sends `GET /flights/:flightNumber/seats` THEN the system SHALL return every seat on the flight with its seat ID (such as `12C`), its cabin and whether it is taken.
2. IF the flight does not exist THEN the system SHALL respond with status 404 and a JSON body with an `error` field.

### Requirement 2: Choose seats when booking

**User Story:** As a passenger, I want to choose a seat for each person on my booking, so that we know where we will sit.

#### Acceptance Criteria

1. WHEN a booking request gives a `seat` for a passenger AND the seat is free AND it is in the booking's cabin THEN the system SHALL assign that seat to the passenger.
2. IF a requested seat does not exist on the aircraft THEN the system SHALL respond with status 400 and a JSON error that names the seat.
3. IF a requested seat is already taken THEN the system SHALL respond with status 409 and a JSON error that names the seat.
4. IF a requested seat is in a different cabin from the booking THEN the system SHALL respond with status 400.
5. IF two passengers on one booking request the same seat THEN the system SHALL respond with status 400.
6. WHEN any seat in a request is refused THEN the system SHALL assign no seats and reserve no seats for that booking.

### Requirement 3: Bookings without seats

**User Story:** As a passenger in a hurry, I want to book without choosing seats, so that booking stays quick.

#### Acceptance Criteria

1. WHEN a booking request gives no `seat` for a passenger THEN the system SHALL book the passenger without a seat, as it does today.

### Requirement 4: Cancellation frees seats

**User Story:** As another passenger, I want seats from cancelled bookings to become free again, so that I can choose them.

#### Acceptance Criteria

1. WHEN a booking is cancelled THEN the system SHALL free every seat assigned to it.
2. WHEN a seat is freed THEN `GET /flights/:flightNumber/seats` SHALL show it as not taken.
