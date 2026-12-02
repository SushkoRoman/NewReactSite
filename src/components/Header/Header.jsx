import React from "react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../Logo/Logo";
import { useStorefront } from "../../layouts/StorefrontShell";
import styles from "../storefront.module.css";

export default function Header() {
  const { cart, openCart } = useStorefront();
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const savedUser = localStorage.getItem("superFurnUser") || "Роман Сушко";

  return (
    <header className={styles["store-header"]}>
      <div className={styles["store-header-inner"]}>
        <Logo />
        <nav className={styles["store-nav"]} aria-label="Основна навігація">
          <Link className={pathname === "/" ? styles.active : ""} to="/">
            Головна
          </Link>
          <Link
            className={pathname === "/catalog" ? styles.active : ""}
            to="/catalog"
          >
            Каталог
          </Link>
          <Link
            className={pathname === "/inspiration" ? styles.active : ""}
            to="/inspiration"
          >
            Ідеї для дому
          </Link>
          <Link to={isHome ? "#contacts" : "/#contacts"}>Контакти</Link>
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
          <Link className={styles["store-account"]} to="/profile">
            {savedUser}
          </Link>
        </div>
      </div>
    </header>
  );
}
