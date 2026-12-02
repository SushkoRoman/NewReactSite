import React from "react";
import formatPrice from "../../../utils/formatPrice";
import styles from "../../storefront.module.css";

export default function CartItemList({
  cart,
  onRemove,
  total,
  onGoToCheckout,
  onClose,
}) {
  if (cart.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <p style={{ color: "#666" }}>Кошик порожній</p>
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

  return (
    <>
      <div
        style={{
          flex: 1,
          overflowY: "auto",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
        }}
      >
        {cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              gap: "12px",
              borderBottom: "1px solid #eee",
              paddingBottom: "12px",
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: "60px",
                height: "60px",
                objectFit: "cover",
                borderRadius: "4px",
              }}
            />
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: "14px", margin: "0 0 4px 0" }}>
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "#666",
                  margin: "0 0 8px 0",
                }}
              >
                {formatPrice(item.price)}
              </p>
              <button
                style={{
                  background: "none",
                  border: "none",
                  color: "#d9534f",
                  fontSize: "12px",
                  cursor: "pointer",
                  padding: 0,
                }}
                type="button"
                onClick={() => onRemove(item.id)}
              >
                Видалити
              </button>
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          borderTop: "1px solid #eee",
          paddingTop: "16px",
          marginTop: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "16px",
            fontSize: "16px",
          }}
        >
          <span>Разом:</span>
          <strong>{formatPrice(total)}</strong>
        </div>
        <button
          className={`${styles["store-button"]} ${styles["store-button-dark"]}`}
          type="button"
          onClick={onGoToCheckout}
        >
          Оформити замовлення
        </button>
      </div>
    </>
  );
}
