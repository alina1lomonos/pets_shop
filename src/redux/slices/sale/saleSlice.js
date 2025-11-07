import { createSlice } from "@reduxjs/toolkit";
import { sendSaleRequest } from "./thunks";

const initialState = {
  status: "idle", // idle | loading | success | error
  message: null,
  error: null,
};

const saleSlice = createSlice({
  name: "sale",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendSaleRequest.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.message = null;
      })
      .addCase(sendSaleRequest.fulfilled, (state, action) => {
        state.status = "success";
        state.message = action.payload?.message || "Заявка успешно отправлена!";
      })
      .addCase(sendSaleRequest.rejected, (state, action) => {
        state.status = "error";
        state.error = action.payload || "Ошибка при отправке заявки";
      });
  },
});

export default saleSlice.reducer;
