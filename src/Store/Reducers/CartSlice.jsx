import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [], // Each item: { id, name, price, qty, image }
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Add item to cart
    cartAddItem: (state, action) => {
      const product = action.payload;
      const existingItem = state.items.find((item) => item.id === product.id);

      if (existingItem) {
        existingItem.qty += 1;
      } else {
        state.items.push({ ...product, qty: 1 });
      }
    },

    // Remove specific item from cart
    cartRemoveItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },

    // Increase quantity of a specific item
    increaseQty: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (item) {
        item.qty += 1;
      }
    },

    // Decrease quantity of a specific item or remove if qty becomes 0
    decreaseQty: (state, action) => {
      const item = state.items.find((item) => item.id === action.payload);
      if (!item) return;

      if (item.qty > 1) {
        item.qty -= 1;
      } else {
        state.items = state.items.filter((i) => i.id !== action.payload);
      }
    },

    // Clear all items from the cart
    cancelAll: (state) => {
      state.items = [];
    },
  },
});

export const {
  cartAddItem,
  cartRemoveItem,
  increaseQty,
  decreaseQty,
  cancelAll,
} = cartSlice.actions;

export default cartSlice.reducer;
