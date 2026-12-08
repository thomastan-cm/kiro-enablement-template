# Ghostwing Air (Kiro enablement demo)

Ghostwing Air is a made-up airline. This repo is its small flight booking API, written in TypeScript. We use it to try every major Kiro feature on one realistic app: search flights, price a trip, book seats, cancel, and handle a day of fog and cancellations.

## Before the session

1. Install [Node.js](https://nodejs.org/) 20 or later.
2. Install the Kiro IDE from https://kiro.dev/downloads/ and sign in with your organization login.
3. Install Kiro CLI and sign in:

   ```bash
   curl -fsSL https://cli.kiro.dev/install | bash
   kiro-cli          # follow the sign-in prompt, then type /quit
   ```

4. Clone this repo, then:

   ```bash
   npm install
   npm test
   ```

## Run the API

```bash
npm run dev                                         # http://localhost:3000
curl 'localhost:3000/flights?from=SFO&to=JFK'
curl 'localhost:3000/flights/GW101/quote?cabin=premium&passengers=2&bags=1'
```

The full endpoint list is in [docs/API.md](docs/API.md). Data is kept in memory and resets on every start.

## What's in the repo

```
src/
  routes/          /flights and /bookings handlers
  store/           In-memory flight and booking stores
  pricing/         Fare quotes (fareTable.ts is owned by the pricing team)
  utils/           Validation and booking references
  data/            Airports and the sample flight schedule
test/              Vitest + Supertest tests
mcp/flight-ops/    A local MCP server with live flight status, disruptions and airport weather
powers/airline-ops/  A Kiro Power for handling delays and rebooking
.kiro/skills/      The add-endpoint skill
.kiroignore        Keeps passenger PII (data/customers.csv) away from the agent
docs/              API reference, bug reports, exercises and facilitator guide
```

## Kiro features in this repo

| Feature | How Ghostwing Air uses it |
| --- | --- |
| Steering | House rules: JSON errors, money in integer cents, never touch the fare table |
| Feature spec | Let passengers choose their seats |
| Bugfix spec | BUG-201: the API sells more seats than the plane has |
| Correctness | Property-based tests for fare quotes |
| Hooks | Run tests on save; block agent edits to the fare table; keep `docs/API.md` up to date |
| MCP | `mcp/flight-ops`: live flight status and disruptions |
| Skills | `/add-endpoint`: the house way to add an API endpoint |
| Powers | Stripe (from the registry) for payments; `airline-ops` for disruptions |
| Custom agents | `ops-analyst` can only use flight-ops tools; `booking-reviewer` reviews code |
| Sub-agents | `/spawn` writes missing tests in parallel |
| Kiroignore | The agent can't read `data/customers.csv` |
| Headless CLI | A CI job that lists TODOs or reports disruptions |
| Kiro Crew | A weekday 9am disruption report using the flight-ops MCP |

The exercises are in [docs/EXERCISES.md](docs/EXERCISES.md).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the API and restart on changes |
| `npm test` | Run the tests |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run mcp:flight-ops` | Start the flight-ops MCP server by hand |
