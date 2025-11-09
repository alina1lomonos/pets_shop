import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { applyFirstOrderDiscount } from "../../redux/slices/cartSlice";
import styles from "./SaleForm.module.css";
import pets from "../../assets/pets.png";

export const SaleForm = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const { firstOrderDiscountApplied } = useSelector((state) => state.cart);

  const onSubmit = () => {
    if (!firstOrderDiscountApplied) {
      dispatch(applyFirstOrderDiscount());
      alert(`Discount activated! Check your cart.`);
    } else {
      alert("Discount already applied to your first order.");
    }
    reset();
  };

  return (
    <section className={styles.banner}>
      <h1>5% off on the first order</h1>
      <div className={styles.content}>
        <img src={pets} alt="pets" className={styles.image} />
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <input
            type="text"
            placeholder="Name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 2,
                message: "Name must be at least 2 characters",
              },
            })}
          />
          {errors.name && <p className={styles.error}>{errors.name.message}</p>}

          <input
            type="tel"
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
            type="email"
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
          <button
            type="submit"
            disabled={firstOrderDiscountApplied}
            className={
              firstOrderDiscountApplied ? styles.buttonDisabled : styles.button
            }
          >
            {firstOrderDiscountApplied ? "Request Submitted" : "Get a discount"}
          </button>
        </form>
      </div>
    </section>
  );
};
