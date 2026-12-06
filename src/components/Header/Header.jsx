import React from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../Logo/Logo";
import { useStorefront } from "../../layouts/StorefrontShell";
import { useAuth } from "../../hooks";
import styles from "../storefront.module.css";

export default function Header() {
  const { cart, openCart } = useStorefront();
  const { user } = useAuth();
  const { pathname, hash } = useLocation();
  const isContacts = hash === "#contacts";

  const scrollToContacts = () => {
    const el = document.getElementById("contacts");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className={styles["store-header"]}>
      <div className={styles["store-header-inner"]}>
        <Logo />
        <nav className={styles["store-nav"]} aria-label="Основна навігація">
          <Link
            className={pathname === "/" && !isContacts ? styles.active : ""}
            to="/"
          >
            Головна
          </Link>
          <Link
            className={
              pathname === "/catalog" && !isContacts ? styles.active : ""
            }
            to="/catalog"
          >
            Каталог
          </Link>
          <Link
            className={
              pathname === "/inspiration" && !isContacts ? styles.active : ""
            }
            to="/inspiration"
          >
            Ідеї для дому
          </Link>
          <Link
            className={isContacts ? styles.active : ""}
            to="#contacts"
            onClick={scrollToContacts}
          >
            Контакти
          </Link>
        </nav>
        <div className={styles["store-header-actions"]}>
          <button
            className={styles["store-cart-trigger"]}
            type="button"
            onClick={openCart}
            aria-label={`Ваш кошик, ${cart.length} товарів`}
          >
            Кошик <span>{cart.length}</span>
          </button>
          <Link
            className={styles["store-account"]}
            to={user ? "/profile" : "/sign-in"}
          >
            {user || "Увійти"}
          </Link>
        </div>
      </div>
    </header>
  );
}
