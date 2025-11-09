import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import styles from "./Sale.module.css";
import { Link, useLocation } from "react-router-dom";

import { ProductCard } from "../../components/ProductCard/ProductCard";
import { fetchAllProducts } from "../../store/productsSlice";

export const Sale = () => {
  const dispatch = useDispatch();
  const { products, status, error } = useSelector((state) => state.products);

  const location = useLocation();
  const path = location.pathname;

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);
  const discounted = products.filter((p) => p.discont_price);

  const [sortType, setSortType] = useState("default");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const filteredProducts = discounted
    .filter((p) => {
      const actualPrice = Number(p.discont_price ?? p.price);
      const min = minPrice === "" ? 0 : Number(minPrice);
      const max = maxPrice === "" ? Infinity : Number(maxPrice);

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
        {path === "/sale" && (
          <>
            <span className={styles.divider}></span>
            <span className={styles.active}>All sales</span>
          </>
        )}
      </div>
      <h1>Discounted items</h1>

      {status === "loading" && <p>Loading discounted items...</p>}
      {status === "failed" && (
        <p style={{ color: "red", marginBottom: "1rem" }}>
          Error: {error || "Failed to load discounted items"}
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
