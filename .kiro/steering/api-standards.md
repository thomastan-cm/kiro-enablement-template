---
inclusion: always
---

# API standards

- Every error response is JSON: `{ "error": "<short message>", "details": ["..."] }`. `details` is optional. Never send plain text or HTML.
- Status codes: 400 invalid input, 404 unknown flight or booking, 409 conflict (such as not enough seats), 201 created.
- Validate input in `src/utils/validation.ts` before using it, and report every problem at once.
- Normalise flight numbers and booking references to upper case before looking them up.
- Before calling a change done, run `npm test` and `npm run lint` and fix anything that fails.
