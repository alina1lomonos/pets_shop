import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../assets/logo.svg";
import basket from "../../assets/basket.svg";
import styles from "./Header.module.css";

export const Header = () => {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, i) => sum + i.quantity, 0)
  );
  const navData = [
    { name: "Main Page", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: "All Products", path: "/products/all" },
    { name: "All Sales", path: "/sale" },
  ];
  return (
    <header className="container">
      <div className={styles.header}>
        <NavLink to="/">
          <img src={logo} alt="logo" />
        </NavLink>

        <nav className={styles.navigation}>
          {navData.map((el) => (
            <NavLink
              key={el.path}
              style={({ isActive }) => ({
                color: isActive ? "#0D50FF" : "#000",
              })}
              to={el.path}
            >
              {el.name}
            </NavLink>
          ))}
        </nav>

        <Link to="/cart" className={styles.relative}>
          <img src={basket} alt="backet" />
          {cartCount > 0 && (
            <span className={styles.full_backet}>{cartCount}</span>
          )}
        </Link>
      </div>
    </header>
  );
};
