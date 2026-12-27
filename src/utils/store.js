import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice";

const KEY = "foodiee.cart";

// The cart survives a page refresh.
const loadCart = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Array.isArray(saved.items) ? saved : undefined;
  } catch {
    return undefined;
  }
};

const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: loadCart() ? { cart: loadCart() } : undefined,
});

store.subscribe(() => {
  try {
    localStorage.setItem(KEY, JSON.stringify(store.getState().cart));
  } catch {
    // Storage full or blocked: the cart still works until the tab closes.
  }
});

export default store;
