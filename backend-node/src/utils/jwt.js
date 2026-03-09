import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function signJwt(payload, options = {}) {
  return jwt.sign(payload, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
    ...options,
  });
}

export function verifyJwt(token) {
  try {
    return jwt.verify(token, env.jwt.secret);
  } catch {
    return null;
  }
}

