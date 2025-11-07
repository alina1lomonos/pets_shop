import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Оформление заявки на купон
export const sendSaleRequest = createAsyncThunk(
  "sale/sendSaleRequest",
  async (formData, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        "http://localhost:3333/sale/send",
        formData
      );
      return response.data; // например { message: "Coupon sent!" }
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);
