import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../redux/slices/categories/categoriesSlice";
import { Link } from "react-router-dom";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import styles from "./Categories.module.css";

export default function Categories() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((s) => s.categories);

  useEffect(() => {
    if (status === "idle") dispatch(fetchCategories());
  }, [dispatch, status]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h2>Categories</h2>

        {status === "loading" && <p>Loading categories...</p>}
        {status === "failed" && <p className={styles.error}>Error: {error}</p>}

        <div className={styles.grid}>
          {(list || []).map((cat) => (
            <Link
              key={cat.id}
              to={`http://localhost:3333/categories/${cat.id}`}
              className={styles.card}
            >
              <div className={styles.imgWrap}>
                <img
                  src={`http://localhost:3333${cat.image}`}
                  alt={cat.title}
                />
                <h3 className={styles.name}>{cat.title}</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
