---
inclusion: always
---

# Technology

- Node.js 20+, TypeScript in strict mode, ES modules
- Express 5 for HTTP, run with `tsx` (no build step)
- Vitest and Supertest for tests, ESLint with typescript-eslint
- In-memory stores; there is no database yet
- The flight-ops MCP server in `mcp/flight-ops/` is plain JavaScript using the MCP TypeScript SDK

Don't add a new dependency without asking first.
