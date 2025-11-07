// src/redux/slices/categoryProducts/thunks.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Загружаем товары конкретной категории
export const fetchCategoryProducts = createAsyncThunk(
  "categoryProducts/fetchCategoryProducts",
  async (categoryId, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `http://localhost:3333/categories/${categoryId}/products`
      );
      // сервер должен возвращать массив товаров для этой категории
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
