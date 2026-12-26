CREATE TABLE IF NOT EXISTS app_users (
  id UUID PRIMARY KEY,
  username VARCHAR(30) NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE app_users
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user';

CREATE UNIQUE INDEX IF NOT EXISTS app_users_username_unique
  ON app_users (LOWER(username));

CREATE TABLE IF NOT EXISTS app_sessions (
  token_hash CHAR(64) PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES app_users (id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS app_sessions_user_id_idx
  ON app_sessions (user_id);

CREATE TABLE IF NOT EXISTS app_consultations (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES app_users (id) ON DELETE CASCADE,
  answers JSONB,
  f01_percentage NUMERIC(5, 2) NOT NULL CHECK (f01_percentage BETWEEN 0 AND 100),
  f02_percentage NUMERIC(5, 2) NOT NULL CHECK (f02_percentage BETWEEN 0 AND 100),
  f03_percentage NUMERIC(5, 2) NOT NULL CHECK (f03_percentage BETWEEN 0 AND 100),
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE app_consultations
  ADD COLUMN IF NOT EXISTS answers JSONB;

CREATE INDEX IF NOT EXISTS app_consultations_user_completed_idx
  ON app_consultations (user_id, completed_at DESC);
