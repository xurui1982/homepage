import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const dbDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });

const db = new Database(path.join(dbDir, "blog.db"));
db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS page_views (
    slug TEXT PRIMARY KEY,
    count INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS subscribers (
    email TEXT UNIQUE NOT NULL,
    subscribed_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

export const incrementView = db.prepare<[string], { count: number }>(
  `INSERT INTO page_views (slug, count) VALUES (?, 1)
   ON CONFLICT(slug) DO UPDATE SET count = count + 1
   RETURNING count`
);

export const getViewCount = db.prepare<[string], { count: number }>(
  `SELECT COALESCE((SELECT count FROM page_views WHERE slug = ?), 0) AS count`
);

export const insertSubscriber = db.prepare(
  `INSERT OR IGNORE INTO subscribers (email) VALUES (?)`
);
