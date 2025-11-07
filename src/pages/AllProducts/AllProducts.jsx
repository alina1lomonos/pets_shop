import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAllProducts } from "../../redux/slices/allProducts/thunks";
import ProductCard from "../../components/ProductCard/ProductCard";
import styles from "./AllProducts.module.css";

export default function AllProducts() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.allProducts);

  useEffect(() => {
    if (status === "idle") dispatch(fetchAllProducts());
  }, [dispatch, status]);

  if (status === "loading") return <p>Загрузка товаров...</p>;
  if (status === "error") return <p>Ошибка: {error}</p>;

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>All Products</h1>
      <div className={styles.grid}>
        {list.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
