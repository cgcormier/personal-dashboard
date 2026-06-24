import type { AppDatabase } from "./index";

type Migration = {
  id: string;
  up: (db: AppDatabase) => void;
};

const migrations: Migration[] = [
  {
    id: "001_list_modules",
    up(db) {
      db.exec(`
        CREATE TABLE IF NOT EXISTS todos (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'active',
          priority TEXT NOT NULL DEFAULT 'normal',
          tags TEXT NOT NULL DEFAULT '[]',
          due_date TEXT,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL,
          completed_at TEXT
        );

        CREATE TABLE IF NOT EXISTS epiphanies (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          body TEXT NOT NULL,
          source_context TEXT NOT NULL DEFAULT '',
          importance TEXT NOT NULL DEFAULT 'normal',
          tags TEXT NOT NULL DEFAULT '[]',
          review_state TEXT NOT NULL DEFAULT 'new',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS watch_items (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          kind TEXT NOT NULL DEFAULT 'movie',
          status TEXT NOT NULL DEFAULT 'candidate',
          priority TEXT NOT NULL DEFAULT 'normal',
          source TEXT NOT NULL DEFAULT '',
          notes TEXT NOT NULL DEFAULT '',
          tags TEXT NOT NULL DEFAULT '[]',
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL,
          watched_at TEXT
        );
      `);
    }
  },
  {
    id: "002_todo_filters",
    up(db) {
      db.exec(`
        UPDATE todos SET priority = 'none' WHERE priority = 'normal';
        UPDATE todos SET priority = 'high' WHERE priority = 'urgent';
        CREATE INDEX IF NOT EXISTS idx_todos_status ON todos(status);
        CREATE INDEX IF NOT EXISTS idx_todos_priority ON todos(priority);
        CREATE INDEX IF NOT EXISTS idx_todos_due_date ON todos(due_date);
        CREATE INDEX IF NOT EXISTS idx_todos_updated_at ON todos(updated_at);
      `);
    }
  }
];

export function runMigrations(db: AppDatabase) {
  db.exec("CREATE TABLE IF NOT EXISTS schema_migrations (id TEXT PRIMARY KEY, applied_at TEXT NOT NULL)");
  const applied = new Set(
    db.prepare("SELECT id FROM schema_migrations").all().map((row) => (row as { id: string }).id)
  );
  const insert = db.prepare("INSERT INTO schema_migrations (id, applied_at) VALUES (?, ?)");
  const run = db.transaction(() => {
    for (const migration of migrations) {
      if (!applied.has(migration.id)) {
        migration.up(db);
        insert.run(migration.id, new Date().toISOString());
      }
    }
  });
  run();
}
