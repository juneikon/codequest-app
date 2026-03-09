import { Router } from "express";
import { requireAuth } from "../../middleware/authMiddleware.js";
import {
  listMissionsHandler,
  completeMissionHandler,
} from "./mission.controller.js";

export const missionRouter = Router();

missionRouter.use(requireAuth);

missionRouter.get("/", listMissionsHandler);
missionRouter.post("/:missionId/complete", completeMissionHandler);

