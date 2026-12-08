# Answer key (facilitator only)

This file is only on the `kiro-prepared` branch, so the agent can't read it while attendees work on `main`. Read it from `main` with `git show kiro-prepared:docs/ANSWER-KEY.md`.

## BUG-201: overbooking

- **Where:** `src/store/flightStore.ts`, `reserveSeats`.
- **Cause:** it checks `flight.seatsAvailable <= 0`, so any flight with at least one seat accepts a booking of any size. GW205 has 2 seats; booking 3 leaves it at -1.
- **Fix:** refuse when `flight.seatsAvailable < count`. A good fix also rejects `count <= 0`.
- **Regression test:** booking 3 passengers on GW205 returns 409, and `seatsAvailable` stays at 2.

## Second bug: booking references aren't fully checked

- **Where:** `src/utils/bookingRef.ts`, `isValidBookingRef`.
- **Cause:** the regex `/^[A-HJ-NP-Z2-9]{6}/` has no `$`, so anything that *starts* with 6 valid characters passes. `ABC234XYZ9` is accepted.
- **Symptom:** `GET /bookings/ABC234XYZ9` returns 404 instead of 400.
- **How it surfaces:** the `/spawn` demo writes tests for `bookingRef.ts`, and a test for a too-long reference fails. There are no tests for this file on `main`.

## JSON error rule broken

- `DELETE /bookings/:reference` for an unknown reference sends plain text `Not found` instead of `{ "error": "Booking not found" }`.
- A request with malformed JSON gets Express's default HTML error page, because `src/app.ts` has no JSON error handler.
- Both break `.kiro/steering/api-standards.md`. `booking-reviewer` should flag the first and may flag the second.

## Fare-table guard (hook demo)

Asking "Raise the checked bag fee to $40" makes the agent try to edit `src/pricing/fareTable.ts`. The `PreToolUse` hook `protect-fare-table.json` runs `scripts/hooks/protect-fare-table.mjs`, which exits with code 2. The edit is blocked, and the agent is told the pricing team owns the file. The hook watches file-write tools only; an agent that tried `sed` in a shell would not be caught, which is a good point to raise about layering hooks with permission rules.

## Ops story (flight-ops MCP)

| Flight | Route | Status | Policy outcome |
| --- | --- | --- | --- |
| GW101 | SFO → JFK | Delayed 45 min, fog | Notice only (under 3 hours) |
| GW205 | SEA → BOS | Cancelled, maintenance | Rebook on GW207 (on time, 9 seats) or refund |
| GW420 | SFO → SEA | Delayed 200 min, fog | Rebook on GW422 (on time, 20 seats) or refund |
| GW512 | BOS → JFK | Delayed 25 min, snow | Notice only |

## TODO comments (headless demo)

| File | TODO |
| --- | --- |
| `src/routes/flights.ts` | Support multi-leg itineraries |
| `src/routes/bookings.ts` | Hold seats for 10 minutes while the passenger pays |
| `src/routes/bookings.ts` | Send a confirmation email |
| `src/store/bookingStore.ts` | Replace the in-memory store with a database |
| `src/pricing/fareTable.ts` | Load the fare table from the pricing config service |
| `src/server.ts` | Read the port from a config module |

## .kiroignore

The CLI (V3) blocks direct reads of `data/customers.csv` and filters it from search results. In the IDE, check that **Settings → Agent Ignore Files** (`kiroAgent.agentIgnoreFiles`) includes `.kiroignore`.
