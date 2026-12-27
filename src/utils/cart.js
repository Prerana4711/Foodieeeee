import { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import FoodItem from "./foodItem";
import { clearCart, selectSubtotal } from "./cartSlice";
import { DELIVERY_FEE, FREE_DELIVERY_ABOVE, TAX_RATE } from "../config";
import { rupees } from "./helper";
import usePageTitle from "./usePageTitle";

const Row = ({ label, value, strong }) => (
  <div className={`flex justify-between ${strong ? "font-bold text-gray-800 text-lg pt-3 border-t" : "text-gray-600"}`}>
    <span>{label}</span>
    <span>{value}</span>
  </div>
);

const Cart = () => {
  usePageTitle("Cart");
  const dispatch = useDispatch();
  const { items, restaurant } = useSelector((store) => store.cart);
  const subtotal = useSelector(selectSubtotal);
  const [order, setOrder] = useState(null);

  const delivery = subtotal >= FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
  const taxes = Math.round(subtotal * TAX_RATE);
  const total = subtotal + delivery + taxes;

  // Demo checkout: no payment and nothing is sent anywhere.
  const placeOrder = () => {
    setOrder({
      number: `FD${Date.now().toString().slice(-6)}`,
      restaurant: restaurant.name,
      eta: restaurant.eta,
      total,
      count: items.reduce((n, i) => n + i.quantity, 0),
    });
    dispatch(clearCart());
    window.scrollTo({ top: 0 });
  };

  if (order) {
    return (
      <main className="max-w-xl mx-auto px-4 py-12 text-center">
        <p className="text-6xl" aria-hidden="true">🎉</p>
        <h1 className="text-3xl font-bold text-gray-800 mt-4">Order placed!</h1>
        <p className="text-gray-600 mt-2">
          Order <strong>#{order.number}</strong> from <strong>{order.restaurant}</strong>: {order.count} item{order.count > 1 ? "s" : ""}, {rupees(order.total)}.
          {order.eta && <> Estimated delivery in {order.eta}.</>}
        </p>
        <p className="text-sm text-gray-500 mt-4 bg-yellow-50 border border-yellow-200 rounded-xl px-4 py-3">
          This is a portfolio demo, so no real order was placed and nothing was charged.
        </p>
        <Link className="btn-primary inline-block mt-6" to="/">Order something else</Link>
      </main>
    );
  }

  if (!items.length) {
    return (
      <main className="max-w-xl mx-auto px-4 py-16 text-center">
        <p className="text-6xl" aria-hidden="true">🛒</p>
        <h1 className="text-2xl font-bold text-gray-800 mt-4">Your cart is empty</h1>
        <p className="text-gray-600 mt-2">Add some dishes from a restaurant and they'll show up here.</p>
        <Link className="btn-primary inline-block mt-6" to="/">Browse restaurants</Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-6 grid gap-6 md:grid-cols-[1fr_20rem] items-start">
      <section className="bg-white rounded-2xl shadow-md p-5">
        <div className="flex justify-between items-start gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Your cart</h1>
            <p className="text-gray-500">
              From <Link className="text-orange-600 hover:underline" to={`/restaurant/${restaurant.id}`}>{restaurant.name}</Link>
            </p>
          </div>
          <button className="text-sm text-red-600 hover:underline" onClick={() => dispatch(clearCart())}>Clear cart</button>
        </div>
        <ul className="mt-4">
          {items.map((item) => <FoodItem key={item.id} item={item} restaurant={restaurant} />)}
        </ul>
      </section>

      <aside className="bg-white rounded-2xl shadow-md p-5 space-y-2 md:sticky md:top-24">
        <h2 className="font-bold text-gray-800 text-lg mb-2">Bill details</h2>
        <Row label="Item total" value={rupees(subtotal)} />
        <Row label="Delivery fee" value={delivery ? rupees(delivery) : "Free"} />
        <Row label="Taxes (5%)" value={rupees(taxes)} />
        <Row label="To pay" value={rupees(total)} strong />
        {delivery > 0 && (
          <p className="text-xs text-gray-500">Add {rupees(FREE_DELIVERY_ABOVE - subtotal)} more for free delivery.</p>
        )}
        <button className="btn-primary w-full mt-3" onClick={placeOrder}>Place order</button>
        <p className="text-xs text-gray-500 text-center">Demo checkout: nothing is charged.</p>
      </aside>
    </main>
  );
};

export default Cart;
