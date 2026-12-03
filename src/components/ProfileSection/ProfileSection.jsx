import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks";
import styles from "../storefront.module.css";

const defaultProfileSettings = {
  phone: "+38 (067) 123-45-67",
  address: "м. Львів, Відділення Нової Пошти №1",
  payment: "cod",
  orderUpdates: true,
};

const paymentMethods = [
  {
    id: "cod",
    title: "Оплата при отриманні",
    description: "Готівкою або карткою у відділенні чи кур'єру.",
  },
  {
    id: "card",
    title: "Карткою кур'єру",
    description: "Оплата через термінал під час доставки.",
  },
  {
    id: "invoice",
    title: "За рахунком",
    description: "Для юридичних осіб. Рахунок надсилаємо на email.",
  },
];

export default function ProfileSection() {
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
