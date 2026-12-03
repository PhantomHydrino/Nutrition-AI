-- =========================
-- 1. Users
-- =========================
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT,
    password TEXT,
    created_at DATETIME
);

-- =========================
-- 2. AI Cache
-- =========================
CREATE TABLE IF NOT EXISTS ai_caches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    input TEXT,
    response TEXT,
    created_at DATETIME
);

CREATE UNIQUE INDEX IF NOT EXISTS idx_ai_caches_input
ON ai_caches(input);

-- =========================
-- 3. Food Logs
-- =========================
CREATE TABLE IF NOT EXISTS food_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    food TEXT,
    calories REAL,
    protein REAL,
    carbs REAL,
    fats REAL,
    advice TEXT,
    created_at DATETIME
);

-- =========================
-- 4. Health Recommendations
-- =========================
CREATE TABLE IF NOT EXISTS health_recommendations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    insights TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'active',
    generated_at DATETIME,
    expires_at DATETIME,
    feedback INTEGER,
    feedback_comment TEXT,
    created_at DATETIME,
    updated_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_health_recommendations_user_id
ON health_recommendations(user_id);

CREATE INDEX IF NOT EXISTS idx_health_recommendations_expires_at
ON health_recommendations(expires_at);

-- =========================
-- 5. User Profiles
-- =========================
CREATE TABLE IF NOT EXISTS user_profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER UNIQUE,
    height REAL,
    weight REAL,
    age INTEGER,
    gender TEXT,
    activity_level TEXT,
    created_at DATETIME,
    updated_at DATETIME
);