import { query } from "../../config/db.js";

const RANK_ORDER = [
  "Academy Student",
  "Genin",
  "Chunin",
  "ANBU Black Ops",
  "Sannin",
  "Elite",
];

function rankToIndex(rank) {
  const idx = RANK_ORDER.indexOf(rank);
  return idx === -1 ? 0 : idx;
}

export async function getAvailableMissionsForUser(user) {
  const userRankIndex = rankToIndex(user.rank);

  const res = await query(
    `
    SELECT
      m.id,
      m.title,
      m.slug,
      m.concept,
      m.cs_group AS "csGroup",
      m.rank_required AS "rankRequired",
      m.mission_type AS "missionType",
      m.short_description AS "shortDescription",
      m.explanation,
      m.practice_prompt AS "practicePrompt",
      m.battle_unlock_prompt AS "battleUnlockPrompt",
      m.estimated_duration_minutes AS "estimatedDurationMinutes",
      m.base_xp_reward AS "baseXpReward",
      COALESCE(um.status, 'available') AS status,
      COALESCE(um.progress_percent, 0) AS "progressPercent",
      um.completed_at AS "completedAt"
    FROM missions m
    LEFT JOIN user_missions um
      ON um.mission_id = m.id
     AND um.user_id = $1
    WHERE
      array_position($2::text[], m.rank_required) <= $3
    ORDER BY m.created_at ASC
    `,
    [user.id, RANK_ORDER, userRankIndex + 1],
  );

  return res.rows;
}

export async function getMissionById(id) {
  const res = await query(
    `
    SELECT
      id,
      title,
      slug,
      concept,
      cs_group AS "csGroup",
      rank_required AS "rankRequired",
      mission_type AS "missionType",
      short_description AS "shortDescription",
      explanation,
      practice_prompt AS "practicePrompt",
      battle_unlock_prompt AS "battleUnlockPrompt",
      estimated_duration_minutes AS "estimatedDurationMinutes",
      base_xp_reward AS "baseXpReward",
      created_at AS "createdAt"
    FROM missions
    WHERE id = $1
    `,
    [id],
  );
  return res.rows[0] || null;
}

export async function markMissionCompleted({ userId, missionId }) {
  // Upsert user_missions row
  await query(
    `
    INSERT INTO user_missions (user_id, mission_id, status, progress_percent, completed_at)
    VALUES ($1, $2, 'completed', 100, NOW())
    ON CONFLICT (user_id, mission_id)
    DO UPDATE SET
      status = 'completed',
      progress_percent = 100,
      completed_at = NOW()
    `,
    [userId, missionId],
  );

  // Award base XP as points for now (simple Reward Engine MVP)
  const missionRes = await query(
    `SELECT base_xp_reward FROM missions WHERE id = $1`,
    [missionId],
  );
  const mission = missionRes.rows[0];
  const reward = mission?.base_xp_reward ?? 0;

  if (reward > 0) {
    await query(
      `UPDATE users SET points = points + $1, updated_at = NOW() WHERE id = $2`,
      [reward, userId],
    );
  }

  return { rewardPoints: reward };
}

