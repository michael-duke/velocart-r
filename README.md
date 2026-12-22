# Velocart

An e-commerce storefront application built with React, Vite, Tailwind CSS, and a lightweight Express backend.

## Features

- **Product Catalog (`/`)**: Browse products with star ratings, pricing, and quick add-to-cart controls.
- **Checkout (`/checkout`)**: Review cart items, adjust quantities, choose delivery options, and view itemized payment summaries.
- **Orders (`/orders`)**: View placed orders with item details and order summaries.
- **Order Tracking (`/tracking`)**: Track shipment progress and delivery status for ordered items.

## Tech Stack

- **Frontend**: React 19, React Router 7, Vite 8
- **Styling & UI**: Tailwind CSS v4, Radix UI, shadcn, Lucide React, Day.js
- **Backend**: Express 5 (`backend/server.js`) serving product data at `/api/v1/products`
- **Tooling**: ESLint, Prettier (`prettier-plugin-tailwindcss`)

## Getting Started

### Prerequisites

- Node.js (v20+ recommended for `--watch` and JSON import attributes)
- npm

### Installation

```bash
npm install
```

### Running Locally

Start the Express API server (runs on `http://localhost:3000`):

```bash
npm run server
```

In a separate terminal, start the Vite development server:

```bash
npm run dev
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run server` | Start the Express backend with file watching (`backend/server.js`) |
| `npm run build` | Build the production bundle to `dist/` |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
├── backend/
│   └── server.js          # Express API server (/api/v1/products)
├── public/                # Static assets and product images
├── src/
│   ├── components/        # UI, product, checkout, orders, and tracking components
│   ├── context/           # Cart and Product React contexts/providers
│   ├── data/              # Product catalog and delivery options JSON
│   ├── layouts/           # MainLayout and CheckoutLayout
│   ├── pages/             # HomePage, CheckoutPage, OrdersPage, TrackingPage
│   ├── utils/             # Date, currency, delivery option, and progress helpers
│   ├── App.jsx            # Application routes
│   └── main.jsx           # Entry point
├── netlify.toml           # SPA redirect rules for Netlify
└── vite.config.js         # Vite configuration with @ alias
```
