# BirdBox — Round 2 Interview Prep

Complete walkthrough of the assignment repo, likely interview questions, UI/functionality improvements, and prep for defending every technical decision.

---

## Table of Contents

1. [Project Snapshot](#project-snapshot)
2. [Tech Stack — Why Each Choice](#tech-stack--why-each-choice)
3. ["How did you use Claude?" — Step-by-Step Prompts](#how-did-you-use-claude--step-by-step-prompts)
4. [Redux Flow — End to End](#redux-flow--end-to-end)
5. [API Integration + Caching (RTK Query)](#api-integration--caching-rtk-query)
6. [Migrating to Tailwind CSS](#migrating-to-tailwind-css)
7. [Likely Interview Questions + Answers](#likely-interview-questions--answers)
8. [Small Live-Coding Tasks to Expect](#small-live-coding-tasks-to-expect)
9. [UI Improvements (Prioritized)](#ui-improvements-prioritized)
10. [Functionality Improvements (Prioritized)](#functionality-improvements-prioritized)
11. [Known Bugs — Admit Proactively](#known-bugs--admit-proactively)
12. [Closing Strategy](#closing-strategy)

---

## Project Snapshot

**BirdBox** — a 2-page admin dashboard built from a Figma design.

| Page         | Route           | Purpose                                                                                                                                                    |
| ------------ | --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Product List | `/product-list` | Admin view. Product table with search, category/status tabs, pagination, "Add Product" modal with image upload.                                            |
| Send Item    | `/send-item`    | Gift flow. Product grid + sidebar filters (categories, price, vendors) → item detail modal → send gift modal (recipient + address) → success confirmation. |

**Stack (one-liner):** React 19 + TypeScript + Vite + Redux Toolkit + TanStack Router + Ant Design 6, organized with Atomic Design.

**Accent color:** `#A566FF` (pulled from Figma).

---

## Tech Stack — Why Each Choice

### React 19 + TypeScript

- **Why:** Latest stable, concurrent features (useTransition, useDeferredValue), largest hiring pool and library ecosystem.
- **vs Vue/Svelte:** React dominates the dashboard/admin space; Ant Design is first-class on React.
- **TypeScript over JS:** Catches bugs at compile time, auto-complete for Redux state, self-documenting props — critical for a multi-modal flow with 10+ form fields.

### Vite

- **Why:** ESM-native dev server, sub-second HMR, far lighter config than Webpack. Rollup under the hood for prod builds.
- **vs Webpack / CRA:** CRA is deprecated; Webpack needs heavy config for the same result.
- **Trade-off:** Smaller plugin ecosystem — irrelevant for a Figma-to-code SPA.

### Redux Toolkit

- **Why:** The Send Item flow is a **state machine** — detail modal ↔ gift modal ↔ success — plus shared filter/form state. Redux Toolkit gives Immer (safe mutations), devtools (time-travel debugging), and predictable actions out of the box.
- **vs Context:** Context re-renders every consumer on every change. Bad for filter-heavy grids.
- **vs Zustand:** Simpler, but loses devtools — invaluable for debugging multi-step forms. Also harder to add RTK Query caching later.
- **Slices:** `productSlice` (product list state) and `sendItemSlice` (grid + filters + modal state machine + recipient form).

### TanStack Router

- **Why:** **Fully type-safe routing** — `Link`, `navigate`, and params are typed. React Router v6 requires manual typing.
- **Trade-off:** Smaller community, file-based convention still maturing. For a 3-route app the trade-off is fine; at 50+ routes I'd re-evaluate.

### Ant Design 6

- **Why:** The assignment is a **data-dense admin dashboard** — Ant Design is purpose-built for that. Table, Form, Drawer, Upload, Slider are all production-ready.
- **vs MUI:** Material-biased design language; harder to match Figma.
- **vs Chakra:** Lighter, but lacks Table/Upload parity.
- **vs shadcn:** Forces you to build the heavy primitives yourself — wrong fit for a time-boxed assignment.
- **Trade-off:** ~500KB bundle. Acceptable for an internal admin tool.

### Atomic Design (atoms → molecules → organisms → templates → pages)

- **Why:** Clear mental model for a component-heavy pixel-perfect build. Forces you to identify reuse before writing.
- **Trade-off:** Overkill for tiny apps; "feature folders" scale better past a certain size. A valid critique I'd accept.

---

## "How did you use Claude?" — Step-by-Step Prompts

Tell the story like this — it shows **you drove the process, not the AI**:

**Step 1 — Scaffold**

> "Create a Vite + React 19 + TypeScript project. Add Redux Toolkit, TanStack Router, Ant Design 6. Set up `src/` with atomic design folders (atoms/molecules/organisms/templates/pages)."

**Step 2 — Share Figma**

> "Here's the Figma link for page 1 (product list). Extract the design tokens — colors, spacing, typography, border radius — into `styles/tokens.ts`. No hardcoded hex values in components."

**Step 3 — Build bottom-up, page 1**

> "Build atoms first: `StatusBadge`, `TabPill`, `SwapIcon`, `UploadArea`. Pure presentational, typed props, no Redux."
> Then molecules: `SearchBar`, `ProductTableRow`, `ProductCard`.
> Then organisms: `ProductTable`, `AddProductModal`, `Sidebar`.

**Step 4 — State layer**

> "Design the Redux slice for product list. State shape: products, activeTab, searchQuery, selectedCategory, isAddModalOpen, form state. Actions for each. Fully typed."

**Step 5 — Wire page 1**

> "Compose `ProductListPage` from the organisms. Use `useAppSelector`/`useAppDispatch`. Pagination via local `useState`."

**Step 6 — Mock data**

> "Generate 500 realistic mock products — 15 hand-written with real descriptions, 445 generated with varying categories, prices, statuses, Unsplash images."

**Step 7 — Iterate on page 2**

> Same loop: Figma → tokens → atoms → molecules → organisms → slice → page.
> The Send Item page has a state machine (detail ↔ gift ↔ success) — I described the flow explicitly so the slice actions matched.

**Step 8 — Pixel-polish pass**

> "Here's a screenshot of my rendered page vs. the Figma. Padding on X is off by 4px, button radius should be 8 not 6, accent color is `#A566FF`."

**Step 9 — Accessibility pass**

> "Add ARIA attributes, semantic HTML (`<nav>`, `role='tablist'`), `aria-label` on icon-only buttons."

**Step 10 — Responsive pass**

> "Add mobile breakpoints: collapse sidebar to Drawer on `<768px`."

**Key message:** _"I treated Claude as a pair programmer. I designed the architecture and state shape myself, then delegated scaffolding and boilerplate. Every component I reviewed line-by-line — that's why I can explain each decision."_

---

## Redux Flow — End to End

### The 5 Players

```
┌──────────┐  dispatch(action)  ┌─────────┐  {type, payload}   ┌─────────┐
│Component │ ─────────────────▶ │  Store  │ ─────────────────▶ │ Reducer │
└──────────┘                    └─────────┘                    └─────────┘
     ▲                               │                              │
     │     useAppSelector(state)     │         new state            │
     └───────────────────────────────┴──────────────────────────────┘
                   (re-render if selected slice changed)
```

### Concrete flow in this app

User types in the search box on `/product-list`:

1. **Component** — `SearchBar` calls `onChange` → `dispatch(setSearchQuery("sho"))`.
2. **Action created** — Redux Toolkit auto-generates `{ type: 'products/setSearchQuery', payload: 'sho' }`.
3. **Reducer runs** — `productSlice.reducers.setSearchQuery` mutates `state.searchQuery = 'sho'` (safe — Immer produces an immutable update).
4. **Store updates** — new `RootState` produced, subscribers notified.
5. **Selector re-runs** — `useAppSelector((s) => s.products.searchQuery)` returns `'sho'`.
6. **Component re-renders** — `ProductTable` re-filters via its `useMemo` keyed on `searchQuery`.

### Key vocab to know cold

| Term           | What it is                                                                 |
| -------------- | -------------------------------------------------------------------------- |
| **Store**      | Single source of truth. One per app.                                       |
| **Slice**      | A domain-scoped chunk of state + its reducers (e.g. `productSlice`).       |
| **Action**     | `{ type, payload }`. Describes _what happened_, not _how to change state_. |
| **Reducer**    | Pure function `(state, action) => newState`.                               |
| **Dispatch**   | How components trigger actions.                                            |
| **Selector**   | Function `(state) => slice`. How components read state.                    |
| **Middleware** | Intercepts actions (e.g. logger, thunk, RTK Query).                        |
| **Thunk**      | An async action — a function instead of a plain object.                    |

### Golden rule

> **Reducers are pure.** No API calls, no `Date.now()`, no `Math.random()`. All side effects go in **thunks** or **RTK Query**.

---

## API Integration + Caching (RTK Query)

Two options — showing both, but use RTK Query in production.

### Option A — `createAsyncThunk` (manual)

Good for learning, but you write caching yourself.

```typescript
// store/slices/productSlice.ts
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetch",
  async (params: { page: number; search: string }) => {
    const res = await fetch(
      `/api/products?page=${params.page}&q=${params.search}`,
    );
    if (!res.ok) throw new Error("Failed to fetch");
    return res.json() as Promise<Product[]>;
  },
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    products: [] as Product[],
    loading: false,
    error: null as string | null,
  },
  reducers: {
    /* ... */
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => {
        s.loading = true;
        s.error = null;
      })
      .addCase(fetchProducts.fulfilled, (s, a) => {
        s.loading = false;
        s.products = a.payload;
      })
      .addCase(fetchProducts.rejected, (s, a) => {
        s.loading = false;
        s.error = a.error.message ?? "Error";
      });
  },
});
```

In the component:

```tsx
useEffect(() => {
  dispatch(fetchProducts({ page, search: searchQuery }));
}, [page, searchQuery]);
```

❌ No caching, no deduplication — re-fetches on every mount.

### Option B — RTK Query ✅ (recommended)

Built into Redux Toolkit. Gives caching, deduplication, polling, invalidation, optimistic updates — for free.

**Step 1 — Create the API slice**

```typescript
// store/api/productsApi.ts
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Product } from "../../types";

export const productsApi = createApi({
  reducerPath: "productsApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/" }),
  tagTypes: ["Product"],
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], { page: number; search: string }>({
      query: ({ page, search }) => `products?page=${page}&q=${search}`,
      providesTags: ["Product"],
      keepUnusedDataFor: 60, // cache for 60s after last subscriber unmounts
    }),
    addProduct: builder.mutation<Product, Partial<Product>>({
      query: (body) => ({ url: "products", method: "POST", body }),
      invalidatesTags: ["Product"], // auto-refetch list after add
    }),
  }),
});

export const { useGetProductsQuery, useAddProductMutation } = productsApi;
```

**Step 2 — Register in store**

```typescript
// store/index.ts
import { productsApi } from "./api/productsApi";

export const store = configureStore({
  reducer: {
    products: productReducer,
    sendItem: sendItemReducer,
    [productsApi.reducerPath]: productsApi.reducer,
  },
  middleware: (getDefault) => getDefault().concat(productsApi.middleware),
});
```

**Step 3 — Use in component**

```tsx
function ProductTable() {
  const [page, setPage] = useState(1);
  const searchQuery = useAppSelector((s) => s.products.searchQuery);

  const {
    data: products = [],
    isLoading,
    isFetching,
    error,
  } = useGetProductsQuery({ page, search: searchQuery });

  const [addProduct, { isLoading: isAdding }] = useAddProductMutation();

  if (isLoading) return <Skeleton />;
  if (error) return <ErrorState />;

  return <Table data={products} loading={isFetching} />;
}
```

### What RTK Query gives you automatically

| Feature                      | How it works                                                   |
| ---------------------------- | -------------------------------------------------------------- |
| **Caching**                  | Same query args → served from cache. No refetch.               |
| **Deduplication**            | 10 components asking for same data → 1 request.                |
| **Auto refetch on mutation** | `invalidatesTags` triggers list refresh after add/edit/delete. |
| **Loading / error states**   | `isLoading`, `isFetching`, `error` returned from hook.         |
| **Polling**                  | `useGetProductsQuery(args, { pollingInterval: 30000 })`.       |
| **Refetch on focus**         | `refetchOnFocus: true`.                                        |
| **Optimistic updates**       | Pre-update cache before server responds, rollback on error.    |

### Interview talking point

> "I chose RTK Query over bare thunks because caching and deduplication are solved problems — writing them by hand is how bugs get shipped. Over React Query? RTK Query sits inside the existing Redux store, so devtools show all state (client + server) in one place. No extra provider."

---

## Migrating to Tailwind CSS

### Install (Tailwind v4)

```bash
npm install -D tailwindcss@latest @tailwindcss/vite
```

### Configure Vite

```typescript
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

### Enable in CSS + define theme

```css
/* src/styles/global.css */
@import "tailwindcss";

/* Extend theme with your existing tokens */
@theme {
  --color-accent: #a566ff;
  --color-accent-light: #ede9fe;
  --color-surface-gray: #f9fafb;
  --color-text-primary: #111827;
  --color-text-secondary: #6b7280;
  --radius-card: 10px;
  --shadow-card: 0 1px 3px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.04);
}
```

> Tailwind v4 uses CSS-first config via `@theme` — **no more `tailwind.config.js`**. Mention this in the interview, it shows you know the current version.

### Tailwind v3 alternative (still very common)

```bash
npx tailwindcss init -p
```

```javascript
// tailwind.config.js
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#A566FF",
        "accent-light": "#ede9fe",
      },
      borderRadius: { card: "10px" },
    },
  },
  plugins: [],
};
```

```css
/* src/styles/global.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### Migrate one component (before → after)

**Before — inline:**

```tsx
<div
  style={{
    display: "flex",
    alignItems: "center",
    padding: "16px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
  }}
>
  <span style={{ color: tokens.color.accent, fontWeight: 600 }}>
    {product.name}
  </span>
</div>
```

**After — Tailwind:**

```tsx
<div className="flex items-center p-4 bg-white rounded-[10px] shadow-card">
  <span className="text-accent font-semibold">{product.name}</span>
</div>
```

### Migration strategy

1. Install Tailwind alongside existing inline styles — they coexist fine.
2. Map `tokens.ts` values into `@theme` so colors/radii match 1:1.
3. Migrate **atom by atom** (bottom-up). Start with `StatusBadge`, `TabPill` — smallest surface area.
4. Keep Ant Design — Tailwind targets _your_ JSX; Ant Design manages itself internally.
5. Delete `tokens.ts` references per component as you migrate.

### Ant Design + Tailwind gotcha

Tailwind's `preflight` reset can clash with Ant Design's own resets. If you see border/spacing regressions on Ant components, disable preflight:

```javascript
// tailwind.config.js (v3)
corePlugins: {
  preflight: false;
}
```

Or scope it in v4 inside `@layer base`.

---

## Likely Interview Questions + Answers

### Architecture

**Q: Walk me through the folder structure and why.**

A: I use Atomic Design:

- **atoms/** — stateless building blocks (`StatusBadge`, `TabPill`, `UploadArea`). Pure, typed props, no Redux.
- **molecules/** — small compositions of atoms (`SearchBar` = input + icon, `ProductCard`).
- **organisms/** — feature-owning components that talk to Redux (`ProductTable`, `Sidebar`, all modals).
- **templates/** — layout scaffolds (`DashboardLayout`, `BaseModal`).
- **pages/** — route destinations that compose organisms and wire modal visibility from Redux.

Forces separation of concerns: a junior can drop in and immediately know where to add code. When the filter sidebar needs a new control, I know it's a molecule added to the `ProductGrid` organism.

**Q: Why Redux over Context or Zustand?**

A: Two reasons.

1. The Send Item flow is a state machine — detail modal → gift modal → success — plus shared filter state across grid and sidebar. Context re-renders every consumer on every change, which is bad for a filter-heavy grid with 500 products.
2. Redux Toolkit's devtools let me time-travel-debug the multi-step form. When a user reports "I clicked Confirm and nothing happened," I can replay their exact action sequence.

Zustand would work, but loses devtools and makes it harder to bolt on RTK Query for the API layer later.

**Q: Why two separate slices instead of one?**

A: They're independent domains — product admin (`productSlice`) vs. end-user gifting (`sendItemSlice`) — with no overlapping state. A single slice would grow into a god-slice and every action would need a prefix to avoid collisions. Splitting also lets me code-split the slices later if one page is heavier than the other.

**Q: When would you merge them?**

A: If both pages started sharing data (e.g., "cart" viewable from both). At that point I'd extract a third `cartSlice` rather than merging — slices should stay domain-scoped.

### React / Performance

**Q: How do you prevent the product table from re-rendering 500 rows on every keystroke?**

A: Four things:

1. **Pagination** — only 10 rows rendered at a time regardless of total.
2. **`useMemo`** on the filtered list, keyed on `[products, activeTab, searchQuery, selectedCategory]`. Filtering doesn't re-run on unrelated re-renders.
3. **`React.memo` on `ProductTableRow`** — only rows whose product changed re-render.
4. **Debounce** on search input (300ms) — avoids dispatching on every keystroke.

**Q: Why `useMemo` on filtered products?**

A: Filtering is O(n) over 500 products. Without `useMemo` it runs on every render — including unrelated ones like a modal opening above. The memo keys on actual filter inputs only. It's also a signal to readers that this computation is expensive.

**Q: What's the downside of memoization?**

A: Memory overhead — React holds onto the previous result. And if you pick the dependency array wrong, you get stale data. Rule of thumb: only memo when there's measurable cost or to stabilize reference identity for a child's prop.

**Q: What if the list was 100,000 products?**

A: Client-side filtering breaks down. Changes I'd make:

1. **Server-side pagination + search** — API receives `{ page, search, filters }`, returns just the 10 rows for that page.
2. **React Query or RTK Query** for caching, so pagination doesn't re-fetch.
3. **`react-window`** or `@tanstack/react-virtual` for virtual scrolling if the UI shows long lists.
4. **Search indexing** — Algolia or Elasticsearch if fuzzy search is required.
5. **Debounce search** — 300-500ms to reduce API load.

**Q: Difference between `useMemo` and `useCallback`?**

A: Both memoize. `useMemo` caches a value, `useCallback` caches a function (it's literally `useMemo(() => fn, deps)`). Use `useCallback` when you pass a handler to a memoized child — otherwise a new function identity defeats `React.memo`.

**Q: When does `React.memo` _not_ help?**

A: When props change every render (new object literals, new function refs) — the shallow comparison always says "different." Fix: memoize the props first, or use a custom `areEqual` comparator.

### TypeScript

**Q: How do you type Redux?**

A: Export `RootState` and `AppDispatch` from the store, then create typed hook wrappers:

```typescript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
```

Components use `useAppSelector` / `useAppDispatch` — no `any`, full autocomplete, compile errors if you rename a slice.

**Q: Show me where your types are weakest.**

A: Three places:

1. `colors: string[]` in `StoreItem` — should be a branded type or enum. Today a hex like `"#F5C518"` needs a hardcoded label map in `ItemDetailsModal`, which breaks when new colors are added.
2. `processingTime: string` — free text, should validate "X-Y days" format via Zod.
3. `RecipientForm.email: string` — no validation at the type level. I'd use Zod to parse and produce a branded `Email` type.

**Q: Difference between `interface` and `type`?**

A: Both define object shapes. `interface` can be re-opened (declaration merging), `type` can't but supports unions/intersections/mapped types. I use `interface` for public/library shapes and `type` for unions, utility types, and local aliases.

**Q: What's a discriminated union?**

A: A union where each variant has a literal tag that TypeScript uses to narrow. Example:

```typescript
type Action =
  | { type: "loading" }
  | { type: "success"; data: Product[] }
  | { type: "error"; message: string };

// narrowed automatically:
if (action.type === "success") action.data; // typed
```

I'd use this for the Send Item modal state machine instead of three booleans.

### State Management

**Q: Why Redux Toolkit over plain Redux?**

A: Redux Toolkit eliminates the boilerplate — `createSlice` auto-generates action creators and types from your reducers. Immer lets you write mutable-looking code that produces immutable updates. `configureStore` sets up devtools and thunk middleware by default. Plain Redux in 2026 is a legacy choice.

**Q: How does Immer work?**

A: You write `state.x = 5`; Immer tracks the "draft" changes and produces a new immutable object. No spread operators, no bugs from forgotten `...` — but I still need to reason about mutation boundaries because Immer only works inside reducers.

**Q: How would you structure state for a deeply nested form?**

A: Flat when possible. For deeply nested (e.g., an order with line items each having options), I'd normalize using `createEntityAdapter` — `{ byId, allIds }` — so updates are O(1) and I don't accidentally re-render unrelated branches.

### Routing

**Q: Why TanStack Router over React Router?**

A: **Type safety.** `Link to="/product-list"` is typed against the actual route tree — rename a route and TypeScript errors across the codebase. React Router v6 requires manual typing. TanStack Router also has first-class loaders (like Remix) for data fetching per-route.

**Q: How would you add authentication / route guards?**

A: In TanStack Router, use the route's `beforeLoad`:

```typescript
const authedRoute = createRoute({
  beforeLoad: ({ context }) => {
    if (!context.auth.isAuthed) throw redirect({ to: "/login" });
  },
});
```

The auth state lives in a context provided at the root. Protected routes inherit the check without repetition.

### Styling

**Q: Why inline styles instead of Tailwind or CSS Modules?**

A: Inline let me move fast on pixel-perfect since I could co-locate style with layout and dynamically interpolate token values. The trade-off is readability — 15-line style objects make JSX hard to scan. Because all values come from `tokens.ts`, migrating to Tailwind or CSS Modules is mechanical, not a rewrite.

**Q: How would you add dark mode?**

A: Three steps:

1. Wrap the app in Ant Design's `ConfigProvider` with `theme={{ algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm }}`.
2. Convert `tokens.ts` to CSS variables so they swap via a `data-theme="dark"` attribute on `<html>`.
3. Hook the sidebar's existing Dark Mode toggle to a Redux action + localStorage persistence.

```tsx
<ConfigProvider
  theme={{ algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm }}
>
  <App />
</ConfigProvider>
```

### Figma-to-Code

**Q: How did you ensure pixel-perfect?**

A: Extracted tokens first (colors, radii, spacing, font sizes) into `tokens.ts` — accent is `#A566FF` straight from Figma's variables. Overlaid rendered screens on the Figma frame at 100% zoom (PerfectPixel extension) to catch padding/alignment drift. Iterated until diff was zero.

**Q: What if the designer changes the accent color?**

A: One-line change in `tokens.ts` + one line in `main.tsx` (Ant Design theme primary). Nothing else to touch — that's the whole point of the token layer.

### Accessibility

**Q: What a11y did you add?**

A:

- `role="tablist"` and `aria-selected` on the product tabs
- Semantic `<nav>` for the sidebar with `aria-label`
- `aria-label` on icon-only buttons (search, collapse, notifications)
- Form labels bound to inputs via Ant Design Form's `<Form.Item label>`
- Keyboard-operable buttons (all clickable elements are real `<button>` or `<a>`)

**Honest gaps I'd fix:**

1. `:focus-visible` styles — Ant Design's defaults are too subtle.
2. Keyboard support for the collapsible filters (Enter/Space to toggle).
3. `aria-pressed` on color/size selector buttons.
4. Run axe DevTools and fix whatever flags.

**Q: How would you test accessibility?**

A: Four layers:

1. **Static** — axe DevTools browser extension catches ARIA misuse and contrast.
2. **Automated** — `jest-axe` in component tests fails CI on regressions.
3. **Keyboard-only** — tab through the whole app, ensure every interactive element is reachable and visible on focus.
4. **Screen reader** — VoiceOver/NVDA pass on key flows (Add Product, Send Gift).

### Testing

**Q: How would you test this?**

A: Three layers.

1. **Reducers** — pure functions, trivial Vitest:

```typescript
import reducer, { setSearchQuery } from "./productSlice";
test("setSearchQuery updates state", () => {
  const initial = reducer(undefined, { type: "@@INIT" });
  const next = reducer(initial, setSearchQuery("shoe"));
  expect(next.searchQuery).toBe("shoe");
});
```

2. **Components** — React Testing Library for user flows:

```typescript
test("user can add a product", async () => {
  render(<App />);
  await userEvent.click(screen.getByRole("button", { name: /add product/i }));
  await userEvent.type(screen.getByLabelText(/name/i), "Test");
  await userEvent.click(screen.getByRole("button", { name: /submit/i }));
  expect(await screen.findByText(/success/i)).toBeVisible();
});
```

3. **E2E** — Playwright for the full Send Gift journey across both modals.

**Q: What would you test first if you only had 1 hour?**

A: Reducers. Highest-bang-for-buck — pure functions, no setup, and bugs there cascade everywhere. The missing-category-filter bug in `sendItemSlice` would have been caught by a 3-line test.

### Error Handling

**Q: Where would you add error boundaries?**

A: Two levels:

1. **Root** — inside `DashboardLayout`, catches any unhandled render error and shows a fallback instead of white-screening.
2. **Per-route** — around each page so a crash in `/send-item` doesn't kill `/product-list`.

```tsx
<ErrorBoundary fallback={<ErrorFallback />}>
  <Outlet />
</ErrorBoundary>
```

**Q: How would you handle API errors?**

A: RTK Query returns `error` from the hook. I'd show inline error states in the table/grid, toast notifications for mutation failures (Ant Design `notification.error`), and retry buttons where appropriate. Critical errors bubble to the error boundary.

### Scalability

**Q: How would you scale this app to 100 engineers?**

A:

1. **Feature folders** over atomic design — each team owns a vertical slice.
2. **Monorepo** (Turborepo/Nx) with shared `ui` package for the atoms.
3. **Storybook** as the design-to-code contract — designers review components in isolation.
4. **Code splitting per route** — `lazy(() => import("./pages/ProductListPage"))`.
5. **Typed API contract** — OpenAPI → TypeScript types to prevent FE/BE drift.

### Build / Deployment

**Q: How do you ship this to production?**

A: `npm run build` → Vite produces a `dist/` with hashed assets. Deploy as static files (Vercel, Netlify, S3 + CloudFront). For a real backend, configure a proxy for `/api/*` routes in `vite.config.ts` during dev and a reverse proxy in prod.

**Q: Bundle size concerns?**

A: Ant Design is the biggest chunk (~500KB). I'd:

1. Confirm tree-shaking is working (`import { Button } from "antd"` — Ant Design 5/6 are ESM-native).
2. Lazy-load route components so the home route doesn't pay for Send Item's dependencies.
3. Analyze with `rollup-plugin-visualizer`.

---

## Small Live-Coding Tasks to Expect

Interviewers love these because they test if you actually understand the code or just described it. Here's what to bet on:

### Task 1 — "Fix the categories filter"

They'll ask: "Try to filter by Sneakers on `/send-item`. Nothing happens. Fix it."

```typescript
// ProductGrid.tsx — inside the filtered useMemo
const matchesCategory =
  filters.categories.length === 0 || filters.categories.includes(item.category);

return matchesSearch && matchesVendor && matchesPrice && matchesCategory;
```

Add `category: string` to `StoreItem` if missing. **2-minute fix.** Narrate while you code.

### Task 2 — "Debounce the search"

Build a `useDebounce` hook.

```typescript
function useDebounce<T>(value: T, delay = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

// usage
const [local, setLocal] = useState("");
const debounced = useDebounce(local, 300);
useEffect(() => {
  dispatch(setSearchQuery(debounced));
}, [debounced]);
```

### Task 3 — "Add sorting to the product table"

1. Add `sortBy: "name" | "price" | null` and `sortDir: "asc" | "desc"` to state.
2. Actions `setSortBy`, `toggleSortDir`.
3. In `useMemo`:

```typescript
.sort((a, b) => {
  const dir = sortDir === "asc" ? 1 : -1;
  if (sortBy === "price") return (a.price - b.price) * dir;
  if (sortBy === "name")  return a.name.localeCompare(b.name) * dir;
  return 0;
})
```

### Task 4 — "Implement bulk select + delete"

1. Add `selectedIds: string[]` to state.
2. Row checkbox → `dispatch(toggleSelection(id))`.
3. "Delete Selected" button → `dispatch(deleteMany(selectedIds))`.
4. Use a `Set` in the reducer for O(1) toggle.

### Task 5 — "Show actual color swatches instead of hex labels"

```tsx
{
  item.colors.map((hex) => (
    <button
      key={hex}
      onClick={() => dispatch(setSelectedColor(hex))}
      style={{ background: hex }}
      className={`w-8 h-8 rounded-full border-2 ${
        selectedColor === hex ? "border-accent" : "border-gray-200"
      }`}
      aria-label={`Color ${hex}`}
    />
  ));
}
```

### Task 6 — " stPersistate across refresh"

```typescript
import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

const persistConfig = { key: "root", storage, whitelist: ["sendItem"] };
const persistedReducer = persistReducer(persistConfig, rootReducer);
```

### Task 7 — "Add an error boundary"

```tsx
class ErrorBoundary extends React.Component<
  { children: ReactNode; fallback: ReactNode },
  { error: Error | null }
> {
  state = { error: null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error(error, info);
  }
  render() {
    if (this.state.error) return this.props.fallback;
    return this.props.children;
  }
}
```

### Task 8 — "Migrate StatusBadge to Tailwind live"

Small component, easy to do end-to-end in 2 minutes. Pre-configure Tailwind beforehand.

### Task 9 — "Write a test for `productSlice.setSearchQuery`"

```typescript
import reducer, { setSearchQuery } from "./productSlice";

test("setSearchQuery updates state", () => {
  const initial = reducer(undefined, { type: "@@INIT" });
  const next = reducer(initial, setSearchQuery("shoe"));
  expect(next.searchQuery).toBe("shoe");
});
```

### Task 10 — "Memoize ProductTableRow"

```tsx
export const ProductTableRow = React.memo(
  function ProductTableRow({ product }: Props) {
    /* ... */
  },
  (prev, next) =>
    prev.product.id === next.product.id &&
    prev.product.status === next.product.status,
);
```

### Task 11 — "Add RTK Query for products"

Follow the RTK Query section above. Replace `mockProducts` with `useGetProductsQuery({ page, search })`.

### Task 12 — "Add a toast on successful add"

```tsx
import { notification } from "antd";

useEffect(() => {
  if (isSuccessVisible) {
    notification.success({ message: "Product added", placement: "topRight" });
  }
}, [isSuccessVisible]);
```

### Live-coding survival tips

1. **Narrate while you code** — silent coding looks like guessing.
2. **Start with the simplest thing that works.** Don't over-engineer.
3. **Run it and show it working** before claiming done.
4. **When stuck, ask:** "I'd normally check the docs for X, can I?" — most interviewers say yes.
5. **If you don't know, say so.** "I haven't used redux-persist before, but the pattern is a persistReducer wrapper. Can I try it?" beats faking confidence.

---

## UI Improvements (Prioritized)

### Must-fix (mention yourself)

1. **Mobile responsiveness on `/send-item`** — the 220px filter sidebar doesn't collapse on mobile. Add a Drawer toggle like the main sidebar.
2. **Modal widths hardcoded** (780/820/860px) overflow on `<400px` screens. Use `min(90vw, 860px)`.
3. **Focus-visible indicators** — Ant Design's defaults are too subtle. Add a 2px accent outline.
4. **Loading states** — no spinner on form submit. Users don't know if the click registered.

### Nice-to-have

5. Skeleton loaders for the product table and grid.
6. Empty states with illustrations instead of plain text.
7. Toast notifications (Ant Design `notification` API) for success instead of blocking modals.
8. Micro-animations — Framer Motion on modal open, card hover, tab switch.
9. Color swatches in `ItemDetailsModal` (currently hex labels; show the actual color).
10. Dark mode — toggle exists in sidebar but is a no-op. Wire to Ant Design's dark algorithm.
11. Sticky table header on scroll.
12. Image hover zoom on product cards.

---

## Functionality Improvements (Prioritized)

### Must-fix — these are bugs

1. **`src/components/organisms/ProductGrid.tsx:92-102`** — categories filter is tracked in state but **never applied to filtering**. The UI lies. One-line fix.
2. **`src/components/organisms/Sidebar.tsx:133`** — `<img src="/src/assets/ProtocolIcon.svg">` breaks in production build. Must be `import` + reference.
3. **`index.html`** — title is `"tmp-scaffold"` (leftover scaffold). Change to "BirdBox Admin".
4. **Sort, Filter, Bulk Action, Support** buttons in ProductTable are non-functional. Either implement or remove — dead buttons signal low quality.
5. **Row action dropdowns** (edit/deactivate/delete) have no handlers.
6. **Delete confirmation** — destructive actions need a confirm dialog.

### Code quality

7. Remove dead code — `FormField.tsx` is never imported.
8. Remove unused assets — `hero.png`, `vite.svg`, `SwapOutlined.svg`, `icons.svg`.
9. Search debouncing — every keystroke dispatches to Redux; 300ms debounce is standard.
10. Extract reusable selectors — `useAppSelector((s) => s.products)` is inline everywhere; `createSelector` from reselect would memoize and be testable.
11. Error boundaries — wrap each page; one render error shouldn't white-screen the app.
12. Zod schemas for form validation — currently relies on Ant Design Form rules, which are weak (no email format, no price > 0).

### Scale / production

13. API layer — swap mock data for real fetches behind RTK Query.
14. Persist state — localStorage for sidebar collapsed, draft form data.
15. Server-side pagination/search for products.
16. Auth / route guards via TanStack Router loaders.
17. i18n — hardcoded English strings everywhere; extract via `i18next`.
18. Tests — zero coverage right now. Start with reducers (easiest win).
19. CI — GitHub Actions for `tsc --noEmit`, `eslint`, tests on PR.

---

## Known Bugs — Admit Proactively

Senior interviewers respect candidates who **spot their own bugs**. Open with:

> "Before we dive in — I found a few things I'd fix in round 2. The categories filter on the Send Item page doesn't actually filter (state updates but the predicate is missing one line). The logo in the sidebar uses `/src/assets/...` which breaks in prod builds. And several toolbar buttons are visual-only. Happy to walk through the fixes."

This **preempts** their critique and frames you as detail-oriented.

---

## Closing Strategy

If asked "what would you do differently from scratch?":

> "Three things.
> (1) CSS Modules (or Tailwind v4) from day one instead of inline styles — tokens shield me from magic values, but the JSX got verbose.
> (2) Write the Redux slice tests first, TDD-style — the state machine for Send Item would've caught the missing category filter.
> (3) Set up Storybook for the atoms/molecules — Figma-to-code is way faster when you can iterate on a component in isolation against the Figma frame side-by-side."

**Rehearse the "here are the bugs I already know" opener out loud.** It flips the dynamic from defensive to collaborative.
