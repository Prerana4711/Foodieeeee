// App-wide settings. Restaurant and menu data come from our own /api routes
// (see server/swiggy.js), so the browser never calls Swiggy directly.

export const IMAGE_URL = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
export const ITEM_IMAGE_URL = "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/";

export const DELIVERY_FEE = 39;
export const FREE_DELIVERY_ABOVE = 499;
export const TAX_RATE = 0.05;

// Quick filters on the home page. Config-driven: add one here and it appears.
const minutes = (eta) => parseInt(eta, 10) || 99;
const cost = (text) => parseInt(String(text).replace(/[^\d]/g, ""), 10) || 0;

export const QUICK_FILTERS = [
  { id: "top", label: "Ratings 4.5+", test: (r) => (r.rating || 0) >= 4.5 },
  { id: "veg", label: "Pure Veg", test: (r) => r.veg },
  { id: "fast", label: "Under 20 mins", test: (r) => minutes(r.eta) <= 20 },
  { id: "offers", label: "Offers", test: (r) => Boolean(r.offer) },
];

export const SORTS = [
  { id: "relevance", label: "Relevance", compare: () => 0 },
  { id: "rating", label: "Rating", compare: (a, b) => (b.rating || 0) - (a.rating || 0) },
  { id: "time", label: "Delivery time", compare: (a, b) => minutes(a.eta) - minutes(b.eta) },
  { id: "cost", label: "Cost: low to high", compare: (a, b) => cost(a.costForTwo) - cost(b.costForTwo) },
];
