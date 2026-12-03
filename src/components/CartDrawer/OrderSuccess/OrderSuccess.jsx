import React from "react";
import formatPrice from "../../../utils/formatPrice";
import styles from "../../storefront.module.css";

export default function OrderSuccess({ orderTotal, onClose }) {
  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <span
        style={{
          fontSize: "48px",
          color: "#2e7d32",
          display: "block",
          marginBottom: "16px",
        }}
      >
        ✓
      </span>
      <h3>Дякуємо за замовлення</h3>
      <p>До сплати: {formatPrice(orderTotal)}</p>
      <button
        className={`${styles["store-button"]} ${styles["store-button-dark"]}`}
        type="button"
        onClick={onClose}
      >
        Продовжити покупки
      </button>
    </div>
  );
}
