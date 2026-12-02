import React from "react";
import formatPrice from "../../utils/formatPrice";
import styles from "../storefront.module.css";

export default function ProductCard({ product, inCart, onAddToCart }) {
  return (
    <article className={styles["store-product"]}>
      <div className={styles["product-image-wrap"]}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <span className={styles["product-category"]}>{product.category}</span>
      </div>
      <div className={styles["product-info"]}>
        <div>
          <h3>{product.title}</h3>
          <p>{formatPrice(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => onAddToCart(product)}
          title={inCart ? "У кошику" : "Додати в кошик"}
        >
          {inCart ? "✓" : "+"}
        </button>
      </div>
    </article>
  );
}
