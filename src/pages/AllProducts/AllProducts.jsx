import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "./AllProducts.module.css";
import { Link, useLocation } from "react-router-dom";

import { ProductCard } from "../../components/ProductCard/ProductCard";
import { fetchAllProducts } from "../../redux/slices/productsSlice";

export const AllProducts = () => {
  const dispatch = useDispatch();
  const { products, status, error } = useSelector((state) => state.products);

  const location = useLocation();
  const path = location.pathname;

  const [discountOnly, setDiscountOnly] = useState(false);
  const [sortType, setSortType] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  const filteredProducts = products
    .filter((p) => {
      const actualPrice = Number(p.discont_price ?? p.price);
      const min = minPrice === "" ? 0 : Number(minPrice);
      const max = maxPrice === "" ? Infinity : Number(maxPrice);

      if (discountOnly && !p.discont_price) return false;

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
        {path === "/products/all" && (
          <>
            <span className={styles.divider}></span>
            <span className={styles.active}>All products</span>
          </>
        )}
      </div>
      <h2>All products</h2>

      {status === "loading" && <p>Loading products...</p>}

      {status === "failed" && (
        <p style={{ color: "red", marginBottom: "1rem" }}>
          Error: {error || "Failed to load products"}
        </p>
      )}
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
        {filteredProducts.length > 0 ? (
          filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
        ) : (
          <p>No matching products found</p>
        )}
      </div>
    </section>
  );
};
