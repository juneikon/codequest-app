-- Core Users table for game backend
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  age INT,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  profile_image_url TEXT,
  avatar_url TEXT,
  join_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  rank VARCHAR(50) NOT NULL DEFAULT 'Academy Student',
  points BIGINT NOT NULL DEFAULT 100000,
  badges JSONB NOT NULL DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Missions define CS concepts as game missions
CREATE TABLE IF NOT EXISTS missions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(200) NOT NULL,
  slug VARCHAR(150) NOT NULL UNIQUE,
  concept VARCHAR(100) NOT NULL,
  cs_group VARCHAR(100) NOT NULL,
  rank_required VARCHAR(50) NOT NULL,
  mission_type VARCHAR(20) NOT NULL, -- Solo, Team, Secret
  short_description TEXT NOT NULL,
  explanation TEXT NOT NULL,
  practice_prompt TEXT NOT NULL,
  battle_unlock_prompt TEXT NOT NULL,
  estimated_duration_minutes INT NOT NULL DEFAULT 20,
  base_xp_reward INT NOT NULL DEFAULT 100,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Track per-player mission progress and completion
CREATE TABLE IF NOT EXISTS user_missions (
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  mission_id UUID NOT NULL REFERENCES missions(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL DEFAULT 'locked', -- locked, available, in_progress, completed
  progress_percent INT NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (user_id, mission_id)
);

-- Seed example missions for core CS concepts (idempotent)
INSERT INTO missions (title, slug, concept, cs_group, rank_required, mission_type, short_description, explanation, practice_prompt, battle_unlock_prompt, estimated_duration_minutes, base_xp_reward)
VALUES
  (
    'Variables: Academy Initiation',
    'variables-academy-initiation',
    'Variables',
    'Academy Student',
    'Academy Student',
    'Solo',
    'Learn to store values in memory scrolls (variables).',
    'In this mission, you''ll learn how to declare, assign, and update variables in your chosen language. Think of each variable as a chakra container holding energy.',
    'Write code that declares three variables: your ninja name (string), your age (number), and whether you''re on a mission (boolean). Log them to the console.',
    'You''ve completed your Academy initiation. You are now eligible to enter your first training battle where you must fix broken variable declarations before the timer ends.',
    15,
    150
  ),
  (
    'Control Flow: Gate of Decisions',
    'control-flow-gate-of-decisions',
    'Conditions & Loops',
    'Academy Student',
    'Academy Student',
    'Solo',
    'Use if/else and loops to navigate dungeon gates.',
    'Control flow structures let you choose different paths and repeat actions. You''ll combine if/else with loops to navigate a series of chakra gates.',
    'Given an array of numbers, write a function that returns how many numbers are greater than 10 using a loop and an if statement.',
    'You may now unlock a time-attack battle where you race another player to implement loop-based challenges.',
    25,
    200
  ),
  (
    'Arrays & Lists: Squad Formation',
    'arrays-lists-squad-formation',
    'Lists/Arrays',
    'Genin',
    'Genin',
    'Solo',
    'Organize your ninja squad using arrays or lists.',
    'Lists (arrays) let you manage squads of data. You''ll practice adding, removing, and iterating over squad members.',
    'Create a list of at least four squad member names, remove the last one, and print each remaining member with their index in the squad.',
    'Completing this mission unlocks a duo battle where you coordinate list operations faster than your opponent.',
    30,
    250
  ),
  (
    'Sorting Algorithms: Arena of Order',
    'sorting-arena-of-order',
    'Sorting algorithms',
    'Chunin',
    'Chunin',
    'Solo',
    'Bring chaos into order using sorting algorithms.',
    'Sorting is a core algorithmic technique. You''ll implement a simple sorting algorithm and reason about its complexity.',
    'Implement the bubble sort algorithm for an array of numbers and explain its time complexity in comments.',
    'You unlock a Chunin-ranked battle where you and an opponent must choose the best sorting strategy under time pressure.',
    40,
    350
  )
ON CONFLICT (slug) DO NOTHING;

