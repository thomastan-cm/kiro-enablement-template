---
name: rebook-passengers
description: Plan rebooking for passengers on a delayed or cancelled Ghostwing Air flight, and draft the passenger notice. Use when a flight is disrupted and passengers need new flights or refunds.
---

# Rebook passengers off a disrupted flight

1. **Confirm the disruption.** Call `get_flight_status` for the flight. If the delay is under 3 hours, stop: the policy only needs a notice.
2. **Find alternatives.** Search the same route with `GET /flights?from=<origin>&to=<destination>` and keep flights that depart after the disrupted one.
3. **Check each alternative.** Call `get_flight_status` on it and drop any that are delayed or cancelled. Check `seatsAvailable` covers every passenger on the booking.
4. **Pick the earliest flight that fits.** If none fits, the passenger gets a refund.
5. **Draft the notice** using the policy's tone rules.

Return the plan as a table:

| Booking | Passengers | Disrupted flight | New flight | Or |
| --- | --- | --- | --- | --- |

Don't change any bookings. This skill plans and drafts; a person approves.
