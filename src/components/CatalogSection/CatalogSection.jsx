import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useStorefront } from "../../layouts/StorefrontShell";
import { useProducts } from "../../hooks";
import CategoryFilter from "../CategoryFilter/CategoryFilter";
import ProductCard from "../ProductCard/ProductCard";
import styles from "../storefront.module.css";

const fallbackProducts = [
  {
    id: 1,
    title: "Крісло Royal Velvet",
    price: 5600,
    image:
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
    category: "Вітальня",
  },
  {
    id: 2,
    title: "Диван Scandi Gray",
    price: 15900,
    image:
      "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=85",
    category: "Вітальня",
  },
  {
    id: 3,
    title: "Торшер Industrial",
    price: 2400,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85",
    category: "Освітлення",
  },
  {
    id: 4,
    title: "Стіл Oak Wood",
    price: 8900,
    image:
      "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=900&q=85",
    category: "Столи",
  },
  {
    id: 5,
    title: "Ліжко King Size",
    price: 22000,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85",
    category: "Спальня",
  },
  {
    id: 6,
    title: "Ваза Ceramic Art",
    price: 1200,
    image:
      "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85",
    category: "Декор",
  },
];

export default function CatalogSection() {
  const { cart, addToCart, openCart } = useStorefront();
  const { products: fetchedProducts, loading, error } = useProducts();
  const [category, setCategory] = useState("Усі меблі");

  const categories = [
    "Усі меблі",
    "Вітальня",
    "Освітлення",
    "Столи",
    "Спальня",
    "Декор",
  ];

  const itemsList =
    fetchedProducts.length > 0 ? fetchedProducts : fallbackProducts;
  const filteredProducts =
    category === "Усі меблі"
      ? itemsList
      : itemsList.filter((product) => product.category === category);

  return (
    <section className={styles["store-catalog"]} id="catalog">
      <div className={styles["catalog-topline"]}>
        <span>ВИБІР ДЛЯ ТВОГО ДОМУ</span>
        <span>01 — 06</span>
      </div>
      <div className={styles["catalog-heading"]}>
        <h2>Наші Бестселери</h2>
        <Link to="/inspiration">
          Знайти своє натхнення <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <CategoryFilter
        categories={categories}
        selectedCategory={category}
        onSelectCategory={setCategory}
      />
      {loading && (
        <p style={{ textAlign: "center", padding: "20px", color: "#666" }}>
          Завантаження каталогу...
        </p>
      )}
      {error && (
        <p style={{ textAlign: "center", padding: "20px", color: "#e74c3c" }}>
          {error}
        </p>
      )}
      <div className={styles["store-products"]}>
        {filteredProducts.map((product) => {
          const inCart = cart.some((item) => item.id === product.id);
          return (
            <ProductCard
              key={product.id}
              product={product}
              inCart={inCart}
              onAddToCart={(p) => {
                addToCart(p);
                openCart();
              }}
            />
          );
        })}
      </div>
    </section>
  );
}
