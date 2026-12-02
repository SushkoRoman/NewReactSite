import styles from "./storefront.module.css";
import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useProducts, useAuth } from "../hooks";
import axios from "axios";
import CategoryFilter from "./CategoryFilter/CategoryFilter";
import ProductCard from "./ProductCard/ProductCard";

const products = [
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

import {
  StoreContext,
  useStorefront,
  default as StorefrontShell,
} from "../layouts/StorefrontShell";

export {
  default as StorefrontShell,
  useStorefront,
  StoreContext,
} from "../layouts/StorefrontShell";
export { default as Header, default as StoreHeader } from "./Header/Header";
export { default as Footer, default as StoreFooter } from "./Footer/Footer";
export {
  default as HeroBanner,
  default as StoreHero,
} from "./HeroBanner/HeroBanner";
export {
  default as FeaturesSection,
  default as StoreFeatures,
} from "./FeaturesSection/FeaturesSection";

export function StoreCatalog() {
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
  const itemsList = fetchedProducts.length > 0 ? fetchedProducts : products;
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

export function StoreInspiration() {
  const ideas = [
    {
      title: "Теплий мінімалізм",
      category: "Вітальня",
      image: products[1].image,
    },
    {
      title: "Природна рівновага",
      category: "Матеріали",
      image: products[3].image,
    },
    { title: "М’яке світло", category: "Деталі", image: products[2].image },
  ];
  return (
    <div className={styles["inspiration-page"]}>
      <section className={styles["inspiration-intro"]}>
        <span className={styles["store-eyebrow"]}>SUPERFURN JOURNAL</span>
        <h1>Ідеї для дому</h1>
        <p>Дім складається з деталей. Знайди ті, що близькі тобі.</p>
      </section>
      <section className={styles["inspiration-grid"]}>
        {ideas.map((idea, index) => (
          <article
            className={`${styles["inspiration-card"]} ${styles[`inspiration-card-${index + 1}`] || ""}`}
            key={idea.title}
          >
            <img src={idea.image} alt="" />
            <div>
              <span>{idea.category}</span>
              <h2>{idea.title}</h2>
              <Link to="/catalog">
                Переглянути каталог <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
      </section>
      <div className={styles["inspiration-back"]}>
        <Link to="/catalog">
          До каталогу <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </div>
  );
}

const defaultProfileSettings = {
  phone: "+38 (099) 123-45-67",
  address: "Болехівці, Львівська область",
  payment: "cash",
  orderUpdates: true,
};

const paymentMethods = [
  {
    id: "cash",
    title: "Готівкою при отриманні",
    description: "Розрахунок з кур'єром після перевірки товару.",
  },
  {
    id: "card-courier",
    title: "Карткою кур'єру",
    description: "Оплата через термінал під час доставки.",
  },
  {
    id: "invoice",
    title: "За рахунком",
    description: "Для юридичних осіб. Рахунок надсилаємо на email.",
  },
];

export function StoreProfile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const email = user || "romansushko17@gmail.com";
  const displayName = user ? user.split("@")[0] : "Роман Сушко";
  const storageKey = `superFurnProfile:${email}`;

  const [settings, setSettings] = useState(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      return raw
        ? { ...defaultProfileSettings, ...JSON.parse(raw) }
        : defaultProfileSettings;
    } catch {
      return defaultProfileSettings;
    }
  });

  const [saved, setSaved] = useState(false);

  function update(patch) {
    setSettings((current) => ({ ...current, ...patch }));
    setSaved(false);
  }

  function save(event) {
    event.preventDefault();

    window.localStorage.setItem(storageKey, JSON.stringify(settings));
    setSaved(true);
  }

  return (
    <div
      className={styles["profile-page"]}
      style={{
        maxWidth: "1000px",
        margin: "40px auto",
        padding: "0 20px",
        background: "#fff",
      }}
    >
      <section
        className={styles["profile-intro"]}
        style={{ marginBottom: "32px" }}
      >
        <span className={styles["store-eyebrow"]}>ОСОБИСТИЙ КАБІНЕТ</span>
        <h1 style={{ fontSize: "32px", fontFamily: "serif" }}>Профіль</h1>
        <p style={{ color: "#666" }}>
          Контакти, доставка та спосіб оплати в одному місці.
        </p>
      </section>
      <div
        className={styles["profile-layout"]}
        style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "32px" }}
      >
        <aside
          className={styles["profile-card"]}
          style={{
            padding: "24px",
            border: "1px solid #dedbd4",
            borderRadius: "8px",
            background: "#fff",
            textAlign: "center",
            height: "fit-content",
          }}
        >
          <span
            className={styles["profile-avatar"]}
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              background: "#c49f60",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: "bold",
              margin: "0 auto 16px auto",
            }}
          >
            {displayName.charAt(0).toUpperCase()}
          </span>
          <h2 style={{ fontSize: "20px", margin: "0 0 8px 0" }}>
            {displayName}
          </h2>
          <p style={{ color: "#666", fontSize: "14px", margin: "0 0 24px 0" }}>
            {email}
          </p>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/");
            }}
            style={{
              display: "block",
              width: "100%",
              textAlign: "center",
              padding: "10px 16px",
              background: "#1c272e",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "500",
              fontSize: "14px",
            }}
          >
            Вийти з акаунта
          </button>
        </aside>
        <form
          className={styles["profile-form"]}
          onSubmit={save}
          style={{ display: "flex", flexDirection: "column", gap: "24px" }}
        >
          <fieldset
            style={{
              border: "1px solid #dedbd4",
              padding: "20px",
              borderRadius: "8px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              background: "#fff",
            }}
          >
            <legend style={{ fontWeight: "bold", padding: "0 8px" }}>
              Контакти та доставка
            </legend>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "14px",
              }}
            >
              Номер телефону
              <input
                type="tel"
                value={settings.phone}
                onChange={(event) => update({ phone: event.target.value })}
                style={{
                  padding: "10px",
                  border: "1px solid #dedbd4",
                  borderRadius: "4px",
                  background: "#fff",
                }}
              />
            </label>
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                fontSize: "14px",
              }}
            >
              Адреса доставки
              <input
                value={settings.address}
                onChange={(event) => update({ address: event.target.value })}
                style={{
                  padding: "10px",
                  border: "1px solid #dedbd4",
                  borderRadius: "4px",
                  background: "#fff",
                }}
              />
            </label>
          </fieldset>
          <fieldset
            style={{
              border: "1px solid #dedbd4",
              padding: "20px",
              borderRadius: "8px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
              background: "#fff",
            }}
          >
            <legend style={{ fontWeight: "bold", padding: "0 8px" }}>
              Спосіб оплати
            </legend>
            {paymentMethods.map((method) => (
              <label
                key={method.id}
                style={{
                  display: "flex",
                  gap: "12px",
                  alignItems: "flex-start",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  checked={settings.payment === method.id}
                  onChange={() => update({ payment: method.id })}
                  style={{ marginTop: "4px" }}
                />
                <span>
                  <strong style={{ display: "block", fontSize: "14px" }}>
                    {method.title}
                  </strong>
                  <small style={{ color: "#666", fontSize: "12px" }}>
                    {method.description}
                  </small>
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset
            style={{
              border: "1px solid #dedbd4",
              padding: "20px",
              borderRadius: "8px",
              background: "#fff",
            }}
          >
            <legend style={{ fontWeight: "bold", padding: "0 8px" }}>
              Сповіщення
            </legend>
            <label
              style={{
                display: "flex",
                gap: "10px",
                alignItems: "center",
                fontSize: "14px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                checked={settings.orderUpdates}
                onChange={(event) =>
                  update({ orderUpdates: event.target.checked })
                }
              />
              Надсилати статус замовлення на email
            </label>
          </fieldset>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p style={{ color: "#2e7d32", fontSize: "14px", margin: 0 }}>
              {saved ? "Зміни збережено на цьому пристрої." : ""}
            </p>
            <button
              type="submit"
              disabled={false}
              style={{
                padding: "10px 20px",
                background: "#1c272e",
                color: "#fff",
                border: "none",
                borderRadius: "4px",
                cursor: "pointer",
                fontWeight: "bold",
                fontSize: "14px",
              }}
            >
              Зберегти зміни
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function formatPrice(price) {
  return `${price.toLocaleString("uk-UA")} ₴`;
}
