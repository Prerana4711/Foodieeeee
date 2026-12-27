import { FaStar } from "react-icons/fa";
import { IMAGE_URL } from "./config.js";

export const RestaurantCard = ({ name, imageId, cuisines, rating, eta, costForTwo, area, offer, veg }) => (
  <article className="h-full bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
    <div className="relative">
      {imageId ? (
        <img
          className="h-40 w-full object-cover"
          src={IMAGE_URL + imageId}
          alt={`Food from ${name}`}
          loading="lazy"
          width="660"
          height="320"
        />
      ) : (
        <div className="h-40 w-full bg-yellow-100 flex items-center justify-center text-5xl" aria-hidden="true">🍽️</div>
      )}
      {offer && (
        <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent text-white font-extrabold text-lg px-3 pt-6 pb-2">
          {offer}
        </span>
      )}
    </div>
    <div className="p-4">
      <h2 className="font-bold text-lg text-gray-800 truncate" title={name}>{name}</h2>
      <p className="flex items-center gap-2 text-sm font-semibold text-gray-700 mt-1">
        {rating && (
          <span className="inline-flex items-center gap-1 bg-green-600 text-white rounded px-1.5 py-0.5">
            <FaStar className="text-xs" aria-hidden="true" /> {rating}
          </span>
        )}
        {eta && <span>{eta}</span>}
        {veg && <span className="text-green-700">· Pure Veg</span>}
      </p>
      <p className="text-sm text-gray-500 mt-1 truncate" title={cuisines.join(", ")}>{cuisines.join(", ")}</p>
      <p className="text-sm text-gray-500 truncate">{[area, costForTwo].filter(Boolean).join(" · ")}</p>
    </div>
  </article>
);

export default RestaurantCard;
