# Design Document

## Overview

Seat selection adds three things: a seat layout for each aircraft type, a store that records which booking holds each seat, and a seat map endpoint. The booking flow checks requested seats before it reserves anything, so a refused seat leaves no side effects.

## Architecture

```mermaid
sequenceDiagram
    participant Client
    participant Route as routes/bookings.ts
    participant Val as utils/validation.ts
    participant Flights as store/flightStore.ts
    participant Seats as store/seatStore.ts

    Client->>Route: POST /bookings (passengers with seats)
    Route->>Val: validateBookingRequest(body)
    Route->>Seats: checkSeats(flight, cabin, seatIds)
    alt a seat is invalid, taken or in the wrong cabin
        Seats-->>Route: problems
        Route-->>Client: 400 or 409 { error, details }
    else all seats are fine
        Route->>Flights: reserveSeats(flightNumber, count)
        Route->>Seats: assign(flightNumber, seatIds, reference)
        Route-->>Client: 201 booking with seats
    end
```

## Components and Interfaces

### `src/data/seatLayouts.ts`

```ts
export interface SeatLayout { rows: number; letters: string[] }
export const seatLayouts: Record<string, SeatLayout>; // keyed by aircraft type
export function cabinForRow(row: number): Cabin;       // 1–3 business, 4–8 premium, else economy
export function seatIdsFor(aircraft: string): string[]; // e.g. ["1A", "1B", ...]
```

### `src/store/seatStore.ts`

```ts
export class SeatStore {
  takenSeats(flightNumber: string): Map<string, string>; // seat ID -> booking reference
  checkSeats(flight: Flight, cabin: Cabin, seatIds: string[]): string[]; // problems, empty when fine
  assign(flightNumber: string, seatIds: string[], reference: string): void;
  releaseBooking(flightNumber: string, reference: string): void;
}
```

### Changes to existing code

- `Passenger` gains an optional `seat?: string`.
- `validateBookingRequest` accepts an optional `seat` per passenger in the form `<row><letter>` and rejects duplicates within one booking.
- `GET /flights/:flightNumber/seats` is added to `src/routes/flights.ts`.
- `POST /bookings` calls `checkSeats` before `reserveSeats`. `DELETE /bookings/:reference` calls `releaseBooking`.
- `createStores()` adds a `SeatStore`.

## Error Handling

| Problem | Status |
| --- | --- |
| Seat ID not on the aircraft, or wrong cabin, or a duplicate in the request | 400 `{ error: 'Invalid seat selection', details: [...] }` |
| Seat already taken | 409 `{ error: 'Seat 12C is already taken' }` |

## Testing Strategy

- Unit tests for `cabinForRow`, `seatIdsFor` and `SeatStore.checkSeats`.
- API tests: seat map, booking with seats, each refusal case, and seats freed on cancellation.
- A test that a refused seat reserves nothing: `seatsAvailable` is unchanged.
