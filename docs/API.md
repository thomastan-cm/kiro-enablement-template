# Ghostwing Air API

All amounts are integer US cents. Errors are JSON: `{ "error": "...", "details": ["..."] }`.

## GET /health

Health check.

```json
{ "status": "ok" }
```

## GET /airports

The six airports Ghostwing Air serves.

```json
{ "items": [{ "code": "SFO", "name": "San Francisco International", "city": "San Francisco", "timeZone": "America/Los_Angeles" }], "total": 6 }
```

## GET /flights

Search flights. All filters are optional.

`GET /flights?from=SFO&to=JFK&date=2026-12-18`

```json
{ "items": [{ "flightNumber": "GW101", "origin": "SFO", "destination": "JFK", "departure": "2026-12-18T08:00:00-08:00", "seatsAvailable": 42, "baseFareCents": 21900 }], "total": 1 }
```

## GET /flights/:flightNumber

One flight. 404 if it doesn't exist.

## GET /flights/:flightNumber/quote

Price a booking before making it.

`GET /flights/GW101/quote?cabin=premium&passengers=2&bags=1`

```json
{ "flightNumber": "GW101", "cabin": "premium", "passengers": 2, "bags": 1,
  "fare": { "baseCents": 43800, "cabinSurchargeCents": 26280, "bagFeesCents": 3500, "bookingFeeCents": 500, "taxCents": 5256, "totalCents": 79336, "currency": "USD" } }
```

## POST /bookings

Book seats. Returns 409 if the flight doesn't have enough seats.

```json
{ "flightNumber": "GW420", "cabin": "economy", "bags": 1,
  "passengers": [{ "name": "Ada Lovelace", "email": "ada@example.com" }] }
```

Response (201): the booking, with a 6-character `reference` such as `K7QX3M` and its `fare`.

## GET /bookings/:reference

One booking. 400 for a malformed reference, 404 if it doesn't exist.

## DELETE /bookings/:reference

Cancel a booking and give its seats back to the flight.
