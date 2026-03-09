import bcrypt from "bcryptjs";
import { query } from "../../config/db.js";

const SALT_ROUNDS = 10;

export async function createUser({
  name,
  age,
  email,
  password,
  profileImageUrl,
}) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const result = await query(
    `INSERT INTO users (name, age, email, password_hash, profile_image_url)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, age, email, profile_image_url AS "profileImageUrl",
               avatar_url AS "avatarUrl", join_date AS "joinDate",
               rank, points, badges`,
    [name, age ?? null, email.toLowerCase(), passwordHash, profileImageUrl],
  );

  return result.rows[0];
}

export async function findUserByEmail(email) {
  const result = await query(
    `SELECT id, name, age, email, password_hash, profile_image_url AS "profileImageUrl",
            avatar_url AS "avatarUrl", join_date AS "joinDate",
            rank, points, badges
     FROM users
     WHERE email = $1`,
    [email.toLowerCase()],
  );
  return result.rows[0] || null;
}

export async function findUserById(id) {
  const result = await query(
    `SELECT id, name, age, email, profile_image_url AS "profileImageUrl",
            avatar_url AS "avatarUrl", join_date AS "joinDate",
            rank, points, badges
     FROM users
     WHERE id = $1`,
    [id],
  );
  return result.rows[0] || null;
}

export async function verifyPassword(user, password) {
  if (!user?.password_hash) return false;
  return bcrypt.compare(password, user.password_hash);
}

