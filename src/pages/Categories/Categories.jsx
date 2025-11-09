import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCategories } from "../../redux/slices/categoriesSlice";

import styles from "./Categories.module.css";
import { Link, useLocation } from "react-router-dom";
import { CategoryCard } from "../../components/CategoryCard/CategoryCard";

export const Categories = () => {
  const dispatch = useDispatch();
  const { categories, status, error } = useSelector(
    (state) => state.categories
  );

  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    dispatch(getCategories());
  }, [dispatch]);

  return (
    <section className="container">
      <div className={styles.wrapper}>
        <Link to="/" className={styles.link}>
          Main page
        </Link>
        {path === "/categories" && (
          <>
            <span className={styles.divider}></span>
            <span className={styles.active}>Categories</span>
          </>
        )}
      </div>
      <h1 style={{ marginBottom: 40 }}>Categories</h1>
      {status === "loading" && <p>Loading categories...</p>}

      {status === "failed" && (
        <p style={{ color: "red", marginBottom: "1rem" }}>
          Error: {error || "Failed to load categories"}
        </p>
      )}
      <div className={styles.grid}>
        {categories.map((cat) => (
          <CategoryCard key={cat.id} category={cat} />
        ))}
      </div>
    </section>
  );
};
