import { query } from "../../config/db.js";

export async function getGlobalLeaderboard({ limit = 20 } = {}) {
  const res = await query(
    `
    SELECT
      id,
      name,
      rank,
      points,
      badges,
      avatar_url AS "avatarUrl",
      profile_image_url AS "profileImageUrl",
      join_date AS "joinDate"
    FROM users
    ORDER BY points DESC, join_date ASC
    LIMIT $1
    `,
    [limit],
  );
  return res.rows;
}

