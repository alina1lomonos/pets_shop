import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/api";

export const sendSaleForm = createAsyncThunk("sale/sendForm", async (data) => {
  const res = await API.post("/sale/send", data);
  return res.data;
});

const saleSlice = createSlice({
  name: "sale",
  initialState: { status: "idle", message: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(sendSaleForm.pending, (state) => {
        state.status = "loading";
      })
      .addCase(sendSaleForm.fulfilled, (state) => {
        state.status = "success";
        state.message = "Форма успешно отправлена!";
      })
      .addCase(sendSaleForm.rejected, (state) => {
        state.status = "failed";
        state.message = "Ошибка при отправке формы.";
      });
  },
});

export default saleSlice.reducer;
