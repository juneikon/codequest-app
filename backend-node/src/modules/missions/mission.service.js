import { findUserById } from "../users/user.repository.js";
import {
  getAvailableMissionsForUser,
  getMissionById,
  markMissionCompleted,
} from "./mission.repository.js";

export async function listMissionsForUser(userId) {
  const user = await findUserById(userId);
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  const missions = await getAvailableMissionsForUser(user);
  return { user, missions };
}

export async function completeMissionForUser(userId, missionId) {
  const mission = await getMissionById(missionId);
  if (!mission) {
    const err = new Error("Mission not found");
    err.status = 404;
    throw err;
  }

  const reward = await markMissionCompleted({ userId, missionId });
  return { mission, reward };
}

