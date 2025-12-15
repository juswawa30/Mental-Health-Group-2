-- models.sql
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT UNIQUE,
  password TEXT,
  role TEXT DEFAULT 'user',
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS counselors (
  id SERIAL PRIMARY KEY,
  name TEXT,
  email TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS assessments (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  answers JSONB,          -- full answers JSON
  score INTEGER,
  interpretation TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  counselor_id INTEGER REFERENCES counselors(id),
  date DATE,
  time_slot TEXT,
  status TEXT DEFAULT 'pending', -- pending, accepted, rejected, completed
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS chat_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  message TEXT,
  reply TEXT,
  urgent BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS flags (
  id SERIAL PRIMARY KEY,
  chat_id INTEGER,
  user_id INTEGER REFERENCES users(id),
  message TEXT,
  level TEXT,
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS cases (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  source TEXT,           -- "assessment" | "chat" | "manual"
  severity TEXT,         -- "low" | "moderate" | "high"
  status TEXT DEFAULT 'open', -- open | in_progress | resolved
  created_at TIMESTAMP DEFAULT now()
);

CREATE TABLE IF NOT EXISTS counselor_notes (
  id SERIAL PRIMARY KEY,
  case_id INTEGER REFERENCES cases(id),
  counselor_id INTEGER REFERENCES counselors(id),
  note TEXT,
  created_at TIMESTAMP DEFAULT now()
);
