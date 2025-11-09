import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../../store/cartSlice";
import { useForm } from "react-hook-form";
import axiosClient from "../../api/axiosClient";
import styles from "./Cart.module.css";
import { Button } from "../../components/UI/Button";
import { Link, useNavigate } from "react-router-dom";
import { CartItem } from "../../components/CartItem/CartItem";
import { Modal } from "../../components/Modal/Modal";
import { useState } from "react";

export const Cart = () => {
  const dispatch = useDispatch();
  const { items, total } = useSelector((state) => state.cart);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const onSubmit = async (data) => {
    try {
      await axiosClient.post("/order/send", { ...data, items });
      dispatch(clearCart());
      reset();
      setIsModalOpen(true);
    } catch (error) {
      console.error("Ошибка при оформлении заказа:", error);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    navigate("/");
  };

  if (!items.length)
    return (
      <div className="container">
        <div className={styles.Header}>
          <h2>Shopping Cart</h2>
          <span className={styles.divider}></span>
          <button
            className={styles.categoriesButton}
            onClick={() => navigate("/")}
          >
            Back to the store
          </button>
        </div>

        <p className={styles.p}>
          Looks like you have no items in your basket currently.
        </p>
        <Link to="/">
          <Button name={"Continue Shopping"} />
        </Link>
        {isModalOpen && <Modal onClose={closeModal} />}
      </div>
    );

  return (
    <section className="container">
      <div className={styles.Header}>
        <h1>Shopping Cart</h1>
        <span className={styles.divider}></span>
        <button
          className={styles.categoriesButton}
          onClick={() => navigate("/")}
        >
          Back to the store
        </button>
      </div>
      <div className={styles.cart}>
        <div>
          {items.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onClick={() => navigate(`/products/${item.id}`)}
            />
          ))}
        </div>

        <div className={styles.order_details}>
          <div>
            <h3>Order details</h3>
            <p className={styles.order_details_p}>{items.length} items</p>
            <div className={styles.price}>
              <p className={styles.order_details_p}>Total</p>
              <h1>${total}</h1>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            <input
              placeholder="Name"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
            />
            {errors.name && (
              <p className={styles.error}>{errors.name.message}</p>
            )}

            <input
              placeholder="Phone number"
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[0-9+\-() ]{7,15}$/,
                  message: "Enter a valid phone number",
                },
              })}
            />
            {errors.phone && (
              <p className={styles.error}>{errors.phone.message}</p>
            )}

            <input
              placeholder="Email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className={styles.error}>{errors.email.message}</p>
            )}
            <button type="submit">Order</button>
          </form>
        </div>
      </div>
      {isModalOpen && <Modal onClose={closeModal} />}
    </section>
  );
};
