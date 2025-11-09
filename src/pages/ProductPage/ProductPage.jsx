import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchProductById } from "../../store/productsSlice";
import { addToCart } from "../../store/cartSlice";
import styles from "./Product.module.css";

export const Product = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { product, currentCategory, status, error } = useSelector(
    (state) => state.products
  );

  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (status === "loading") return <p>Loading product...</p>;
  if (status === "failed")
    return <p style={{ color: "red" }}>Error: {error}</p>;
  if (!product) return <p>Product not found</p>;

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncrease = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }));
    setQuantity(1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 5000);
  };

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
            <span className={styles.active}>
              {currentCategory.category.title}
            </span>
          </>
        )}
      </div>

      <div className={styles.productCard}>
        <div className={styles.productImages}>
          <img
            src={`http://localhost:3333${product.image}`}
            alt={product.title}
          />
          <img
            src={`http://localhost:3333${product.image}`}
            alt={product.title}
          />
          <img
            src={`http://localhost:3333${product.image}`}
            alt={product.title}
          />
        </div>
        <div className={styles.productImage}>
          <img
            src={`http://localhost:3333${product.image}`}
            alt={product.title}
          />
        </div>
        <div className={styles.productDetails}>
          <h2 className={styles.productTitle}>{product.title}</h2>

          <div className={styles.price_wrapper}>
            {product.discont_price !== null ? (
              <>
                <p className={styles.discont_price}>${product.discont_price}</p>

                <p className={styles.price_up}>
                  -
                  {(
                    ((product.price - product.discont_price) / product.price) *
                    100
                  ).toFixed(0)}
                  %
                </p>
                <p className={styles.price}>${product.price}</p>
              </>
            ) : (
              <p className={styles.discont_price}>{product.price} €</p>
            )}
          </div>
          <div className={styles.quantityCart}>
            <div className={styles.quantityControl}>
              <button
                className={styles.quantityBtn}
                onClick={handleDecrease}
                disabled={quantity <= 1}
              >
                -
              </button>
              <div className={styles.quantity}>{quantity}</div>
              <button className={styles.quantityBtn} onClick={handleIncrease}>
                +
              </button>
            </div>

            <button
              className={`${styles.addToCart} ${
                isAdded ? styles.added : styles.addToCart
              }`}
              onClick={handleAddToCart}
            >
              {isAdded ? "Added" : "Add to cart"}
            </button>
          </div>

          <div className={styles.descriptionWrapper}>
            <h3>Description</h3>
            <p
              className={`${styles.productDescription} ${
                isExpanded ? styles.expanded : ""
              }`}
            >
              {product.description}
            </p>

            {product.description.length > 100 && (
              <Link
                className={styles.readMore}
                onClick={(e) => {
                  e.preventDefault();
                  setIsExpanded((prev) => !prev);
                }}
              >
                {isExpanded ? "Hide" : "Read more"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
