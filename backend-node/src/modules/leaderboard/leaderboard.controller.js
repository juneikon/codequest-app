import { getGlobalLeaderboard } from "./leaderboard.repository.js";

export async function globalLeaderboardHandler(req, res, next) {
  try {
    const limit = req.query.limit ? Number(req.query.limit) : 20;
    const players = await getGlobalLeaderboard({ limit: Number.isNaN(limit) ? 20 : limit });
    return res.status(200).json({ players });
  } catch (err) {
    return next(err);
  }
}

