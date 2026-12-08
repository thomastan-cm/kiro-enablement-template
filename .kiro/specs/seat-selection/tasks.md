# Implementation Plan

- [ ] 1. Add seat layouts
  - Create `src/data/seatLayouts.ts` with a layout for each aircraft type in the schedule
  - Add `cabinForRow` and `seatIdsFor`
  - _Requirements: 1.1, 2.2, 2.4_

- [ ] 2. Add the seat store
  - Create `src/store/seatStore.ts` with `takenSeats`, `checkSeats`, `assign` and `releaseBooking`
  - Add a `SeatStore` to `createStores()` in `src/app.ts`
  - _Requirements: 2.1, 2.3, 4.1_

- [ ] 3. Validate seat choices
  - Add optional `seat` to `Passenger` and accept it in `validateBookingRequest`
  - Reject malformed seat IDs and duplicates within one booking
  - _Requirements: 2.2, 2.5, 3.1_

- [ ] 4. Add the seat map endpoint
  - Add `GET /flights/:flightNumber/seats` to `src/routes/flights.ts`
  - _Requirements: 1.1, 1.2, 4.2_

- [ ] 5. Use seats in booking and cancellation
  - Call `checkSeats` before `reserveSeats` in `POST /bookings`, then `assign`
  - Call `releaseBooking` in `DELETE /bookings/:reference`
  - _Requirements: 2.1, 2.3, 2.6, 4.1_

- [ ] 6. Tests and docs
  - Unit tests for layouts and the seat store; API tests for every acceptance criterion
  - Add the seat map endpoint and the `seat` field to `docs/API.md`
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 3.1, 4.1, 4.2_
