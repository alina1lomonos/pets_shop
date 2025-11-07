import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductById } from "../../features/products/productsSlice";
import { addToCart } from "../../features/cart/cartSlice";
import { useParams } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import styles from "./ProductPage.module.css";

export default function ProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { current, status, error } = useSelector((s) => s.products);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (status === "loading" || !current)
    return <p className={styles.loading}>Loading product...</p>;
  if (status === "failed")
    return <p className={styles.error}>Error: {error}</p>;

  const p = current;
  const price = p.discont_price ?? p.price;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.left}>
          <img
            src={`http://localhost:3333${p.image}`}
            alt={p.title}
            className={styles.image}
          />
        </div>

        <div className={styles.right}>
          <h1 className={styles.title}>{p.title}</h1>
          <p className={styles.desc}>{p.description}</p>

          <div className={styles.priceRow}>
            <div className={styles.price}>${price}</div>
            {p.discont_price && <div className={styles.old}>${p.price}</div>}
          </div>

          <button
            className={styles.addBtn}
            onClick={() => dispatch(addToCart({ ...p, price }))}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
