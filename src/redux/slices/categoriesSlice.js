import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getAllCategories } from "../../api/api";

export const getCategories = createAsyncThunk(
  "categories/getAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllCategories();
      return res.data;
    } catch (error) {
      console.error("Ошибка при получении категорий:", error);
      return rejectWithValue(
        error.response?.data?.message || "Ошибка при загрузке категорий"
      );
    }
  }
);

const categoriesSlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getCategories.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(getCategories.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.categories = action.payload;
      })
      .addCase(getCategories.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      });
  },
});

export default categoriesSlice.reducer;
