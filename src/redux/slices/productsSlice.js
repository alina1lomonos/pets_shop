import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getAllProducts,
  getCategoryProducts,
  getProductById,
  getCategoryById,
} from "../../api/api";

export const fetchAllProducts = createAsyncThunk(
  "products/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const res = await getAllProducts();
      return res.data;
    } catch (error) {
      console.error("Ошибка при загрузке всех продуктов:", error);
      return rejectWithValue(error.response?.data || "Ошибка сервера");
    }
  }
);

export const fetchCategoryProducts = createAsyncThunk(
  "products/fetchByCategory",
  async (id, { rejectWithValue }) => {
    try {
      const res = await getCategoryProducts(id);
      return res.data;
    } catch (error) {
      console.error("Ошибка при загрузке категории:", error);
      return rejectWithValue(
        error.response?.data || "Ошибка при загрузке категории"
      );
    }
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchById",
  async (id, { rejectWithValue }) => {
    try {
      const resProduct = await getProductById(id);
      const product = resProduct.data[0];

      const resCategory = await getCategoryById(product.categoryId);
      const category = resCategory.data;

      return { product, category };
    } catch (error) {
      return rejectWithValue(
        error.response?.data || "Ошибка при загрузке продукта"
      );
    }
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    products: [],
    productsByCategory: [],
    currentCategory: null,
    product: null,
    status: "idle",
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchAllProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.products = action.payload;
      })
      .addCase(fetchAllProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchCategoryProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.productsByCategory = action.payload.data;
        state.currentCategory = action.payload.category;
      })
      .addCase(fetchCategoryProducts.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.product = action.payload.product;
        state.currentCategory = action.payload.category;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload;
      });
  },
});

export default productsSlice.reducer;
