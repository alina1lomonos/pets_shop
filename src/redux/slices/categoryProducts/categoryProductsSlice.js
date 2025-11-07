// src/redux/slices/categoryProducts/categoryProductsSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { fetchCategoryProducts } from "./thunks";

const initialState = {
  products: [],
  status: "idle",
  error: null,
};

export const categoryProductsSlice = createSlice({
  name: "categoryProducts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategoryProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.status = "success";
        state.products = action.payload;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});

export default categoryProductsSlice.reducer;
