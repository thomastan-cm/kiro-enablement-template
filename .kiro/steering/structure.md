---
inclusion: always
---

# Project structure

| Folder | Holds |
| --- | --- |
| `src/routes/` | Express routers, one per resource. Handlers stay thin |
| `src/store/` | In-memory stores. All reads and writes of flights and bookings go through these |
| `src/pricing/` | Fare quotes. `fareTable.ts` belongs to the pricing team |
| `src/utils/` | Validation (returns `ValidationResult<T>`) and booking references |
| `src/data/` | Airports and the sample schedule |
| `test/` | One test file per area, named `<area>.test.ts` |
| `docs/API.md` | The API reference. Update it with every endpoint change |

Create the app in tests with `createApp()` or `createApp(createStores())` so each test gets fresh data.
