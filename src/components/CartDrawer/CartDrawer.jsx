import React from "react";
import CartItemList from "./CartItemList/CartItemList";
import CheckoutForm from "./CheckoutForm/CheckoutForm";
import OrderSuccess from "./OrderSuccess/OrderSuccess";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onRemoveFromCart,
  total,
  checkout,
  setCheckout,
  orderPlaced,
  orderTotal,
  onCloseOrderPlaced,
  submitOrder,
  isSubmitting,
}) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        justifyContent: "flex-end",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "420px",
          maxWidth: "100%",
          background: "#fff",
          height: "100%",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          boxShadow: "-4px 0 24px rgba(0,0,0,0.15)",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ fontSize: "20px", margin: 0, fontFamily: "serif" }}>
            {checkout
              ? "Оформлення замовлення"
              : orderPlaced
                ? "Замовлення"
                : "Ваш кошик"}
          </h2>
          <button
            style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
            }}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {orderPlaced ? (
          <OrderSuccess orderTotal={orderTotal} onClose={onCloseOrderPlaced} />
        ) : checkout ? (
          <CheckoutForm
            onSubmit={submitOrder}
            total={total}
            isSubmitting={isSubmitting}
            onBackToCart={() => setCheckout(false)}
          />
        ) : (
          <CartItemList
            cart={cart}
            onRemove={onRemoveFromCart}
            total={total}
            onGoToCheckout={() => setCheckout(true)}
            onClose={onClose}
          />
        )}
      </div>
    </div>
  );
}
