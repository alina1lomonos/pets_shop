import { createSlice } from "@reduxjs/toolkit";
import { getProduct } from "./thunks";

const initialState = {
  product: null,
  status: "idle", // idle, loading, success, error
  error: null,
};

export const productSlice = createSlice({
  name: "product",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProduct.pending, (state) => {
        state.status = "loading";
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.status = "success";
        state.product = action.payload; // сохраняем продукт
      })
      .addCase(getProduct.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload;
      });
  },
});

export default productSlice.reducer;
