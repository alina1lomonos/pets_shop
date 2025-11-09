import React from "react";
import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../store/cartSlice";
import xIcon from "../../assets/ic_x.svg";
import styles from "./CartItem.module.css";

export const CartItem = ({ item, onClick }) => {
  const dispatch = useDispatch();

  return (
    <div className={styles.item} onClick={onClick}>
      <img
        className={styles.img}
        src={`http://localhost:3333${item.image}`}
        alt={item.title}
      />
      <div className={styles.info}>
        <div className={styles.top}>
          <h4>{item.title}</h4>
          <button
            onClick={(e) => {
              e.stopPropagation();
              dispatch(removeFromCart(item.id));
            }}
          >
            <img src={xIcon} alt="Remove" />
          </button>
        </div>
        <div className={styles.bottom}>
          <div className={styles.quantityControl}>
            <button
              className={styles.quantityBtn}
              onClick={(e) => {
                e.stopPropagation();
                dispatch(decreaseQuantity(item.id));
              }}
            >
              -
            </button>
            <div
              className={styles.quantity}
              onClick={(e) => {
                e.stopPropagation();
              }}
            >
              {item.quantity}
            </div>
            <button
              className={styles.quantityBtn}
              onClick={(e) => {
                e.stopPropagation();
                dispatch(increaseQuantity(item.id));
              }}
            >
              +
            </button>
          </div>

          <div className={styles.prices}>
            <p className={styles.discountPrice}>
              ${((item.discont_price ?? item.price) * item.quantity).toFixed(2)}
            </p>
            {item.discont_price && (
              <p className={styles.originalPrice}>
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
