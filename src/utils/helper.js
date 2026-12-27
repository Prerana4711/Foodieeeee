/** Restaurants whose name, cuisines or area match the search text. */
export function filterData(search, restaurants) {
  const q = search.trim().toLowerCase();
  if (!q) return restaurants;
  return restaurants.filter(
    (r) =>
      r.name.toLowerCase().includes(q) ||
      r.area.toLowerCase().includes(q) ||
      r.cuisines.some((c) => c.toLowerCase().includes(q))
  );
}

export const rupees = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** The most common cuisines, for the cuisine chips. */
export const topCuisines = (restaurants, limit = 8) => {
  const counts = new Map();
  for (const r of restaurants) {
    for (const c of r.cuisines) {
      const key = c.trim().replace(/^\w/, (ch) => ch.toUpperCase());
      counts.set(key, (counts.get(key) || 0) + 1);
    }
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([c]) => c);
};
