import { listMissionsForUser, completeMissionForUser } from "./mission.service.js";

export async function listMissionsHandler(req, res, next) {
  try {
    const result = await listMissionsForUser(req.userId);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function completeMissionHandler(req, res, next) {
  try {
    const { missionId } = req.params;
    const result = await completeMissionForUser(req.userId, missionId);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

