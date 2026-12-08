# flight-ops MCP server

A local MCP server that gives Kiro read-only access to Ghostwing Air's operational data. The data is mock data in `ops-data.json`.

| Tool | What it returns |
| --- | --- |
| `get_flight_status` | Status of one flight: on time, delayed or cancelled, with gate and reason |
| `list_disruptions` | Every delayed or cancelled flight, optionally for one date |
| `get_airport_conditions` | Weather, delay risk and advisories at an airport |

## Connect it to Kiro

Add this to `.kiro/settings/mcp.json` in the repo root:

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

Then ask Kiro: "Which Ghostwing Air flights are disrupted on 18 December?"

If Kiro can't start the server, replace `mcp/flight-ops/server.mjs` with the full path to the file.

## Run it by hand

```bash
npm run mcp:flight-ops   # waits for MCP messages on stdin; Ctrl+C to stop
```
