import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { RestaurantCard } from "./RestaurentCard.js";
import Shimmer from "./Shimmer.js";
import Notice from "./Notice.js";
import { QUICK_FILTERS, SORTS } from "./config.js";
import { filterData, topCuisines } from "./utils/helper.js";
import useOnline from "./utils/useOnline.js";
import useRestaurants from "./utils/useRestaurants.js";
import usePageTitle from "./utils/usePageTitle.js";

const chip = (active) =>
  `px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
    active ? "bg-orange-500 border-orange-500 text-white" : "bg-white border-gray-300 text-gray-700 hover:border-orange-400"
  }`;

const Body = () => {
  usePageTitle("");
  const isOnline = useOnline();
  const { data, error, loading, retry } = useRestaurants();

  // Search, filters and sort live in the URL, so Back keeps them.
  const [params, setParams] = useSearchParams();
  const search = params.get("q") || "";
  const cuisine = params.get("cuisine") || "";
  const active = (params.get("filters") || "").split(",").filter(Boolean);
  const sort = SORTS.find((s) => s.id === params.get("sort")) || SORTS[0];

  const set = (key, value) =>
    setParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value) next.set(key, value);
      else next.delete(key);
      return next;
    }, { replace: true });

  const toggleFilter = (id) =>
    set("filters", (active.includes(id) ? active.filter((f) => f !== id) : [...active, id]).join(","));

  const restaurants = data?.restaurants || [];
  const cuisines = useMemo(() => topCuisines(restaurants), [restaurants]);

  const visible = useMemo(() => {
    let list = filterData(search, restaurants);
    if (cuisine) list = list.filter((r) => r.cuisines.some((c) => c.toLowerCase() === cuisine.toLowerCase()));
    for (const f of QUICK_FILTERS) if (active.includes(f.id)) list = list.filter(f.test);
    return [...list].sort(sort.compare);
  }, [restaurants, search, cuisine, active.join(","), sort]);

  if (!isOnline) {
    return <Notice title="You're offline" text="Check your internet connection and the restaurants will load again." />;
  }
  if (loading) return <Shimmer />;
  if (error) {
    return <Notice title="Restaurants couldn't be loaded" text={error} action={<button className="btn-primary" onClick={retry}>Try again</button>} />;
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-6">
      <section className="flex flex-col gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Restaurants near you</h1>
          <p className="text-sm text-gray-500 mt-1">
            {data.source === "live"
              ? "Live from Swiggy · Surat"
              : `Swiggy didn't respond, so this is a saved list from ${data.savedAt}.`}
          </p>
        </div>

        <form className="flex max-w-xl" role="search" onSubmit={(e) => e.preventDefault()}>
          <input
            className="flex-1 border border-gray-300 rounded-l-full px-5 py-3 focus:outline-none focus:border-orange-500"
            value={search}
            placeholder="Search for a restaurant or cuisine"
            aria-label="Search for a restaurant or cuisine"
            onChange={(e) => set("q", e.target.value)}
          />
          <button type="submit" className="bg-orange-500 hover:bg-orange-600 text-white px-5 rounded-r-full" aria-label="Search">
            <FaSearch />
          </button>
        </form>

        <div className="flex flex-wrap gap-2" aria-label="Cuisines">
          {cuisines.map((c) => (
            <button key={c} className={chip(cuisine === c)} aria-pressed={cuisine === c} onClick={() => set("cuisine", cuisine === c ? "" : c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {QUICK_FILTERS.map((f) => (
            <button key={f.id} className={chip(active.includes(f.id))} aria-pressed={active.includes(f.id)} onClick={() => toggleFilter(f.id)}>
              {f.label}
            </button>
          ))}
          <label className="ml-auto flex items-center gap-2 text-sm text-gray-600">
            Sort by
            <select
              className="border border-gray-300 rounded-full px-3 py-2 bg-white"
              value={sort.id}
              onChange={(e) => set("sort", e.target.value === "relevance" ? "" : e.target.value)}
            >
              {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
          </label>
        </div>
        <p className="text-sm text-gray-500" aria-live="polite">{visible.length} of {restaurants.length} restaurants</p>
      </section>

      {visible.length === 0 ? (
        <Notice
          title="No restaurants match"
          text="Try another name or cuisine, or remove a filter."
          action={<button className="btn-primary" onClick={() => setParams({}, { replace: true })}>Clear all</button>}
        />
      ) : (
        <ul className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((r) => (
            <li key={r.id} className="min-w-0">
              <Link to={`/restaurant/${r.id}`} className="block h-full rounded-2xl focus-visible:outline-orange-500">
                <RestaurantCard {...r} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default Body;
