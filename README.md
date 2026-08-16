# Week 8, Day 2 Assignment: Pagination & Infinite Scroll

Express + Prisma paginated products API, plus a React client with classic page controls and IntersectionObserver infinite scroll. Bonus: sort, category filter, and name search.

## Project structure

```text
week-8-day-2-assignment/
├── server/                 # Express + Prisma (SQLite)
│   ├── index.js            # GET /api/products (+ /api/categories)
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── seed.js         # 55 Kenyan-flavoured products
│   └── .env.example
├── client/                 # Vite + React
│   └── src/
│       ├── pages/ProductsPage.jsx
│       ├── pages/InfiniteScrollPage.jsx
│       └── components/Pagination.jsx
└── screenshots/
│   ├── paginated-product-list.png
│   ├── sort-and-category-filter.png
│   └── infinite-scroll.png
└── README.md
```

## Setup

### Backend

```bash
cd server
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run seed
npm run dev
```

API: `http://localhost:5001`

### Frontend

```bash
cd client
npm install
npm run dev
```

App: `http://localhost:5173`

- `/` — paginated product list  
- `/products/scroll` — infinite scroll view  

## Features

### Task 1 — Paginated API

`GET /api/products?page=1&limit=10`

- Validates `page >= 1` and `1 <= limit <= 100`
- `skip = (page - 1) * limit`
- `findMany` + `count` via `Promise.all`
- Orders by `createdAt` desc by default
- Returns `{ data, metadata }` with `page`, `limit`, `total`, `totalPages`, `hasNext`, `hasPrev`
- Out-of-range pages return `data: []` with correct metadata

### Task 2 — React pagination

- Fetches page 1 on mount
- Product list shows name, price (KES), category
- Previous / numbered pages (up to 5) / Next
- “Page X of Y” and “Showing Z of N total products”
- Current page highlighted; loading state while fetching

### Task 3 — Infinite scroll

- Route: `/products/scroll`
- Sentinel + `IntersectionObserver` loads the next page when visible
- Appends results; shows “Loading more…” / “You have reached the end.”
- `loadingRef` blocks duplicate in-flight fetches

### Sort & filter

Query params: `sort`, `order`, `category`, `search`

Examples:

```bash
curl "http://localhost:5001/api/products?sort=price&order=asc"
curl "http://localhost:5001/api/products?category=Beverages"
curl "http://localhost:5001/api/products?search=Tea"
```

Changing sort/filter/search on the UI resets to page 1.

## Manual curl checks

```bash
curl "http://localhost:5001/api/products"
curl "http://localhost:5001/api/products?page=2&limit=5"
curl "http://localhost:5001/api/products?page=100&limit=10"
```

## Screenshots

Captures in [`screenshots/`](./screenshots/) showing the main UI features:

### Paginated product list

[`screenshots/paginated-product-list.png`](./screenshots/paginated-product-list.png) — classic pagination view with the product list (name, KES price, category, description), plus sort / category / search controls and a link to the infinite-scroll page.

![Paginated product list](./screenshots/paginated-product-list.png)

### Sort and category filter (bonus)

[`screenshots/sort-and-category-filter.png`](./screenshots/sort-and-category-filter.png) — server-side filtering and sorting: category set to **Meat**, sort set to **Price: High to Low**, so only matching products appear with correct ordering.

![Sort and category filter](./screenshots/sort-and-category-filter.png)

### Infinite scroll

[`screenshots/infinite-scroll.png`](./screenshots/infinite-scroll.png) — `/products/scroll` view where products append as you scroll, powered by `IntersectionObserver` (no page-number controls).

![Infinite scroll](./screenshots/infinite-scroll.png)

