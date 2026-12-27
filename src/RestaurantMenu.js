import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaStar } from "react-icons/fa";
import { IMAGE_URL, ITEM_IMAGE_URL } from "./config";
import AddButton from "./AddButton";
import Notice from "./Notice";
import useRestaurant from "./utils/useRestaurant";
import usePageTitle from "./utils/usePageTitle";
import { rupees } from "./utils/helper";
import { selectCount, selectSubtotal } from "./utils/cartSlice";

const VegMark = ({ veg }) => (
  <span
    className={`inline-flex items-center justify-center w-4 h-4 border-2 rounded-sm ${veg ? "border-green-600" : "border-red-600"}`}
    title={veg ? "Veg" : "Non-veg"}
  >
    <span className={`w-2 h-2 rounded-full ${veg ? "bg-green-600" : "bg-red-600"}`} />
    <span className="sr-only">{veg ? "Veg" : "Non-veg"}</span>
  </span>
);

const MenuItem = ({ item, restaurant }) => (
  <li className="flex justify-between gap-4 py-6 border-b border-gray-200 last:border-0">
    <div className="min-w-0">
      <VegMark veg={item.veg} />
      <h3 className="font-semibold text-gray-800 text-lg mt-1">{item.name}</h3>
      <p className="font-medium text-gray-700">{rupees(item.price)}</p>
      {item.rating && (
        <p className="text-sm text-green-700 flex items-center gap-1 mt-1"><FaStar aria-hidden="true" /> {item.rating}</p>
      )}
      {item.description && <p className="text-sm text-gray-500 mt-2 line-clamp-2">{item.description}</p>}
    </div>
    {item.imageId ? (
      <div className="relative shrink-0 w-32 flex flex-col items-center">
        <img className="w-32 h-28 object-cover rounded-xl" src={ITEM_IMAGE_URL + item.imageId} alt={item.name} loading="lazy" />
        <div className="-mt-5">
          <AddButton restaurant={restaurant} item={item} />
        </div>
      </div>
    ) : (
      <div className="shrink-0 self-center">
        <AddButton restaurant={restaurant} item={item} />
      </div>
    )}
  </li>
);

const Section = ({ section, restaurant, open, onToggle }) => (
  <section className="border-b-8 border-gray-100">
    <h2>
      <button className="w-full flex justify-between items-center py-4 text-left font-bold text-lg text-gray-800" aria-expanded={open} onClick={onToggle}>
        {section.title} ({section.items.length})
        <span aria-hidden="true">{open ? "▲" : "▼"}</span>
      </button>
    </h2>
    {open && (
      <ul>
        {section.items.map((item) => <MenuItem key={item.id} item={item} restaurant={restaurant} />)}
      </ul>
    )}
  </section>
);

const RestaurantMenu = () => {
  const { id } = useParams();
  const { data, error, notFound, loading, retry } = useRestaurant(id);
  // First section open by default; open/close the rest (an accordion).
  const [openIndex, setOpenIndex] = useState(0);
  const count = useSelector(selectCount);
  const subtotal = useSelector(selectSubtotal);
  const cartRestaurant = useSelector((store) => store.cart.restaurant);
  usePageTitle(data?.restaurant?.name || "Menu");
  const navigate = useNavigate();
  const location = useLocation();
  // Came from the list: go back to it (keeps search and filters). Otherwise: home.
  const goBack = () => (location.key !== "default" ? navigate(-1) : navigate("/"));

  if (loading) {
    return <div className="max-w-3xl mx-auto px-4 py-10 animate-pulse"><div className="h-40 bg-gray-200 rounded-2xl" /></div>;
  }
  if (notFound) {
    return <Notice title="Restaurant not found" text="It may have closed or the link is wrong." action={<Link className="btn-primary" to="/">See all restaurants</Link>} />;
  }
  if (error) {
    return <Notice title="This menu couldn't be loaded" text={error} action={<button className="btn-primary" onClick={retry}>Try again</button>} />;
  }

  const { restaurant, sections, source } = data;
  return (
    <main className="max-w-3xl mx-auto px-4 py-6 pb-28">
      <button type="button" onClick={goBack} className="text-sm text-orange-600 hover:underline">← All restaurants</button>

      <header className="mt-3 flex gap-4 items-center bg-white rounded-2xl shadow-md p-4">
        {restaurant.imageId && (
          <img className="w-28 h-28 object-cover rounded-xl" src={IMAGE_URL + restaurant.imageId} alt={`Food from ${restaurant.name}`} />
        )}
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-gray-800">{restaurant.name}</h1>
          <p className="text-sm text-gray-500">{restaurant.cuisines.join(", ")}</p>
          <p className="flex flex-wrap items-center gap-2 text-sm font-semibold text-gray-700 mt-2">
            {restaurant.rating && (
              <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-1.5 py-0.5">
                <FaStar className="text-xs" aria-hidden="true" /> {restaurant.rating}
                {restaurant.ratingCount && <span className="font-normal">({restaurant.ratingCount})</span>}
              </span>
            )}
            {[restaurant.eta, restaurant.costForTwo, restaurant.area].filter(Boolean).map((t) => <span key={t}>· {t}</span>)}
          </p>
          {restaurant.offer && <p className="text-sm text-orange-600 font-semibold mt-1">🏷️ {restaurant.offer}</p>}
        </div>
      </header>

      {source === "sample" && (
        <p className="mt-4 text-sm bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-3 text-gray-700">
          Swiggy didn't share this restaurant's menu just now, so this is a <strong>sample menu</strong> based on its cuisines.
        </p>
      )}

      <div className="mt-4">
        {sections.map((section, i) => (
          <Section
            key={section.title + i}
            section={section}
            restaurant={restaurant}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          />
        ))}
      </div>

      {count > 0 && cartRestaurant?.id === restaurant.id && (
        <Link
          to="/cart"
          className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[min(92vw,40rem)] flex justify-between items-center bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl px-5 py-4 shadow-2xl"
        >
          <span>{count} item{count > 1 ? "s" : ""} · {rupees(subtotal)}</span>
          <span>View cart →</span>
        </Link>
      )}
    </main>
  );
};

export default RestaurantMenu;
