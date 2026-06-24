import type { AppDatabase } from "../db";

export type ListConfig<TInput, TOutput> = {
  table: string;
  searchableColumns: string[];
  toRow: (input: Partial<TInput>, now: string, id: string, existing?: TOutput) => Record<string, unknown>;
  fromRow: (row: Record<string, unknown>) => TOutput;
};

export type ListFilters = {
  q?: string;
  status?: string;
  priority?: string;
  tag?: string;
  timing?: string;
  sort?: string;
  limit?: number;
  offset?: number;
};

export class ListService<TInput, TOutput extends { id: string }> {
  constructor(
    private readonly db: AppDatabase,
    private readonly config: ListConfig<TInput, TOutput>
  ) {}

  list(filters: ListFilters = {}) {
    const clauses: string[] = [];
    const params: unknown[] = [];
    if (filters.q) {
      clauses.push(`(${this.config.searchableColumns.map((column) => `${column} LIKE ?`).join(" OR ")})`);
      for (const _column of this.config.searchableColumns) {
        params.push(`%${filters.q}%`);
      }
    }
    if (filters.status) {
      clauses.push("status = ?");
      params.push(filters.status);
    }
    if (filters.priority) {
      clauses.push("priority = ?");
      params.push(filters.priority);
    }
    if (filters.tag) {
      clauses.push("tags LIKE ?");
      params.push(`%"${filters.tag}"%`);
    }
    if (filters.timing) {
      const today = new Date().toISOString().slice(0, 10);
      if (filters.timing === "overdue") {
        clauses.push("(due_date IS NOT NULL AND substr(due_date, 1, 10) < ? AND status != 'completed')");
        params.push(today);
      } else if (filters.timing === "today") {
        clauses.push("(due_date IS NOT NULL AND substr(due_date, 1, 10) = ? AND status != 'completed')");
        params.push(today);
      } else if (filters.timing === "upcoming") {
        clauses.push("(due_date IS NOT NULL AND substr(due_date, 1, 10) > ? AND status != 'completed')");
        params.push(today);
      } else if (filters.timing === "none") {
        clauses.push("due_date IS NULL");
      }
    }
    const where = clauses.length ? `WHERE ${clauses.join(" AND ")}` : "";
    const orderBy = orderByClause(filters.sort);
    const limit = Math.min(Math.max(filters.limit ?? 100, 1), 500);
    const offset = Math.max(filters.offset ?? 0, 0);
    const rows = this.db
      .prepare(`SELECT * FROM ${this.config.table} ${where} ${orderBy} LIMIT ? OFFSET ?`)
      .all(...params, limit, offset) as Record<string, unknown>[];
    return rows.map(this.config.fromRow);
  }

  get(id: string) {
    const row = this.db.prepare(`SELECT * FROM ${this.config.table} WHERE id = ?`).get(id) as
      | Record<string, unknown>
      | undefined;
    return row ? this.config.fromRow(row) : null;
  }

  create(input: TInput) {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const row = this.config.toRow(input, now, id);
    const columns = Object.keys(row);
    const placeholders = columns.map(() => "?").join(", ");
    this.db
      .prepare(`INSERT INTO ${this.config.table} (${columns.join(", ")}) VALUES (${placeholders})`)
      .run(...columns.map((column) => row[column]));
    return this.get(id) as TOutput;
  }

  update(id: string, input: Partial<TInput>) {
    const existing = this.get(id);
    if (!existing) return null;
    const row = this.config.toRow({ ...(existing as unknown as TInput), ...input }, new Date().toISOString(), id, existing);
    const entries = Object.entries(row).filter(([key]) => key !== "id" && key !== "created_at");
    this.db
      .prepare(`UPDATE ${this.config.table} SET ${entries.map(([key]) => `${key} = ?`).join(", ")} WHERE id = ?`)
      .run(...entries.map(([, value]) => value), id);
    return this.get(id) as TOutput;
  }

  delete(id: string) {
    return this.db.prepare(`DELETE FROM ${this.config.table} WHERE id = ?`).run(id).changes > 0;
  }
}

function orderByClause(sort?: string) {
  if (sort === "priority") {
    return "ORDER BY CASE priority WHEN 'high' THEN 1 WHEN 'medium' THEN 2 WHEN 'low' THEN 3 ELSE 4 END, due_date IS NULL, due_date ASC, updated_at DESC";
  }
  if (sort === "dueDate") {
    return "ORDER BY due_date IS NULL, due_date ASC, updated_at DESC";
  }
  return "ORDER BY updated_at DESC";
}

export function parseTags(value: unknown): string[] {
  if (typeof value !== "string") return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}
