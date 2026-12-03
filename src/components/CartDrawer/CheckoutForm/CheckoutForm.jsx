import React from "react";
import formatPrice from "../../../utils/formatPrice";
import styles from "../../storefront.module.css";

export default function CheckoutForm({
  onSubmit,
  total,
  isSubmitting,
  onBackToCart,
}) {
  return (
    <form className={styles["store-checkout"]} onSubmit={onSubmit}>
      <label>
        Ім'я та Прізвище
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Номер телефону
        <input name="phone" type="tel" autoComplete="tel" required />
      </label>
      <label>
        Місто та відділення НП / Адреса
        <input name="address" autoComplete="street-address" required />
      </label>
      <div className={styles["checkout-total"]}>
        <span>Разом</span>
        <strong>{formatPrice(total)}</strong>
      </div>
      <p className={styles["checkout-note"]}>Оплата при отриманні</p>
      <button
        className={`${styles["store-button"]} ${styles["store-button-dark"]}`}
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Оформлення..." : "Підтвердити замовлення"}
      </button>
      <button
        className={styles["text-button"]}
        type="button"
        onClick={onBackToCart}
      >
        Повернутися до кошика
      </button>
    </form>
  );
}
