import { createSlice } from "@reduxjs/toolkit";
import { fetchAllProducts } from "./thunks";

const initialState = {
  list: [],
  status: "idle", // idle | loading | success | error
  error: null,
};

export const allProductsSlice = createSlice({
  name: "allProducts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.status = "success";
        state.list = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});

export default allProductsSlice.reducer;
