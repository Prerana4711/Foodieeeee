import { ITEM_IMAGE_URL } from "../config.js";
import AddButton from "../AddButton.js";
import { rupees } from "./helper.js";

/** One dish in the cart, with its quantity stepper and line total. */
const FoodItem = ({ item, restaurant }) => (
  <li className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
    {item.imageId ? (
      <img className="w-16 h-16 object-cover rounded-lg" src={ITEM_IMAGE_URL + item.imageId} alt={item.name} loading="lazy" />
    ) : (
      <div className="w-16 h-16 rounded-lg bg-yellow-50 flex items-center justify-center text-2xl" aria-hidden="true">🍽️</div>
    )}
    <div className="flex-1 min-w-0">
      <p className="font-semibold text-gray-800 truncate">{item.name}</p>
      <p className="text-sm text-gray-500">{rupees(item.price)} each</p>
    </div>
    <AddButton restaurant={restaurant} item={item} />
    <p className="w-20 text-right font-semibold text-gray-800">{rupees(item.price * item.quantity)}</p>
  </li>
);

export default FoodItem;
