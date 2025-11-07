//src/App.jsx
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import Breadcrumbs from "./components/Breadcrumbs/Breadcrumbs";

import { HomePage } from "./pages/HomePage/HomePage";
import Categories from "./pages/Categories/Categories";
import AllProducts from "./pages/AllProducts/AllProducts";
import CategoryProducts from "./pages/CategoryProducts/CategoryProducts";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Breadcrumbs />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/categories/:id" element={<CategoryProducts />} />
        <Route path="/products/all" element={<AllProducts />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
