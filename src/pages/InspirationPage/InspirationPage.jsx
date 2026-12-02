import React from "react";
import styles from "../../components/storefront.module.css";

const ideas = [
  {
    id: 1,
    title: "Скандинавський мінімалізм",
    description:
      "Світлі тони, натуральне дерево та максимум вільного простору.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=900&q=80",
  },
  {
    id: 2,
    title: "Теплий лофт",
    description: "Гармонія металу, теплого текстилю та акцентного освітлення.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=900&q=80",
  },
  {
    id: 3,
    title: "Сучасна класика",
    description: "Стримані силуети та преміальні оксамитові акценти.",
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&q=80",
  },
  {
    id: 4,
    title: "Затишна спальня",
    description: "Комфортні текстури та спокійні природні кольори.",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=80",
  },
];

export default function InspirationPage() {
  return (
    <section className={styles["store-inspiration"]}>
      <div className={styles["inspiration-heading"]}>
        <span>ІДЕЇ ДЛЯ ДОМУ</span>
        <h2>Натхнення для твого простору</h2>
      </div>
      <div className={styles["inspiration-grid"]}>
        {ideas.map((idea) => (
          <article className={styles["inspiration-card"]} key={idea.id}>
            <img src={idea.image} alt={idea.title} loading="lazy" />
            <div className={styles["inspiration-content"]}>
              <h3>{idea.title}</h3>
              <p>{idea.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export { InspirationPage as StoreInspiration };
