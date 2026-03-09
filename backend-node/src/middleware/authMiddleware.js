import { verifyJwt } from "../utils/jwt.js";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Missing or invalid Authorization header" });
  }

  const token = authHeader.slice("Bearer ".length);
  const payload = verifyJwt(token);
  if (!payload?.sub) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  req.userId = payload.sub;
  return next();
}

