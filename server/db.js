import { readFileSync } from "node:fs";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  ...(process.env.DB_SSL === "true"
    ? {
        ssl: {
          rejectUnauthorized: true,
          ...(process.env.DB_SSL_CA
            ? { ca: readFileSync(process.env.DB_SSL_CA, "utf8") }
            : {}),
        },
      }
    : {}),
};

const DB_NAME = process.env.DB_NAME || "superfurn";

const initialProducts = [
  [
    "Крісло Royal Velvet",
    5600,
    "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=900&q=85",
    "Вітальня",
    "Елегантне велюрове крісло глибокого відтінку для вашої вітальні.",
    8,
    "Хіт продажу",
  ],
  [
    "Диван Scandi Gray",
    15900,
    "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=900&q=85",
    "Вітальня",
    "Мінімалістичний скандинавський диван із зносостійкою оббивкою.",
    4,
    "Новинка",
  ],
  [
    "Торшер Industrial",
    2400,
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=85",
    "Освітлення",
    "Стильний підлоговий торшер у стилі лофт з металевими деталями.",
    15,
    null,
  ],
  [
    "Стіл Oak Wood",
    8900,
    "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=900&q=85",
    "Столи",
    "Обідній стіл з масиву дуба з натуральною текстурою деревини.",
    6,
    null,
  ],
  [
    "Ліжко King Size",
    22000,
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&q=85",
    "Спальня",
    "Просторе двоспальне ліжко з м'яким узголів'ям та ортопедичною основою.",
    3,
    "Преміум",
  ],
  [
    "Ваза Ceramic Art",
    1200,
    "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=900&q=85",
    "Декор",
    "Дизайнерська керамічна ваза ручної роботи для сухоцвітів або акценту в інтер'єрі.",
    20,
    null,
  ],
];

let pool;

export async function initDatabase() {
  const connection = await mysql.createConnection(dbConfig);
  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`,
  );
  await connection.end();

  pool = mysql.createPool({
    ...dbConfig,
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
  });

  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      image VARCHAR(500) NOT NULL,
      category VARCHAR(100) NOT NULL,
      description TEXT,
      stock INT DEFAULT 10,
      badge VARCHAR(100) DEFAULT NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      name VARCHAR(150) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS orders (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_number VARCHAR(50) NOT NULL,
      total DECIMAL(10, 2) NOT NULL,
      status VARCHAR(50) DEFAULT 'В обробці',
      customer_name VARCHAR(150) NOT NULL,
      customer_phone VARCHAR(50) NOT NULL,
      customer_address VARCHAR(255) NOT NULL,
      user_id INT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS order_items (
      id INT AUTO_INCREMENT PRIMARY KEY,
      order_id INT NOT NULL,
      product_id INT NULL,
      title VARCHAR(255) NOT NULL,
      price DECIMAL(10, 2) NOT NULL,
      quantity INT DEFAULT 1,
      FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
    )
  `);

  const [rows] = await pool.query("SELECT COUNT(*) AS count FROM products");
  if (rows[0].count === 0) {
    await pool.query(
      "INSERT INTO products (title, price, image, category, description, stock, badge) VALUES ?",
      [initialProducts],
    );
    console.log("Додано початкові 6 товарів у таблицю products");
  }

  return pool;
}

export function getPool() {
  if (!pool) {
    throw new Error("База даних ще не ініціалізована");
  }
  return pool;
}
