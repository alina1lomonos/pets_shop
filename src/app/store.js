// Redux Store — объединяет все срезы состояния приложения
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../redux/slices/cart/cartSlice";
import categoriesReducer from "../redux/slices/categories/categoriesSlice";
import productsReducer from "../redux/slices/products/productsSlice";
import productReducer from "../redux/slices/product/productSlice";
import categoryProductsReducer from "../redux/slices/categoryProducts/categoryProductsSlice";
import saleReducer from "../redux/slices/sale/saleSlice";
import allProductsReducer from "../redux/slices/allProducts/allProductsSlice";
/*import discountProductsReducer from "../redux/slices/discountProducts/discountProductsSlice";*/

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    categories: categoriesReducer,
    categoryProducts: categoryProductsReducer,
    products: productsReducer,
    product: productReducer,
    sale: saleReducer,
    allProducts: allProductsReducer,
    /*discountProducts: discountProductsReducer,*/
  },
});
