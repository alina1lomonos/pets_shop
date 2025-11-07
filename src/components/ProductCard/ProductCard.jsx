import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../../redux/slices/product/thunks";

function ProductCard({ productId }) {
  const dispatch = useDispatch();
  const { product, status, error } = useSelector((state) => state.product);

  useEffect(() => {
    if (productId) {
      dispatch(getProduct(productId));
    }
  }, [dispatch, productId]);

  if (status === "loading") return <div>Загрузка...</div>;
  if (status === "error") return <div>Ошибка: {error}</div>;
  if (!product) return <div>Товар не найден.</div>;

  // Проверяем, есть ли скидка
  const hasDiscount =
    product.discont_price !== null && product.discont_price < product.price;

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "10px",
        padding: "16px",
        maxWidth: "300px",
      }}
    >
      <img
        src={`http://localhost:3333${product.image}`}
        alt={product.title}
        style={{ width: "100%", borderRadius: "10px" }}
      />

      <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>{product.title}</h2>
      <p style={{ fontSize: "14px", color: "#666" }}>{product.description}</p>

      {hasDiscount ? (
        <div>
          <p style={{ textDecoration: "line-through", color: "#999" }}>
            {product.price} ₴
          </p>
          <p
            style={{
              color: "red",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            {product.discont_price} ₴
          </p>
        </div>
      ) : (
        <p
          style={{
            color: "#222",
            fontWeight: "bold",
            fontSize: "18px",
          }}
        >
          {product.price} ₴
        </p>
      )}
    </div>
  );
}

export default ProductCard;
