import { loginUser, registerUser, getCurrentUser } from "./auth.service.js";

export async function registerHandler(req, res, next) {
  try {
    const { name, age, email, password, profileImageUrl } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }

    const result = await registerUser({ name, age, email, password, profileImageUrl });
    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function loginHandler(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const result = await loginUser({ email, password });
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function meHandler(req, res, next) {
  try {
    const user = await getCurrentUser(req.userId);
    return res.status(200).json({ user });
  } catch (err) {
    return next(err);
  }
}

