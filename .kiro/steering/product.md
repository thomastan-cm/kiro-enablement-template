---
inclusion: always
---

# Product: Ghostwing Air booking API

Ghostwing Air is a small US airline that flies between six airports: SFO, LAX, SEA, ORD, JFK and BOS.

This API powers the website and mobile app. Passengers use it to search flights, price a trip, book seats and cancel. Operations staff use internal tools on top of it.

What matters most, in order:

1. **Never oversell a flight.** A booking must never take a flight below zero seats.
2. **Prices match the fare table exactly.** Pricing changes go through the pricing team.
3. **Passenger personal data stays private.** Never log or display emails or phone numbers outside a booking response.
