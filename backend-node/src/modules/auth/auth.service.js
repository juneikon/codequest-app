import { createUser, findUserByEmail, findUserById, verifyPassword } from "../users/user.repository.js";
import { signJwt } from "../../utils/jwt.js";

export async function registerUser(payload) {
  const existing = await findUserByEmail(payload.email);
  if (existing) {
    const error = new Error("Email already in use");
    error.status = 400;
    throw error;
  }

  const user = await createUser({
    name: payload.name,
    age: payload.age,
    email: payload.email,
    password: payload.password,
    profileImageUrl: payload.profileImageUrl || null,
  });

  const token = signJwt({ sub: user.id });

  return {
    token,
    user,
  };
}

export async function loginUser({ email, password }) {
  const user = await findUserByEmail(email);
  if (!user) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const valid = await verifyPassword(user, password);
  if (!valid) {
    const error = new Error("Invalid credentials");
    error.status = 401;
    throw error;
  }

  const token = signJwt({ sub: user.id });

  // Do not leak password hash
  // eslint-disable-next-line no-unused-vars
  const { password_hash, ...safeUser } = user;

  return {
    token,
    user: safeUser,
  };
}

export async function getCurrentUser(userId) {
  const user = await findUserById(userId);
  if (!user) {
    const error = new Error("User not found");
    error.status = 404;
    throw error;
  }
  return user;
}

