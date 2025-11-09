import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCategories } from "../../redux/slices/categoriesSlice";
import { fetchAllProducts } from "../../redux/slices/productsSlice";
import { Link, useNavigate } from "react-router-dom";
import styles from "./HomePage.module.css";
import { Button } from "../../components/Button/Button";
import { CategoryCard } from "../../components/CategoryCard/CategoryCard";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { SaleForm } from "../../components/SaleForm/SaleForm";

export const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    categories,
    status: catStatus,
    error: catError,
  } = useSelector((state) => state.categories);
  const {
    products,
    status: prodStatus,
    error: prodError,
  } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(getCategories());
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const discounted = products.filter((p) => p.discont_price);

  return (
    <div className={styles.main}>
      <section className={styles.banner}>
        <h1>
          Amazing Discounts <br /> on Pets Products!
        </h1>
        <Link to="/sale">
          <Button name={"Check out"} />
        </Link>
      </section>

      {/* Категории */}
      <section className={styles.container}>
        <div className={styles.header}>
          <h2>Sale</h2>
          <span className={styles.divider}></span>
          <button
            className={styles.categoriesButton}
            onClick={() => navigate("/sale")}
          >
            All categories
          </button>
        </div>
        {catStatus === "loading" && <p>Loading categories...</p>}
        {catStatus === "failed" && (
          <p style={{ color: "red" }}>Error: {catError}</p>
        )}

        <div className={styles.grid}>
          {categories.slice(0, 4).map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Скидочный баннер */}
      <section className={styles.container}>
        <SaleForm />
      </section>

      {/* Скидочные товары */}
      <section className={styles.container}>
        <div className={styles.header}>
          <h2>Sale</h2>
          <span className={styles.divider}></span>
          <button
            className={styles.categoriesButton}
            onClick={() => navigate("/sale")}
          >
            All sales
          </button>
        </div>
        {prodStatus === "loading" && <p>Loading products...</p>}
        {prodStatus === "failed" && (
          <p style={{ color: "red" }}>Error: {prodError}</p>
        )}
        <div className={styles.grid}>
          {discounted.slice(0, 4).map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
