import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import CartDrawer from "../components/CartDrawer/CartDrawer";
import styles from "../components/storefront.module.css";

export const StoreContext = createContext(null);

export function useStorefront() {
  const value = useContext(StoreContext);
  if (!value) {
    throw new Error("useStorefront must be used within StorefrontShell");
  }
  return value;
}

export default function StorefrontShell({ children }) {
  const [cart, setCart] = useState([]);
  const [cartReady, setCartReady] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderTotal, setOrderTotal] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const savedCart = window.localStorage.getItem("superFurnCart");
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        window.localStorage.removeItem("superFurnCart");
      }
    }
    setCartReady(true);
  }, []);

  useEffect(() => {
    if (cartReady) {
      window.localStorage.setItem("superFurnCart", JSON.stringify(cart));
    }
  }, [cart, cartReady]);

  useEffect(() => {
    setCartOpen(false);
    setCheckout(false);
    setOrderPlaced(false);
  }, [location.pathname]);

  const value = useMemo(
    () => ({
      cart,
      addToCart: (product) =>
        setCart((current) =>
          current.some((item) => item.id === product.id)
            ? current
            : [...current, product],
        ),
      removeFromCart: (id) =>
        setCart((current) => current.filter((item) => item.id !== id)),
      openCart: () => {
        setOrderPlaced(false);
        setCartOpen(true);
      },
    }),
    [cart],
  );

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  async function submitOrder(event) {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const orderData = {
      orderNumber: `SF-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().split("T")[0],
      total,
      status: "В обробці",
      customer: {
        name: formData.get("name") || "Клієнт",
        phone: formData.get("phone") || "",
        address: formData.get("address") || "",
      },
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
      })),
    };

    try {
      await axios.post("http://localhost:3001/orders", orderData);
    } catch {
      await new Promise((res) => setTimeout(res, 500));
    }

    setOrderTotal(total);
    setCart([]);
    setCheckout(false);
    setOrderPlaced(true);
    setIsSubmitting(false);
  }

  return (
    <StoreContext.Provider value={value}>
      <div className={styles.storefront}>
        <Header />
        <main>{children}</main>
        <Footer />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => {
            setCartOpen(false);
            setCheckout(false);
          }}
          cart={cart}
          onRemoveFromCart={value.removeFromCart}
          total={total}
          checkout={checkout}
          setCheckout={setCheckout}
          orderPlaced={orderPlaced}
          orderTotal={orderTotal}
          onCloseOrderPlaced={() => {
            setCartOpen(false);
            setOrderPlaced(false);
          }}
          submitOrder={submitOrder}
          isSubmitting={isSubmitting}
        />
      </div>
    </StoreContext.Provider>
  );
}
