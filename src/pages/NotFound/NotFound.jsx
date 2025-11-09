import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";
import { Button } from "../../components/UI/Button";
import image from "../../assets/404.png";
export const NotFound = () => {
  return (
    <section className="container">
      <div className={styles.notfound}>
        <img src={image} alt="" />
        <h2>Page Not Found</h2>
        <p>
          We’re sorry, the page you requested could not be found. Please go back
          to the homepage.
        </p>
        <Link to="/">
          {" "}
          <Button name={"Go Home"} />
        </Link>
      </div>
    </section>
  );
};
