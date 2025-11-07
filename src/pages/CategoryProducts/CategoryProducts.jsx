// src/pages/CategoryProducts/CategoryProducts.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { fetchCategoryProducts } from "../../redux/slices/categoryProducts/thunks";
import { fetchCategories } from "../../redux/slices/categories/thunks";
import ProductCard from "../../components/ProductCard/ProductCard";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import styles from "./CategoryProducts.module.css";

export default function CategoryProducts() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products, status, error } = useSelector(
    (state) => state.categoryProducts
  );
  const { list: categories } = useSelector((state) => state.categories);

  useEffect(() => {
    if (id) dispatch(fetchCategoryProducts(id));
    dispatch(fetchCategories());
  }, [dispatch, id]);

  const category = categories.find((c) => String(c.id) === String(id));

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          {category ? category.title : `Category ${id}`}
        </h1>

        {status === "loading" && <p>Загрузка товаров...</p>}
        {status === "error" && <p>Ошибка: {error}</p>}

        <div className={styles.grid}>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </div>
  );
}
