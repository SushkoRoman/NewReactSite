import React from "react";
import styles from "../storefront.module.css";

export default function Footer() {
  return (
    <footer className={styles["store-footer"]} id="contacts">
      <div className={styles["store-footer-inner"]}>
        <div>
          <h2>SuperFurn</h2>
          <p>Твій комфорт в наших руках.</p>
        </div>
        <div>
          <h3>Контакти</h3>
          <p>+38 (099) 123-45-67</p>
          <p>romansushko17@gmail.com</p>
        </div>
        <div>
          <h3>Адреса</h3>
          <p>Болехівці, Дрогобицький район, Львівська область</p>
        </div>
      </div>
      <div className={styles["store-footer-bottom"]}>SuperFurn</div>
    </footer>
  );
}
