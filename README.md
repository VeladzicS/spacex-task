# SpaceX Explorer

## How to run

```bash
npm install
npm run dev       # http://localhost:3000
npm run build     # production build + type check
npm run lint
```

---

## Architecture decisions

### App Router (not Pages Router)

- Server Components fetch data without client JS
- Streaming + Suspense gives per-page loading skeletons out of the box (`loading.tsx`)
- Route groups and file conventions (layout, not-found, loading, error) are cleaner than `_app`/`_document`


---

## SSR / SSG tradeoffs

| Route | Strategy | Why |
|---|---|---|
| `/launches` | **CSR** (Client Component + React Query) | Filters/search/pagination are fully interactive. SSG would be stale immediately. SSR on every filter change would add server round-trips. React Query caches in memory and revalidates in the background. |
| `/launches/[id]` | **SSR** (Server Component) | Static content — launch details don't change. Server fetch means zero client waterfall. Full SEO metadata via `generateMetadata`. Could be SSG with `generateStaticParams` for known IDs. |
| `/compare` | **SSR** (Server Component) | Reads `searchParams` and fetches two launches + rocket + launchpad in parallel. Shareable URL works on first server load. |
| `/favorites` | **CSR** (Client Component) | localStorage is browser-only — no server equivalent. |

**Hydration:** The Server Component fetches data and passes it as props to Client Components. React Query's `initialData` option can optionally hydrate the client cache to avoid a second fetch after navigation.

**Tradeoff summary:** SSR on the list page would require serializing every filter state into the URL and re-fetching on the server for each change, adding latency and complexity with no SEO benefit (the list changes constantly). CSR with React Query gives instant cache hits on back-navigation and background revalidation.

---

## Performance and accessibility

### Performance
- **Infinite scroll** with `IntersectionObserver` — 200px `rootMargin` loads next page before the user reaches the bottom
- **Debounced search** — 300ms delay before triggering a query
- **Stale-while-revalidate** — React Query shows cached data instantly, fetches fresh in background
- **Parallel server fetching** — `Promise.allSettled([rocket, launchpad])` on detail pages
- **`LazyMotion` + `domAnimation`** — Framer Motion tree-shakes unused animation features
- **Memoization** — `useCallback` on all facade handlers

---

## Optional bonuses implemented

- **Charts** — Launches per year (stacked bar) and overall success rate (donut). Collapsible stats panel on the launches page. Data fetched once with a minimal `select` projection.
- **Compare** — Select up to 2 launches from the list via the floating compare bar. Navigate to `/compare?a=ID&b=ID` (shareable, server-rendered). Shows date, success, rocket, launchpad side-by-side. Copy-link button on the page.
- **SSR for detail + compare pages** — Server Components with `generateMetadata` for full SEO.

### Offline support


The favorites page already works offline (localStorage). The challenge is that Next.js App Router uses streaming responses which don't interact cleanly with traditional SW caching strategies. A library like `next-pwa` or Workbox would handle this properly in a production deployment.

---

## Known limitations / TODOs

- No `generateStaticParams` — could pre-render all ~230 detail pages at build time for pure static serving
- Charts fetch all launches in a separate query — could be merged with a `select` projection
- No error boundary at the route level (only inline error states per component)
- Favorites are per-browser — no cross-device sync
- Compare limited to 2 launches
- No tests — would add Vitest for facades/utils and Playwright for e2e flows
- With more time I would focus more on UI/UX, improving the look on mobile devices and more QA testing
