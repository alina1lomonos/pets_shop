import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchCategoryProducts } from "../../redux/slices/productsSlice";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import styles from "./CategoryProducts.module.css";

export const CategoryProducts = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { productsByCategory, currentCategory, status, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchCategoryProducts(id));
  }, [dispatch, id]);

  const [discountOnly, setDiscountOnly] = useState(false);
  const [sortType, setSortType] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const filteredProducts = productsByCategory
    .filter((p) => {
      const actualPrice = Number(p.discont_price ?? p.price);
      const min = minPrice === "" ? 0 : Number(minPrice);
      const max = maxPrice === "" ? Infinity : Number(maxPrice);

      // Проверяем скидку
      if (discountOnly && !p.discont_price) return false;

      // Проверяем диапазон
      if (actualPrice < min || actualPrice > max) return false;

      return true;
    })
    .sort((a, b) => {
      const priceA = Number(a.discont_price ?? a.price);
      const priceB = Number(b.discont_price ?? b.price);

      if (sortType === "priceAsc") return priceA - priceB;
      if (sortType === "priceDesc") return priceB - priceA;
      if (sortType === "newest") {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

  return (
    <section className="container">
      <div className={styles.wrapper}>
        <Link to="/" className={styles.link}>
          Main page
        </Link>
        <span className={styles.divider}></span>
        <Link to="/categories" className={styles.link}>
          Categories
        </Link>
        {currentCategory && (
          <>
            <span className={styles.divider}></span>
            <span className={styles.active}>{currentCategory.title}</span>
          </>
        )}
      </div>
      {status === "loading" && <p>Loading products...</p>}

      {status === "failed" && (
        <p style={{ color: "red", marginBottom: "1rem" }}>
          Error: {error || "Failed to load products"}
        </p>
      )}
      <div className={styles.category}>
        <h2>{currentCategory ? currentCategory.title : "Category Products"}</h2>

        <div className={styles.filters}>
          <label>
            {" "}
            Price
            <input
              type="number"
              placeholder="from"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
            <input
              type="number"
              placeholder="to"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </label>
          <label>
            {" "}
            Discounted items
            <input
              type="checkbox"
              checked={discountOnly}
              onChange={(e) => setDiscountOnly(e.target.checked)}
            />
          </label>

          <label>
            {" "}
            Sorted
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
            >
              <option value="default">default</option>
              <option value="newest">newest</option>
              <option value="priceAsc">price: low-high</option>
              <option value="priceDesc">price: high-low</option>
            </select>
          </label>
        </div>

        <div className={styles.grid}>
          {filteredProducts?.length ? (
            filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p>No products found in this category</p>
          )}
        </div>
      </div>
    </section>
  );
};
