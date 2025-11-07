//HomePage.jsx
import { Link } from "react-router-dom";
import styles from "./HomePage.module.css";
import CategorySlider from "../../components/CategorySlider/CategorySlider";
import SaleForm from "../../components/SaleForm/SaleForm";

export const HomePage = () => {
  return (
    <div className={styles.page}>
      <div className={styles.head}>
        <h1>
          Amazing Discounts <br /> on Pets Products!
        </h1>
        <Link to="/discounts">
          <button>Check out</button>
        </Link>
      </div>
      <div className={styles.categorySlider}>
        <div className={styles.title}>
          <h2>Categories</h2>
          <div className={styles.decor}></div>
          <Link to="/categories">
            <button>All categories</button>
          </Link>
        </div>
        <CategorySlider />
      </div>
      <div className={styles.saleForm}>
        <SaleForm />
      </div>
    </div>
  );
};
