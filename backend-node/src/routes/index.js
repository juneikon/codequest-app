import { Router } from "express";
import { authRouter } from "../modules/auth/auth.routes.js";
import { missionRouter } from "../modules/missions/mission.routes.js";
import { leaderboardRouter } from "../modules/leaderboard/leaderboard.routes.js";

export const apiRouter = Router();

apiRouter.use("/auth", authRouter);
apiRouter.use("/missions", missionRouter);
apiRouter.use("/leaderboard", leaderboardRouter);

apiRouter.get("/health", (req, res) => {
  return res.json({ status: "ok" });
});

