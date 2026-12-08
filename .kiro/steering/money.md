---
inclusion: fileMatch
fileMatchPattern: "src/pricing/**/*.ts"
---

# Money rules

- All amounts are integer US cents. Name fields with a `Cents` suffix, such as `taxCents`.
- Round once per line item with `Math.round`, then add the line items. Never round the total separately.
- Never return floating-point dollars from the API.
- `src/pricing/fareTable.ts` belongs to the pricing team. Don't edit it. If a change needs a new fee or rate, stop and write a note for pricing review instead.
