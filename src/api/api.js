import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3333",
});

export const getAllCategories = () => API.get("/categories/all");
export const getCategoryProducts = (id) => API.get(`/categories/${id}`);
export const getAllProducts = () => API.get("/products/all");
export const getProductById = (id) => API.get(`/products/${id}`);
export const getCategoryById = (id) => API.get(`/categories/${id}`);

export const sendDiscountForm = (formData) => API.post("/sale/send", formData);
export const sendOrder = (orderData) => API.post("/order/send", orderData);

export default API;
