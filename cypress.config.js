import { defineConfig } from "cypress";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const TEST_DB_NAME = "superfurn_test";

export async function dropTestDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  });
  await connection.query(`DROP DATABASE IF EXISTS \`${TEST_DB_NAME}\``);
  await connection.end();
  console.log(`Тестову БД "${TEST_DB_NAME}" видалено (DROP DATABASE)`);
}

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    viewportWidth: 1280,
    viewportHeight: 720,
    setupNodeEvents(on) {
      on("after:run", async () => {
        try {
          await dropTestDatabase();
        } catch (err) {
          console.warn("Не вдалося видалити тестову БД:", err.message);
        }
      });

      on("task", {
        async dropTestDb() {
          await dropTestDatabase();
          return null;
        },
      });
    },
  },
});
