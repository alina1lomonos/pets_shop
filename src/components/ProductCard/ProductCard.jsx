import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      })
    );
  };

  return (
    <Link key={product.id} to={`/products/${product.id}`}>
      <div className={styles.card}>
        <img
          src={`http://localhost:3333${product.image}`}
          alt={product.title}
          className={styles.image}
        />
        <div className={styles.card_content}>
          <h3>{product.title}</h3>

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
              <p className={styles.discont_price}>${product.price}</p>
            )}
          </div>
        </div>

        <button className={styles.addToCart} onClick={handleAddToCart}>
          Add to Cart
        </button>
      </div>
    </Link>
  );
};
