import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Асинхронный запрос к серверу
export const getProducts = createAsyncThunk(
  "products/getProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:3333/products/all");
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);
