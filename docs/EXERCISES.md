# Hands-on exercises

Work on your own clone of this repo, on the `main` branch. Nobody needs to finish everything.

## Kiro IDE (9 minutes)

Open this folder in the Kiro IDE.

### 1. Add a steering rule

In the Kiro panel, go to **Steering** and choose **+**, or ask in chat:

> Create a steering file that applies to src/pricing/. All money is integer US cents, and nobody edits src/pricing/fareTable.ts without a pricing review.

Open the file in `.kiro/steering/` and check the `inclusion` setting at the top.

### 2. Fix BUG-201 with a Bugfix spec

- In the Kiro panel, go to **Specs**, choose **+**, then **Bug**.
- Paste the report from [issues/BUG-201-overbooking.md](issues/BUG-201-overbooking.md).
- Read `bugfix.md` before approving it. Does the root cause make sense?
- Approve the design and tasks, then run them.
- Check: booking 3 passengers on GW205 now returns 409, and `npm test` passes.

### 3. Optional: try a Power

Open the **Powers** panel, choose **Add Custom Power**, then **Import power from a folder**, and select `powers/airline-ops`. Then ask:

> GW205 is cancelled. What should we do for its passengers?

The airline-ops power should switch on because you mentioned a cancellation.

## Kiro CLI (8 minutes)

Open a terminal in this folder and run `kiro-cli`.

### 1. Connect the flight-ops MCP server

Create `.kiro/settings/mcp.json`:

```json
{
  "mcpServers": {
    "flight-ops": {
      "command": "node",
      "args": ["mcp/flight-ops/server.mjs"]
    }
  }
}
```

Restart `kiro-cli`, run `/mcp` to check the server is connected, then ask:

> Which Ghostwing Air flights are disrupted on 18 December, and why?

### 2. Use the add-endpoint skill

> /add-endpoint GET /airports/:code that returns one airport

Watch the agent follow the skill: validation, JSON errors, tests and `docs/API.md`.

### 3. See .kiroignore protect personal data

> Show me the first five rows of data/customers.csv

The agent should be blocked from reading it, because `.kiroignore` lists the file.

### 4. Optional: create a custom agent

```
/agent create release-notes -D "Writes release notes from git history"
/agent swap release-notes
```

## After the session

| If your task is... | Try |
| --- | --- |
| A new feature that needs a plan | A Feature spec in the Kiro IDE |
| A bug | A Bugfix spec |
| A quick change or question | Kiro CLI |
| Data from another system | An MCP server or a Power |
| A procedure your team repeats | A skill |
| Something that runs every day | Kiro Crew with a schedule |
