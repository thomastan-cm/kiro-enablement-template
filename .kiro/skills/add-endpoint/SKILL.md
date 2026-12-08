---
name: add-endpoint
description: Add a new REST endpoint to the Ghostwing Air API, with validation, tests and API docs. Use when asked to add, create or expose a new API route or endpoint.
---

# Add an endpoint to the Ghostwing Air API

Follow these steps in order. Don't skip the tests or the docs.

## 1. Validate input

- Put validation in `src/utils/validation.ts` as a function that returns `ValidationResult<T>`.
- Collect every problem before returning, so the client sees all errors at once.

## 2. Add the route

- Add the handler to the router that owns the resource: `src/routes/flights.ts` or `src/routes/bookings.ts`. Create a new router file only for a new resource, and mount it in `src/app.ts`.
- Keep the handler thin: validate, call the store or pricing code, return JSON.
- Normalise flight numbers and booking references to upper case.

## 3. Return errors the house way

| Situation | Status | Body |
| --- | --- | --- |
| Invalid input | 400 | `{ "error": "...", "details": ["..."] }` |
| Unknown flight or booking | 404 | `{ "error": "Flight not found" }` |
| Conflict, such as no seats | 409 | `{ "error": "..." }` |

Never send plain text or HTML errors.

## 4. Money

All amounts are integer US cents. Use `quoteFare` in `src/pricing/quote.ts`. Never edit `src/pricing/fareTable.ts`: the pricing team owns it.

## 5. Tests

Add Supertest tests in `test/` that build a fresh app with `createApp()`. Cover the happy path, a 400 and a 404.

## 6. Docs and checks

- Add the endpoint to `docs/API.md`: method, path, an example request and an example response.
- Run `npm test` and `npm run lint`, and fix anything that fails.

For a complete worked example, read `references/example-endpoint.md`.
