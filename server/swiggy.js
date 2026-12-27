// Restaurant and menu data for Foodiee, fetched on the server so the browser
// never has to call Swiggy directly (Swiggy doesn't allow that: no CORS).
//
// Each request is a single plain fetch with an honest user agent. If Swiggy
// doesn't answer with normal JSON (it often challenges servers, especially for
// menus), we don't retry or work around it: we fall back to the saved list in
// src/data/restaurants.json and to a sample menu built from the restaurant's
// cuisines. Every response says where its data came from.

const snapshot = require("../src/data/restaurants.json");
const { sampleMenu } = require("./sampleMenus");

const LAT = "21.18880";
const LNG = "72.82930";
const LIST_URL = `https://www.swiggy.com/dapi/restaurants/list/v5?lat=${LAT}&lng=${LNG}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`;
const MENU_URL = `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${LAT}&lng=${LNG}&restaurantId=`;
const HEADERS = { "User-Agent": "Foodiee-portfolio-demo/1.0", Accept: "application/json" };
const TTL = 10 * 60 * 1000;

const cache = new Map(); // key -> { at, value }
const remember = async (key, load) => {
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < TTL) return hit.value;
  const value = await load();
  cache.set(key, { at: Date.now(), value });
  return value;
};

/** One plain request. Returns parsed JSON, or null for anything unusual. */
const fetchJson = async (url) => {
  try {
    const res = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(8000) });
    if (res.status !== 200 || !(res.headers.get("content-type") || "").includes("json")) return null;
    return await res.json();
  } catch {
    return null;
  }
};

const trimRestaurant = (i) => ({
  id: String(i.id),
  name: i.name || "",
  imageId: i.cloudinaryImageId || "",
  area: i.areaName || i.locality || "",
  cuisines: Array.isArray(i.cuisines) ? i.cuisines : [],
  rating: Number(i.avgRating) || null,
  ratingCount: i.totalRatingsString || "",
  costForTwo: i.costForTwo || "",
  eta: i.sla?.slaString || "",
  veg: !!i.veg,
  offer: [i.aggregatedDiscountInfoV3?.header, i.aggregatedDiscountInfoV3?.subHeader].filter(Boolean).join(" "),
});

const parseList = (json) => {
  const seen = new Set();
  return (json?.data?.cards || [])
    .flatMap((c) => c?.card?.card?.gridElements?.infoWithStyle?.restaurants || [])
    .map((r) => r?.info)
    .filter((i) => i?.id && i?.name && !seen.has(String(i.id)) && seen.add(String(i.id)))
    .map(trimRestaurant);
};

const getRestaurants = () =>
  remember("list", async () => {
    const live = parseList(await fetchJson(LIST_URL));
    if (live.length) return { source: "live", restaurants: live };
    return { source: "backup", savedAt: snapshot.savedAt, restaurants: snapshot.restaurants };
  });

const trimItem = (info) => ({
  id: String(info.id),
  name: info.name || "",
  price: Math.round((info.price ?? info.defaultPrice ?? 0) / 100),
  veg: info.itemAttribute?.vegClassifier !== "NONVEG",
  description: info.description || "",
  imageId: info.imageId || "",
  rating: Number(info.ratings?.aggregatedRating?.rating) || null,
});

const parseMenu = (json) => {
  const cards = json?.data?.cards || [];
  const info = cards.map((c) => c?.card?.card?.info).find((i) => i?.id && i?.name);
  const groups = cards.flatMap((c) => c?.groupedCard?.cardGroupMap?.REGULAR?.cards || []).map((c) => c?.card?.card);
  const sections = [];
  for (const g of groups) {
    const blocks = g?.categories ? g.categories : [g];
    for (const b of blocks) {
      const items = (b?.itemCards || []).map((ic) => ic?.card?.info).filter((i) => i?.id && i?.name).map(trimItem);
      if (items.length) sections.push({ title: b.title || g.title || "Menu", items });
    }
  }
  return info && sections.length ? { restaurant: trimRestaurant(info), sections } : null;
};

const getMenu = (id) =>
  remember(`menu:${id}`, async () => {
    const live = parseMenu(await fetchJson(MENU_URL + encodeURIComponent(id)));
    if (live) return { source: "live", ...live };
    const { restaurants } = await getRestaurants();
    const restaurant =
      restaurants.find((r) => r.id === id) || snapshot.restaurants.find((r) => r.id === id);
    if (!restaurant) return null;
    return { source: "sample", restaurant, sections: sampleMenu(restaurant) };
  });

const json = (status, body, cache) => ({
  status,
  headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": cache },
  body: JSON.stringify(body),
});
// Browsers keep data for a minute; Vercel's CDN for 10 minutes, serving the old
// copy while it refreshes. So Swiggy sees at most a few requests an hour.
const CACHE = "public, max-age=60, s-maxage=600, stale-while-revalidate=3600";

/** GET /api/restaurants */
const restaurantsResponse = async () => json(200, await getRestaurants(), CACHE);

/** GET /api/menu?id=123 */
const menuResponse = async (id) => {
  if (!/^\d{1,10}$/.test(String(id || ""))) return json(400, { error: "A numeric restaurant id is required." }, "no-store");
  const menu = await getMenu(String(id));
  if (!menu) return json(404, { error: "We couldn't find that restaurant." }, "public, max-age=60");
  return json(200, menu, CACHE);
};

module.exports = { restaurantsResponse, menuResponse, parseList, parseMenu };
