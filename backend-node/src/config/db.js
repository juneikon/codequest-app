import pg from "pg";
import { env } from "./env.js";

const { Pool } = pg;

export const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
});

pool.on("error", (err) => {
  // eslint-disable-next-line no-console
  console.error("Unexpected PG pool error", err);
});

export async function query(text, params) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  if (env.nodeEnv === "development") {
    // eslint-disable-next-line no-console
    console.log("executed query", { text, duration, rows: res.rowCount });
  }
  return res;
}

