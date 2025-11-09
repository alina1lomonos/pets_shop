import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  total: 0,
  firstOrderDiscountApplied: false,
};

const calculateTotal = (items, discount) => {
  const total = items.reduce(
    (sum, i) => sum + (i.discont_price ?? i.price) * i.quantity,
    0
  );
  return Math.round((discount ? total * 0.95 : total) * 100) / 100;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) existing.quantity += action.payload.quantity;
      else
        state.items.push({
          ...action.payload,
          quantity: action.payload.quantity,
        });
      state.total = calculateTotal(
        state.items,
        state.firstOrderDiscountApplied
      );
    },
    applyFirstOrderDiscount: (state) => {
      state.firstOrderDiscountApplied = true;
      state.total = calculateTotal(state.items, true);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
      state.total = calculateTotal(state.items);
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) item.quantity += 1;
      state.total = calculateTotal(state.items);
    },

    decreaseQuantity: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload);
      if (item) {
        item.quantity -= 1;
        if (item.quantity <= 0) {
          state.items = state.items.filter((i) => i.id !== action.payload);
        }
      }
      state.total = calculateTotal(
        state.items,
        state.firstOrderDiscountApplied
      );
    },
    clearCart: (state) => {
      state.items = [];
      state.total = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  clearCart,
  increaseQuantity,
  decreaseQuantity,
  applyFirstOrderDiscount,
} = cartSlice.actions;
export default cartSlice.reducer;
