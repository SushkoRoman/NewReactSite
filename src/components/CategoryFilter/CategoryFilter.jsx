import React from "react";
import styles from "../storefront.module.css";

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div className={styles["catalog-filters"]} role="group">
      {categories.map((item) => (
        <button
          className={selectedCategory === item ? styles.selected : ""}
          key={item}
          type="button"
          onClick={() => onSelectCategory(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
