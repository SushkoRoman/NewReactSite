import React from "react";
import styles from "../storefront.module.css";

export default function FeaturesSection() {
  return (
    <section className={styles["store-features"]} aria-label="Переваги">
      <div>
        <span>01</span>
        <h2>Швидка доставка</h2>
        <p>Доставимо за 24 години</p>
      </div>
      <div>
        <span>02</span>
        <h2>Преміум якість</h2>
        <p>Натуральне дерево та сталь</p>
      </div>
      <div>
        <span>03</span>
        <h2>Підтримка 24/7</h2>
        <p>Завжди на зв'язку</p>
      </div>
    </section>
  );
}
