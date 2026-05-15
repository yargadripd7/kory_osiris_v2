CREATE TABLE IF NOT EXISTS audit_events (
  id SERIAL PRIMARY KEY,
  type TEXT NOT NULL,
  actor TEXT,
  meta JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL,
  immutable BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

-- Seed Michael as immutable admin
INSERT INTO admins (username, role, immutable) VALUES ('Michael', 'superadmin', true)
ON CONFLICT (username) DO NOTHING;