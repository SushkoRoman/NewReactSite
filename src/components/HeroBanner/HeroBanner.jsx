import React from "react";
import { Link } from "react-router-dom";
import styles from "../storefront.module.css";

export default function HeroBanner() {
  return (
    <section className={styles["store-hero"]} id="hero">
      <img
        className={styles["store-hero-image"]}
        src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=2000&q=90"
        alt=""
      />
      <div className={styles["store-hero-shade"]} />
      <div className={styles["store-hero-content"]}>
        <p className={styles["store-eyebrow"]}>SuperFurn</p>
        <h1>
          Твій дім —<br />
          твої правила
        </h1>
        <p className={styles["store-hero-copy"]}>
          Нова колекція меблів 2026. Естетика, комфорт та натуральні матеріали.
        </p>
        <Link
          className={`${styles["store-button"]} ${styles["store-button-gold"]}`}
          to="/catalog"
        >
          Переглянути каталог <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <span className={styles["hero-side-note"]}>2026 · HOME COLLECTION</span>
    </section>
  );
}
