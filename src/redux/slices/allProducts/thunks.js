import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAllProducts = createAsyncThunk(
  "allProducts/fetchAllProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get("http://localhost:3333/products/all");
      return response.data; // массив товаров
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
