import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { initDatabase, getPool } from "./db.js";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const JWT_SECRET = process.env.JWT_SECRET || "superfurn_secret_key_2026";

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "SuperFurn Express + MySQL API працює",
    endpoints: [
      "GET /api/products",
      "POST /api/auth/register",
      "POST /api/auth/login",
      "GET /api/auth/me",
      "POST /api/orders",
      "GET /api/orders",
    ],
  });
});

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Необхідна авторизація" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: "Недійсний або прострочений токен" });
  }
}

app.get("/api/products", async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM products ORDER BY id ASC");
    const products = rows.map((item) => ({
      ...item,
      price: Number(item.price),
    }));
    res.json(products);
  } catch (err) {
    console.error("Помилка отримання товарів:", err);
    res.status(500).json({ message: "Помилка сервера при завантаженні товарів" });
  }
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { email, password, name } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Вкажіть email та пароль" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Некоректний формат email" });
    }
    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Пароль має містити щонайменше 6 символів" });
    }

    const pool = getPool();
    const [existing] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email],
    );
    if (existing.length > 0) {
      return res
        .status(409)
        .json({ message: "Користувач з таким email вже існує" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const displayName = name || email.split("@")[0];

    const [result] = await pool.query(
      "INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)",
      [email, passwordHash, displayName],
    );

    const user = { id: result.insertId, email, name: displayName };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: "7d" });

    res.status(201).json({ token, user });
  } catch (err) {
    console.error("Помилка реєстрації:", err);
    res.status(500).json({ message: "Помилка сервера при реєстрації" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Вкажіть email та пароль" });
    }

    const pool = getPool();
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [
      email,
    ]);
    if (rows.length === 0) {
      return res.status(401).json({ message: "Невірний email або пароль" });
    }

    const dbUser = rows[0];
    const isMatch = await bcrypt.compare(password, dbUser.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "Невірний email або пароль" });
    }

    const user = { id: dbUser.id, email: dbUser.email, name: dbUser.name };
    const token = jwt.sign(user, JWT_SECRET, { expiresIn: "7d" });

    res.json({ token, user });
  } catch (err) {
    console.error("Помилка входу:", err);
    res.status(500).json({ message: "Помилка сервера при вході" });
  }
});

app.get("/api/auth/me", authMiddleware, async (req, res) => {
  try {
    const pool = getPool();
    const [rows] = await pool.query(
      "SELECT id, email, name, created_at FROM users WHERE id = ?",
      [req.user.id],
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: "Користувача не знайдено" });
    }
    res.json({ user: rows[0] });
  } catch (err) {
    console.error("Помилка профілю:", err);
    res.status(500).json({ message: "Помилка сервера" });
  }
});

app.post("/api/orders", async (req, res) => {
  try {
    const { orderNumber, total, customer, items } = req.body;
    if (!customer || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Некоректні дані замовлення" });
    }

    let userId = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const decoded = jwt.verify(authHeader.split(" ")[1], JWT_SECRET);
        userId = decoded.id;
      } catch {
      }
    }

    const pool = getPool();
    const generatedOrderNumber =
      orderNumber || `SF-${Math.floor(1000 + Math.random() * 9000)}`;

    const [orderResult] = await pool.query(
      `INSERT INTO orders (order_number, total, status, customer_name, customer_phone, customer_address, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        generatedOrderNumber,
        Number(total) || 0,
        "В обробці",
        customer.name || "Клієнт",
        customer.phone || "",
        customer.address || "",
        userId,
      ],
    );

    const orderId = orderResult.insertId;
    const itemValues = items.map((item) => [
      orderId,
      item.id || null,
      item.title,
      Number(item.price),
      item.quantity || 1,
    ]);

    await pool.query(
      "INSERT INTO order_items (order_id, product_id, title, price, quantity) VALUES ?",
      [itemValues],
    );

    res.status(201).json({
      id: orderId,
      orderNumber: generatedOrderNumber,
      total: Number(total) || 0,
      status: "В обробці",
    });
  } catch (err) {
    console.error("Помилка створення замовлення:", err);
    res.status(500).json({ message: "Помилка сервера при створенні замовлення" });
  }
});

app.get("/api/orders", async (req, res) => {
  try {
    const pool = getPool();
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      try {
        const decoded = jwt.verify(authHeader.split(" ")[1], JWT_SECRET);
        const [userOrders] = await pool.query(
          "SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC",
          [decoded.id],
        );
        return res.json(userOrders);
      } catch {
        // Якщо токен недійсний, повертаємо загальний список або помилку
      }
    }

    const [orders] = await pool.query(
      "SELECT * FROM orders ORDER BY created_at DESC",
    );
    res.json(orders);
  } catch (err) {
    console.error("Помилка отримання замовлень:", err);
    res.status(500).json({ message: "Помилка сервера" });
  }
});

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Express API сервер запущено на http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Не вдалося підключитися до MySQL:", err.message);
    process.exit(1);
  });
