import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Асинхронный запрос к серверу
export const getProduct = createAsyncThunk(
  "product/getProduct",
  async (productId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `http://localhost:3333/products/${productId}`
      );
      return response.data; // возвращаем сам продукт
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
