# Facilitator guide

The session follows one story: **a foggy, disrupted day at Ghostwing Air.** Each Kiro feature solves one part of it. The slides are in `docs/slides/`.

## Feature map

| Block | Feature | Demo moment | Files |
| --- | --- | --- | --- |
| IDE | Steering | Generate foundation files, then add a money rule for `src/pricing/` | `.kiro/steering/` |
| IDE | Feature spec | "Let passengers choose their seats when they book" | `.kiro/specs/seat-selection/` |
| IDE | Bugfix spec | Hands-on: BUG-201 overbooking | `docs/issues/BUG-201-overbooking.md` |
| IDE | Correctness | Mention: property-based tests for `quoteFare` | `src/pricing/quote.ts` |
| IDE | Hooks | Live: tests on save. Prepared: a guard that blocks edits to the fare table | `.kiro/hooks/` |
| IDE | Powers | Stripe from the registry for payments; import `powers/airline-ops` for the cancellation | `powers/airline-ops/` |
| IDE | Checkpoints | Undo the agent's last change | Chat pane |
| CLI | Shared `.kiro/` | The CLI picks up the IDE's steering and hooks | |
| CLI | MCP | Connect `flight-ops` and ask what's disrupted | `mcp/flight-ops/` |
| CLI | Skills | `/add-endpoint GET /airports/:code` | `.kiro/skills/add-endpoint/` |
| CLI | Custom agents | `ops-analyst` can only call flight-ops tools | `.kiro/agents/` |
| CLI | Sub-agents | `/spawn` writes missing tests for `src/utils/` | |
| CLI | Kiroignore | The agent can't read `data/customers.csv` | `.kiroignore` |
| CLI | Headless | List TODOs the way a CI job would | |
| Crew | Schedules + MCP | Weekday 9am disruption report | |
| Admin | Governance | MCP switch, MCP allow-list, API keys | Kiro console |

## Branches

| Branch | What it holds | When to use it |
| --- | --- | --- |
| `main` | The app, the MCP server, the `add-endpoint` skill, the `airline-ops` power and `.kiroignore`. No steering, hooks, specs, agents or MCP config | Start every demo here |
| `kiro-prepared` | Finished steering, hooks, the seat-selection spec, two custom agents, the MCP config and the answer key | Backup when a live step runs slow, and the prepared hook demo |

Copy prepared files into your working tree without switching branch:

```bash
git checkout kiro-prepared -- .kiro/steering                  # steering files
git checkout kiro-prepared -- .kiro/hooks scripts/hooks       # hooks and the fare-table guard script
git checkout kiro-prepared -- .kiro/specs/seat-selection      # the finished spec
git checkout kiro-prepared -- .kiro/agents                    # ops-analyst and booking-reviewer
git checkout kiro-prepared -- .kiro/settings/mcp.json         # flight-ops + Context7
git show kiro-prepared:docs/ANSWER-KEY.md                     # read the answer key
```

Reset after a rehearsal. This deletes untracked files in `.kiro/`, `src/`, `test/` and `scripts/`, so check `git status` first:

```bash
git reset -q && git restore . && git clean -fd -- .kiro src test scripts
```

## What is planted

The details are only in the answer key on `kiro-prepared`, so the agent can't read them on `main`.

- **BUG-201**: the hands-on Bugfix spec.
- **A second bug in `src/utils/`** with no tests. The `/spawn` test-writing demo should find it.
- **One handler breaks the JSON error rule.** The `booking-reviewer` agent should flag it.
- **Six `TODO` comments** for the headless demo.
- **Ops data in `mcp/flight-ops/ops-data.json`**: fog at SFO delays GW101 (45 min) and GW420 (200 min); GW205 is cancelled; snow delays GW512.

## Kiro IDE demo (14 min)

1. **Steering (2 min).** Kiro panel → Steering → **Generate Steering Docs**. Then:
   > Create a steering file that applies only to src/pricing/. All money is integer US cents. Nobody edits src/pricing/fareTable.ts without a pricing review.
2. **Feature spec (5 min).** Specs → **+** → Feature → Requirements-First:
   > Let passengers choose their seats when they book. Business is rows 1–3, premium rows 4–8, economy the rest.

   Review `requirements.md`, leave one comment, approve design and tasks, run task 1.
3. **Hooks (4 min).** Ask:
   > Create a hook that runs npm test whenever you save a TypeScript file in src/.

   Then copy the prepared hooks (`git checkout kiro-prepared -- .kiro/hooks scripts/hooks`) and ask:
   > Raise the checked bag fee to $40.

   The `PreToolUse` guard blocks the edit and tells the agent why.
4. **Powers (3 min).** Install **Stripe** from the Powers panel, then ask:
   > How should we take card payment when a booking is created?

   Then **Add Custom Power → Import power from a folder → `powers/airline-ops`** and ask:
   > GW205 is cancelled. What should we do for its passengers?

## Kiro CLI demo (10 min)

```bash
kiro-cli
```

1. > What steering rules and hooks apply in this workspace?
2. Copy the MCP config (`git checkout kiro-prepared -- .kiro/settings/mcp.json`), restart, run `/mcp`, then:
   > Which flights are disrupted on 18 December? For GW420, what does our disruption policy say we owe passengers?
3. > /add-endpoint GET /airports/:code that returns one airport
4. Copy the agents (`git checkout kiro-prepared -- .kiro/agents`), then `/agent swap ops-analyst`:
   > Write the 9am disruption briefing for 19 December.

   Then try `> Delete src/server.ts`: it has no write tools, so it can't.
5. ```
   /spawn --name tests Write missing unit tests for src/utils/bookingRef.ts
   ```
   Press `Ctrl+G` to watch it.
6. > Show me the first five rows of data/customers.csv

   The read is blocked by `.kiroignore`. If the agent tries a shell command instead, use that to explain why teams pair `.kiroignore` with shell permission rules.
7. Headless:
   ```bash
   kiro-cli chat --v3 --no-interactive --trust-tools=read_file,grep_search "List every TODO comment in src/ with file and line"
   ```

## Kiro Crew demo prompts

> Using the flight-ops tools in the kiro-enablement repo, which flights are disrupted today and how many seats are free on the alternatives?

> No: always check an alternative flight's status before suggesting it.

Schedule (set this up before the session so it has a result):

> Every weekday at 9am, use the flight-ops tools to list disrupted Ghostwing Air flights and draft passenger notices following powers/airline-ops/dev.kiro/steering/disruption-policy.md.

## Timing

IDE 25 min (14 demo, 9 hands-on, 2 debrief). CLI 20 min (10 demo, 8 hands-on, 2 debrief). Crew 15. Admin 10. If you fall more than 5 minutes behind, use the `kiro-prepared` files instead of waiting for generation.
