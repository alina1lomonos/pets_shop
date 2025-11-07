import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import logo from "../../assets/logo.svg";
import basket from "../../assets/basket.svg";

export const Header = () => {
  const navData = [
    { name: "Main Page", path: "/" },
    { name: "Categories", path: "/categories" },
    { name: "All Products", path: "/products/all" },
    { name: "All sales", path: "/discounts" },
  ];

  return (
    <header className={styles.header}>
      <img className={styles.logo} src={logo} alt="logo" />
      <nav className={styles.nav}>
        {navData.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? styles.activeLink : styles.link
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
      <img className={styles.basket} src={basket} alt="basket" />
    </header>
  );
};
