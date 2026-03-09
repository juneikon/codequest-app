import { Router } from "express";
import { globalLeaderboardHandler } from "./leaderboard.controller.js";

export const leaderboardRouter = Router();

leaderboardRouter.get("/", globalLeaderboardHandler);

