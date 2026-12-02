import React from "react";
import { Link } from "react-router-dom";
import styles from "../storefront.module.css";

export default function Logo() {
  return (
    <Link
      className={styles["store-logo"]}
      to="/"
      aria-label="SuperFurn — Головна"
    >
      <span className={styles["store-logo-mark"]}>S</span>
      <span>
        Super<span className={styles["logo-gold"]}>Furn</span>
      </span>
    </Link>
  );
}
