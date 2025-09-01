# Architecture (Customers screen)

**Goals**
- Reproduce the screenshot’s layout/behaviors for the Customers page.
- Keep the code modular, typed, and easy to swap to a real backend.
- Provide a small design system showcased in Storybook.

**Non-goals**
- Full routing, auth, or data persistence.
- Building the entire dashboard beyond this screen.

**Tech stack**
- React + TypeScript with Vite.
- Tailwind CSS for fast, consistent styling.
- Storybook (React + Vite) to document DS components.
- Lucide icons.
- Vitest (optional) for unit tests.

**Design System**
- Tokens via Tailwind theme (brand color, shadows, radii).
- Primitives/components: `Button`, `Badge`, `StatusBadge`, `Card`, `Input`, `AvatarStack`, `Pagination`, `Sidebar`, `Topbar`, `StatsStrip`, `CustomersTable`.
- Each has minimal stories so visual styles can be reviewed and iterated independently.

**Data layer (mock strategy)**
- `services/customers.ts` exposes `listCustomers(params)` returning `{ items, total }`.
- Mock implementation reads from `src/data/mockCustomers.json`, adds artificial latency, and randomly throws a small percentage of errors to drive the error UI.
- Swapping to real APIs: keep the `listCustomers` signature, replace the function body with a `fetch`/client call.

**Sorting / Filtering / Pagination**
- Client-side filtering on `name | company | email` (case-insensitive).
- Sort keys: `newest | name | status`.
- Pagination: page size = 8, derived `totalPages = ceil(total/8)`.
- Search/sort reset page → 1 to match typical UX.

**States**
- Loading: skeleton rows.
- Empty: “No results found.”
- Non-fatal error: inline error with retry (simulate via random error).

**Accessibility**
- Semantic table markup.
- Labels/aria on pagination controls.
- Keyboard-focusable inputs and buttons.

**Folder structure**
```
src/
  components/ (DS + page components)
  data/ (mock JSON)
  hooks/ (data fetching hook)
  lib/ (small utilities)
  services/ (mock API)
  App.tsx, main.tsx, styles.css
.storybook/ (storybook config)
```

**Scripts**
- `npm run dev` → run the app (Vite)
- `npm run storybook` → DS
- `npm run test` → optional tests (none added by default)
