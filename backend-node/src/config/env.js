import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: process.env.PORT || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 5432),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  },
  jwt: {
    secret: process.env.JWT_SECRET || "dev_secret_change_me",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  clientOrigin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
};

export function assertEnv() {
  const missing = [];
  if (!env.db.host) missing.push("DB_HOST");
  if (!env.db.user) missing.push("DB_USER");
  if (!env.db.password) missing.push("DB_PASSWORD");
  if (!env.db.database) missing.push("DB_NAME");
  if (!env.jwt.secret) missing.push("JWT_SECRET");

  if (missing.length) {
    // eslint-disable-next-line no-console
    console.warn(
      `Missing environment variables: ${missing.join(
        ", ",
      )}. Using defaults where possible.`,
    );
  }
}

