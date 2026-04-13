# SpaceX Explorer

A production-quality SpaceX Explorer built with Next.js 16 (App Router), React Query, TypeScript, and Tailwind CSS v4.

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

- Server Components fetch data without client JS — detail pages render faster and are SEO-friendly with zero waterfall
- Streaming + Suspense gives per-page loading skeletons out of the box (`loading.tsx`)
- `params` and `searchParams` are Promises in Next.js 16 — must be `await`ed (breaking change from v14)
- Route groups and file conventions (layout, not-found, loading, error) are cleaner than `_app`/`_document`

### React Query (not SWR or custom fetchers)

- `useInfiniteQuery` maps directly to the SpaceX offset-based pagination — `pageParam` = page index
- Stale-while-revalidate, deduplication, background refresh, and retry are first-class
- Query key factory (`lib/query-keys.ts`) keeps cache keys typed and co-located
- Configured with `staleTime: 60s`, `retry: 2`, `refetchOnWindowFocus: false`

### Facade pattern

Each feature has a `use{Feature}Facade` hook that owns all logic (state, queries, callbacks). TSX components import the facade and render only — no business logic inside JSX files. This keeps components readable and testable independently.

---

## SpaceX API usage

### POST /launches/query (paginated list)

```json
{
  "query": {
    "upcoming": true,
    "success": false,
    "name": { "$regex": "falcon", "$options": "i" },
    "date_utc": { "$gte": "2020-01-01T00:00:00Z", "$lte": "2023-12-31T23:59:59Z" }
  },
  "options": {
    "limit": 12,
    "offset": 24,
    "sort": { "date_utc": "desc" },
    "select": {}
  }
}
```

- All filter combinations are applied server-side — no client-side filtering of large arrays
- `offset = page * limit` drives infinite scroll via `useInfiniteQuery`
- Retry/backoff on 429 and 5xx: delays of 1s → 2s → 4s (`lib/api/client.ts`)

### GET /rockets/:id + GET /launchpads/:id

Fetched with `Promise.allSettled` on the detail page (server-side). Either can fail gracefully without breaking the page.

---

## SSR / SSG tradeoffs

| Route | Strategy | Why |
|---|---|---|
| `/launches` | **CSR** (Client Component + React Query) | Filters/search/pagination are fully interactive. SSG would be stale immediately. SSR on every filter change would add server round-trips. React Query caches in memory and revalidates in the background. |
| `/launches/[id]` | **SSR** (Server Component) | Static content — launch details don't change. Server fetch means zero client waterfall. Full SEO metadata via `generateMetadata`. Could be SSG with `generateStaticParams` for known IDs. |
| `/compare` | **SSR** (Server Component) | Reads `searchParams` and fetches two launches + rocket + launchpad in parallel. Shareable URL works on first server load. |
| `/favorites` | **CSR** (Client Component) | localStorage is browser-only — no server equivalent. |

**Hydration:** The Server Component fetches data and passes it as props to Client Components. React Query's `initialData` option can optionally hydrate the client cache to avoid a second fetch after navigation.

**Tradeoff summary:** SSR on the list page would require serializing every filter state into the URL and re-fetching on the server for each change — adding latency and complexity with no SEO benefit (the list changes constantly). CSR with React Query gives instant cache hits on back-navigation and background revalidation.

---

## Performance and accessibility

### Performance
- **Infinite scroll** with `IntersectionObserver` — 200px `rootMargin` loads next page before the user reaches the bottom
- **Debounced search** — 300ms delay before triggering a query
- **Stale-while-revalidate** — React Query shows cached data instantly, fetches fresh in background
- **Parallel server fetching** — `Promise.allSettled([rocket, launchpad])` on detail pages
- **`LazyMotion` + `domAnimation`** — Framer Motion tree-shakes unused animation features
- **Memoization** — `useCallback` on all facade handlers

### Accessibility
- Skip-to-content link (`#main-content`) for keyboard users
- All icon-only buttons have `aria-label`
- Filter pills use `aria-pressed` (toggle semantics)
- Image gallery lightbox has `role="dialog"` + `aria-modal`
- Status badges are text, not color-only
- Live regions (`aria-live="polite"`) on the results grid
- `[color-scheme:dark]` on date inputs
- All interactive elements are keyboard-navigable with visible focus rings

---

## Optional bonuses implemented

- **Charts** — Launches per year (stacked bar) and overall success rate (donut). Collapsible stats panel on the launches page. Data fetched once with a minimal `select` projection.
- **Compare** — Select up to 2 launches from the list via the floating compare bar. Navigate to `/compare?a=ID&b=ID` (shareable, server-rendered). Shows date, success, rocket, launchpad side-by-side. Copy-link button on the page.
- **SSR for detail + compare pages** — Server Components with `generateMetadata` for full SEO.

### Offline support (documented)

Full PWA offline in Next.js 16 App Router requires a custom service worker registered outside the RSC lifecycle:

1. Add `public/sw.js` with cache-first for static assets, network-first for API calls
2. Register in a Client Component `useEffect` in `app/layout.tsx`
3. Intercept `fetch` calls to `api.spacexdata.com` — serve from cache when offline

The favorites page already works offline (localStorage). The challenge is that Next.js App Router uses streaming responses which don't interact cleanly with traditional SW caching strategies. A library like `next-pwa` or Workbox would handle this properly in a production deployment.

---

## Known limitations / TODOs

- No `generateStaticParams` — could pre-render all ~230 detail pages at build time for pure static serving
- Charts fetch all launches in a separate query — could be merged with a `select` projection
- No error boundary at the route level (only inline error states per component)
- Favorites are per-browser — no cross-device sync
- Compare limited to 2 launches
- No tests — would add Vitest for facades/utils and Playwright for e2e flows
