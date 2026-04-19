# BirdBox — Frontend Assignment

A responsive admin dashboard built with React, Redux Toolkit, TanStack Router, and Ant Design.

## Features

- **Product List:** Browse, search, filter by category/status, paginate, and add products with a full table view (status badges, pagination, bulk actions).
- **Send Item:** Browse a product grid with sidebar filters (category, vendor, price range), view item details, and send a gift with recipient + address form.
- All state managed in Redux Toolkit — no backend or API required.
- Fully accessible — ARIA attributes on all interactive elements.
- Design tokens centralised in `styles/tokens.ts` — no hardcoded hex values in components.

## Tech Stack

| Tool                  | Purpose                        |
| --------------------- | ------------------------------ |
| React 19 + TypeScript | UI framework                   |
| Vite                  | Build tool                     |
| TanStack Router       | Client-side routing            |
| Redux Toolkit         | Global state management        |
| Ant Design 5          | UI component library           |
| Atomic Design         | Component architecture pattern |

## Project Structure

```
src/
  components/
    atoms/        # StatusBadge, TabPill, UploadArea, SuccessCard
    molecules/    # SearchBar, FormField, ProductTableRow, ProductCard, PriceRangeSlider
    organisms/    # Sidebar, ProductTable, ProductGrid, AddProductModal, ItemDetailsModal, SendGiftModal
    templates/    # DashboardLayout, BaseModal
    index.ts      # Barrel export — import anything via `../components`
  pages/          # ProductListPage, SendItemPage
  store/          # Redux store + slices (productSlice, sendItemSlice)
  utils/          # Mock data (mockProducts, mockStoreItems)
  types/          # Shared TypeScript interfaces
  styles/         # Global CSS + design tokens (tokens.ts)
  assets/         # Static assets (SVG icons)
  routeTree.gen.ts  # TanStack Router setup
```

## Prerequisites

- Node.js >= 18
- npm >= 9

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Other Commands

```bash
# Type check
npx tsc --noEmit

# Production build
npm run build

# Preview production build locally
npm run preview
```

## Routes

| Path            | Page         |
| --------------- | ------------ |
| `/product-list` | Product List |
| `/send-item`    | Send Item    |

## Known Issues / Limitations

- Styles are written inline throughout components. While design tokens in `styles/tokens.ts` prevent raw hardcoded values, the inline approach still makes components verbose and harder to scan.

## What I Would Improve With More Time

- **Per-component CSS files:** Move all inline styles into co-located `.module.css` files (one per component). This would keep component JSX clean and make styles easier to read, override, and test independently.
- **Unit tests:** Add unit tests for Redux slices (reducers, selectors) and key components.
