import { Router } from "express";
import { registerHandler, loginHandler, meHandler } from "./auth.controller.js";
import { requireAuth } from "../../middleware/authMiddleware.js";

export const authRouter = Router();

authRouter.post("/register", registerHandler);
authRouter.post("/login", loginHandler);
authRouter.get("/me", requireAuth, meHandler);

