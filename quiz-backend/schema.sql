PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS participants(id TEXT PRIMARY KEY, token_hash TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS questions(id INTEGER PRIMARY KEY, en TEXT NOT NULL, ko TEXT NOT NULL, correct INTEGER NOT NULL CHECK(correct BETWEEN 0 AND 3), release_at TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS correct_answers(participant_id TEXT NOT NULL REFERENCES participants(id) ON DELETE CASCADE, question_id INTEGER NOT NULL REFERENCES questions(id), answered_at TEXT NOT NULL, day_kst TEXT NOT NULL, PRIMARY KEY(participant_id,question_id));
CREATE INDEX IF NOT EXISTS answers_daily ON correct_answers(participant_id,day_kst);
CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,start_at TEXT NOT NULL,end_at TEXT NOT NULL,draw_at TEXT NOT NULL,threshold INTEGER NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('period','lifetime')),enabled INTEGER NOT NULL DEFAULT 0,regions TEXT NOT NULL DEFAULT '[]');
CREATE TABLE IF NOT EXISTS entries(event_id TEXT REFERENCES events(id),participant_id TEXT REFERENCES participants(id),region TEXT NOT NULL,entered_at TEXT NOT NULL,PRIMARY KEY(event_id,participant_id));
CREATE TABLE IF NOT EXISTS drawings(event_id TEXT PRIMARY KEY REFERENCES events(id),drawn_at TEXT NOT NULL,eligible_count INTEGER NOT NULL,manifest_hash TEXT NOT NULL,winners TEXT NOT NULL);
INSERT OR IGNORE INTO events VALUES('2026-dec','2026-12-07T15:00:00.000Z','2026-12-31T15:00:00.000Z','2026-12-31T15:00:00.000Z',20,'period',0,'[]');

CREATE TABLE IF NOT EXISTS daily_quiz (participant_id TEXT NOT NULL REFERENCES participants(id) ON DELETE CASCADE, day_kst TEXT NOT NULL, ids TEXT NOT NULL, cursor INTEGER NOT NULL DEFAULT 0, failures INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(participant_id,day_kst));

CREATE TABLE IF NOT EXISTS draw_audit(event_id TEXT PRIMARY KEY REFERENCES events(id),drawn_at TEXT NOT NULL,participant_count INTEGER NOT NULL,eligible_count INTEGER NOT NULL,criteria TEXT NOT NULL,manifest TEXT NOT NULL,manifest_hash TEXT NOT NULL,algorithm TEXT NOT NULL,random_indices TEXT NOT NULL,winners TEXT NOT NULL,alternates TEXT NOT NULL);
