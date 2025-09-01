# Customers Dashboard (Assignment)

**What’s included**
- Customers screen replica (Sidebar, Topbar, Stats strip, Table with search/sort/pagination).
- Mock data + mock API with latency + transient error.
- Small design system documented in Storybook.
- `architecture.md` (approach & decisions).

## Scripts
```bash
npm i
npm run dev         # run app on Vite
npm run storybook   # open Storybook
```

## Notes
- Table page size: 8; pagination, loading/empty/error states included.
- Search across name/company/email (client side).
- Sort by: Newest | Name | Status.
- To swap to a real backend, replace `listCustomers` in `src/services/customers.ts` with a `fetch` call that returns `{ items, total }`.
