---
inclusion: manual
---

# Incident response

Use this when debugging a live problem, such as wrong prices or oversold flights. Include it with `#incident-response`.

1. **Reproduce first.** Write the smallest `curl` or test that shows the problem before changing code.
2. **Check operations data.** Use the flight-ops MCP tools to see whether the problem lines up with a disruption.
3. **Fix with a regression test.** The test must fail before the fix and pass after it.
4. **Write it up.** Finish with three lines: what broke, why, and what stops it happening again.
