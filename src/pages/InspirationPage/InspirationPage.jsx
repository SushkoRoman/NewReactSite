import React from "react";
import { Link } from "react-router-dom";
import styles from "../../components/storefront.module.css";

const ideas = [
  {
    id: 1,
    title: "Скандинавський мінімалізм",
    category: "Вітальня",
    description:
      "Світлі тони, натуральне дерево та максимум вільного простору.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
  },
  {
    id: 2,
    title: "Теплий лофт",
    category: "Освітлення",
    description: "Гармонія металу, теплого текстилю та акцентного освітлення.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80",
  },
  {
    id: 3,
    title: "Сучасна класика",
    category: "Декор",
    description: "Стримані силуети та преміальні оксамитові акценти.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80",
  },
];

export default function InspirationPage() {
  return (
    <div className={styles["inspiration-page"]}>
      <section className={styles["inspiration-intro"]}>
        <span className={styles["store-eyebrow"]}>ІДЕЇ ДЛЯ ДОМУ</span>
        <h1>Натхнення для твого простору</h1>
        <p>Добірка стильних інтер'єрних рішень для кожної кімнати.</p>
      </section>

      <div className={styles["inspiration-grid"]}>
        {ideas.map((idea, index) => (
          <article
            key={idea.id}
            className={`${styles["inspiration-card"]} ${
              index === 0 ? styles["inspiration-card-1"] : ""
            }`}
          >
            <img src={idea.image} alt={idea.title} loading="lazy" />
            <div>
              <span>{idea.category}</span>
              <h2>{idea.title}</h2>
              <Link to="/catalog">
                Дивитись у каталозі <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className={styles["inspiration-back"]}>
        <Link to="/catalog">
          <span aria-hidden="true">←</span> Повернутися до каталогу
        </Link>
      </div>
    </div>
  );
}

export { InspirationPage as StoreInspiration };
