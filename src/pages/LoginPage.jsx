import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, register, error, loading } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = isRegister
      ? await register(email, password, name)
      : await login(email, password);
    if (ok) {
      navigate("/profile");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f8f7f4",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "8px",
          border: "1px solid #dedbd4",
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <Link
          to="/"
          style={{
            color: "#666",
            textDecoration: "none",
            fontSize: "14px",
            display: "block",
            marginBottom: "20px",
          }}
        >
          ← На головну
        </Link>
        <h1
          style={{ fontSize: "24px", marginBottom: "24px", color: "#1e272e" }}
        >
          {isRegister ? "Реєстрація" : "Вхід в акаунт"}
        </h1>

        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", flexDirection: "column", gap: "16px" }}
        >
          {isRegister && (
            <label
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                fontSize: "14px",
                color: "#666",
              }}
            >
              Ім'я
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Роман Сушко"
                required
                minLength={2}
                pattern="^[А-Яа-яІіЇїЄєҐґA-Za-z\s'-]{2,}$"
                title="Ім'я має містити лише літери (мінімум 2 символи)"
                style={{
                  padding: "12px",
                  border: "1px solid #dedbd4",
                  borderRadius: "4px",
                  outline: "none",
                }}
              />
            </label>
          )}

          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              fontSize: "14px",
              color: "#666",
            }}
          >
            Електронна пошта
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="mail@example.com"
              required
              style={{
                padding: "12px",
                border: "1px solid #dedbd4",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </label>
          <label
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              fontSize: "14px",
              color: "#666",
            }}
          >
            Пароль
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Мінімум 6 символів"
              minLength={6}
              title="Пароль має містити щонайменше 6 символів"
              required
              style={{
                padding: "12px",
                border: "1px solid #dedbd4",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </label>

          {error && (
            <p style={{ color: "#e74c3c", fontSize: "14px", margin: 0 }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: "8px",
              padding: "12px",
              background: "#1e272e",
              color: "#fff",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {loading
              ? "Зачекайте..."
              : isRegister
                ? "Зареєструватися"
                : "Увійти"}
          </button>
        </form>

        <button
          type="button"
          onClick={() => setIsRegister((prev) => !prev)}
          style={{
            marginTop: "16px",
            background: "none",
            border: "none",
            color: "#666",
            fontSize: "14px",
            cursor: "pointer",
            padding: 0,
            textDecoration: "underline",
          }}
        >
          {isRegister
            ? "Вже є акаунт? Увійти"
            : "Немає акаунта? Зареєструватися"}
        </button>
      </div>
    </div>
  );
}
