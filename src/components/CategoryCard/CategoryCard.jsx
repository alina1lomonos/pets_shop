import { Link } from "react-router-dom";
import styles from "./CategoryCard.module.css";

export const CategoryCard = ({ category }) => {
  return (
    <Link key={category.id} to={`/categories/${category.id}`}>
      <img
        src={`http://localhost:3333${category.image}`}
        alt={category.title}
        className={styles.image}
      />
      <h3 className={styles.h3}>{category.title}</h3>
    </Link>
  );
};
