import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem, selectQuantity } from "./utils/cartSlice";

/** "Add" button that turns into a − 1 + stepper once the dish is in the cart. */
const AddButton = ({ restaurant, item }) => {
  const dispatch = useDispatch();
  const quantity = useSelector(selectQuantity(item.id));
  const cartRestaurant = useSelector((store) => store.cart.restaurant);

  const add = () => {
    // The cart holds one restaurant at a time, like real delivery apps.
    if (cartRestaurant && cartRestaurant.id !== restaurant.id) {
      const ok = window.confirm(
        `Your cart has dishes from ${cartRestaurant.name}. Start a new cart with ${restaurant.name}?`
      );
      if (!ok) return;
    }
    dispatch(addItem({
      restaurant: { id: restaurant.id, name: restaurant.name, eta: restaurant.eta },
      item: { id: item.id, name: item.name, price: item.price, veg: item.veg, imageId: item.imageId },
    }));
  };

  if (!quantity) {
    return (
      <button className="w-24 py-2 rounded-lg border border-green-600 bg-white text-green-700 font-bold shadow hover:bg-green-50" onClick={add}>
        ADD
      </button>
    );
  }
  return (
    <div className="w-24 flex items-center justify-between rounded-lg border border-green-600 bg-white text-green-700 font-bold shadow">
      <button className="px-3 py-2" aria-label={`Remove one ${item.name}`} onClick={() => dispatch(removeItem(item.id))}>−</button>
      <span aria-live="polite">{quantity}</span>
      <button className="px-3 py-2" aria-label={`Add one more ${item.name}`} onClick={add}>+</button>
    </div>
  );
};

export default AddButton;
