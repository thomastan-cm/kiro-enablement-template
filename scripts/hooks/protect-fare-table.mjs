// PreToolUse hook: block agent edits to the fare table.
// Kiro sends the tool call as JSON on stdin. A non-zero exit blocks the call,
// and whatever we write to stderr is sent back to the agent.
let input = '';
for await (const chunk of process.stdin) input += chunk;

let event;
try {
  event = JSON.parse(input);
} catch {
  process.exit(0);
}

const target = JSON.stringify(event.tool_input ?? {});
if (target.includes('src/pricing/fareTable')) {
  process.stderr.write(
    'Blocked by the "Protect the fare table" hook: src/pricing/fareTable.ts is owned by the pricing team. ' +
      'Do not edit it. Explain the change you wanted and suggest the user raise it for pricing review.\n',
  );
  process.exit(2);
}
process.exit(0);
