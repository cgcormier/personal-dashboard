import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { runMigrations } from "./migrations";

export type AppDatabase = Database.Database;

export function createDatabase(filename = process.env.DASHBOARD_DB ?? "data/dashboard.sqlite"): AppDatabase {
  const resolved = filename === ":memory:" ? filename : resolve(filename);
  if (resolved !== ":memory:") {
    mkdirSync(dirname(resolved), { recursive: true });
  }
  const db = new Database(resolved);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  runMigrations(db);
  return db;
}
