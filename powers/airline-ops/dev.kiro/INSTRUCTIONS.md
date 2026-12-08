# Airline ops (Ghostwing Air)

This power helps with irregular operations: delays, cancellations and rebooking passengers.

## Tools

When the `flight-ops` MCP server is connected, use its tools for live data instead of guessing:

- `list_disruptions` to find delayed or cancelled flights
- `get_flight_status` for one flight
- `get_airport_conditions` for weather and delay risk

## Where to start

- For anything about who gets rebooked, refunded or notified, follow `steering/disruption-policy.md`.
- To rebook passengers off a disrupted flight, use the `rebook-passengers` skill.
