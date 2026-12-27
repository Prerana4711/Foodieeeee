# Foodiee 🍕

A food ordering app: browse restaurants near you, explore their menus, and build an order.

**Live demo:** https://foodieeeee-ten.vercel.app/ · Built by [Prerana Gupta](https://portfoliodec2026.vercel.app/)

## Features
- Restaurants from Swiggy's public listings (Surat), with photos, ratings, delivery time, cost for two and offers
- Search by restaurant, cuisine or area
- Cuisine chips and quick filters (Ratings 4.5+, Pure Veg, Under 20 mins, Offers), plus sorting; all kept in the URL
- Menu page with collapsible sections, veg/non-veg marks and an ADD → − 1 + stepper
- Dish search, a Veg-only switch and section shortcuts in a sticky bar on the menu page
- Cart with Redux Toolkit: quantities, one restaurant at a time, bill with delivery fee and taxes, saved across refreshes
- Demo checkout with an order confirmation (no payment, nothing is sent)
- Loading shimmer, offline notice, error/empty/404 states, lazy-loaded Mart page
- Responsive, keyboard-accessible layout

## Tech
React 18 · Redux Toolkit · React Router 6 · Tailwind CSS · Parcel · Vercel serverless functions

## How the data works
Swiggy doesn't let other websites call its API from the browser (no CORS), which is why
this app used to need a CORS browser extension. Now the browser only talks to this
app's own `/api/restaurants` and `/api/menu` routes, which run on Vercel (Mumbai region).

Each route makes one plain request to Swiggy. When Swiggy doesn't answer normally
(it often challenges server requests, especially for menus), the app falls back to a
saved restaurant list (`src/data/restaurants.json`) and a clearly labelled sample menu
built from the restaurant's cuisines (`server/sampleMenus.js`). Responses are cached
on Vercel's CDN for 10 minutes.

## Run locally
```bash
npm install
npm run dev        # http://localhost:1234, /api routes included
```

## Deploy on Vercel
Import this repository on Vercel. `vercel.json` sets the build (`npm run build` → `dist`),
the Mumbai region and the page rewrites; no environment variables are needed.

---
A portfolio project, not affiliated with Swiggy. Orders are not real.
