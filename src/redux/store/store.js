import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../slices/cartSlice";
import categoriesReducer from "../slices/categoriesSlice";
import productsReducer from "../slices/productsSlice";
import saleReducer from "../slices/saleSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    categories: categoriesReducer,
    products: productsReducer,
    sale: saleReducer,
  },
});
