import React from "react";
import styles from "./Button.module.css";
export const Button = ({ name }) => {
  return <button className={styles.button}>{name}</button>;
};
