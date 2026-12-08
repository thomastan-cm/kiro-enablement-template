# Worked example: GET /flights/:flightNumber/quote

This endpoint already exists. Use it as the pattern for new endpoints.

## Route (`src/routes/flights.ts`)

- Looks up the flight with the flight number in upper case, and returns a 404 JSON error if it isn't found.
- Reads `cabin`, `passengers` and `bags` from the query string, with defaults of `economy`, `1` and `0`.
- Collects every validation problem into `errors`, then returns one 400 with `details`.
- Calls `quoteFare(flight, cabin, passengers, bags)` and returns the result.

## Test (`test/flights.test.ts`)

```ts
it('prices a premium booking for two passengers with one bag', async () => {
  const res = await request(app).get('/flights/GW101/quote?cabin=premium&passengers=2&bags=1');
  expect(res.status).toBe(200);
  expect(res.body.fare.totalCents).toBe(79336);
});
```

## Docs (`docs/API.md`)

Each endpoint gets a heading, one sentence, an example request and an example response.
