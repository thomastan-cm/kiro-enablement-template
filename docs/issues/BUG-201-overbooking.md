# BUG-201: We sold more seats than the plane has

**Reported by:** Airport operations, Seattle
**Severity:** High. Passengers arrive at the gate with no seat.

## Steps to reproduce

1. Start the API with `npm run dev`.
2. Check the flight: `curl localhost:3000/flights/GW205` shows `"seatsAvailable": 2`.
3. Book three passengers on it:

   ```bash
   curl -X POST localhost:3000/bookings -H 'Content-Type: application/json' -d '{
     "flightNumber": "GW205",
     "passengers": [
       {"name": "Ada Lovelace", "email": "ada@example.com"},
       {"name": "Grace Hopper", "email": "grace@example.com"},
       {"name": "Alan Turing", "email": "alan@example.com"}
     ]
   }'
   ```

4. Check the flight again.

## Expected

The booking is refused with a 409 error because only 2 seats are left. The flight still has 2 seats.

## Actual

The booking succeeds with status 201, and the flight now shows `"seatsAvailable": -1`.

## Notes

Booking a sold-out flight (GW311) is correctly refused. Nobody has looked into the cause yet.
