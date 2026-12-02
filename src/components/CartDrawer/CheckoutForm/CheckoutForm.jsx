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
        <input
          name="name"
          autoComplete="name"
          placeholder="Роман Сушко"
          pattern="^[А-Яа-яІіЇїЄєҐґA-Za-z'-]{2,}\s+[А-Яа-яІіЇїЄєҐґA-Za-z'-]{2,}.*$"
          title="Введіть ім'я та прізвище (мінімум 2 слова літерами)"
          required
        />
      </label>
      <label>
        Номер телефону
        <input
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="0671234567"
          pattern="^\+?\d{10,13}$"
          title="Введіть номер телефону: лише цифри (10–13 цифр, можна з + на початку)"
          required
        />
      </label>
      <label>
        Місто та відділення НП / Адреса
        <input
          name="address"
          autoComplete="street-address"
          placeholder="м. Львів, Відділення НП №1"
          minLength={5}
          title="Введіть місто та адресу або номер відділення (мінімум 5 символів)"
          required
        />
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
