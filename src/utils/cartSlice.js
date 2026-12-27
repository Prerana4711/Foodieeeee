import { createSlice } from "@reduxjs/toolkit";

// Cart: one restaurant at a time, with a quantity per dish.
// item: { id, name, price, veg, imageId, quantity }
const empty = { restaurant: null, items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState: empty,
  reducers: {
    // payload: { restaurant: {id, name, eta}, item }
    addItem: (state, { payload }) => {
      if (state.restaurant && state.restaurant.id !== payload.restaurant.id) {
        state.items = [];
      }
      state.restaurant = payload.restaurant;
      const existing = state.items.find((i) => i.id === payload.item.id);
      if (existing) existing.quantity += 1;
      else state.items.push({ ...payload.item, quantity: 1 });
    },
    // payload: item id. Takes one away; removes the dish at zero.
    removeItem: (state, { payload }) => {
      const existing = state.items.find((i) => i.id === payload);
      if (!existing) return;
      existing.quantity -= 1;
      if (existing.quantity <= 0) state.items = state.items.filter((i) => i.id !== payload);
      if (!state.items.length) state.restaurant = null;
    },
    clearCart: () => empty,
  },
});

export default cartSlice.reducer;
export const { addItem, clearCart, removeItem } = cartSlice.actions;

export const selectCount = (store) => store.cart.items.reduce((n, i) => n + i.quantity, 0);
export const selectSubtotal = (store) => store.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
export const selectQuantity = (id) => (store) => store.cart.items.find((i) => i.id === id)?.quantity || 0;
