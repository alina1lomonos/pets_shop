// src/components/CategorySlider/CategorySlider.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../redux/slices/categories/categoriesSlice";
import { Link } from "react-router-dom";
import styles from "./CategorySlider.module.css";

export default function CategorySlider() {
  const dispatch = useDispatch();
  const {
    list: categories,
    status,
    error,
  } = useSelector((state) => state.categories);

  const [index, setIndex] = useState(0);
  const itemsPerPage = 4;

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCategories());
    }
  }, [dispatch, status]);

  const handlePrev = () => {
    setIndex((prev) => Math.max(prev - itemsPerPage, 0));
  };

  const handleNext = () => {
    setIndex((prev) =>
      prev + itemsPerPage < categories.length ? prev + itemsPerPage : prev
    );
  };

  if (status === "loading") return <p>Loading categories...</p>;
  if (status === "failed")
    return <p className={styles.error}>Error: {error}</p>;
  if (!categories?.length) return <p>No categories available</p>;

  const visible = categories.slice(index, index + itemsPerPage);

  return (
    <div className={styles.slider}>
      <button onClick={handlePrev} disabled={index === 0}>
        ←
      </button>

      <div className={styles.grid}>
        {visible.map((cat) => (
          <Link
            key={cat.id}
            to={`http://localhost:3333/categories/${cat.id}`}
            className={styles.card}
          >
            <img
              src={`http://localhost:3333${cat.image}`}
              alt={cat.title}
              className={styles.img}
            />
            <p className={styles.title}>{cat.title}</p>
          </Link>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={index + itemsPerPage >= categories.length}
      >
        →
      </button>
    </div>
  );
}
