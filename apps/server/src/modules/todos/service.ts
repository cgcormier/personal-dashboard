import type { TodoInput, TodoItem } from "@personal-dashboard/schemas";
import type { AppDatabase } from "../../db";
import { ListService, parseTags } from "../listService";

export function createTodoService(db: AppDatabase) {
  return new ListService<TodoInput, TodoItem>(db, {
    table: "todos",
    searchableColumns: ["title", "notes"],
    toRow(input, now, id, existing) {
      const status = input.status ?? "active";
      const completedAt =
        status === "completed" ? existing?.completedAt ?? now : status === "active" ? null : existing?.completedAt ?? null;
      return {
        id,
        title: input.title?.trim(),
        notes: input.notes ?? "",
        status,
        priority: normalizePriority(input.priority),
        tags: JSON.stringify(input.tags ?? []),
        due_date: input.dueDate ?? null,
        updated_at: now,
        created_at: existing?.createdAt ?? now,
        completed_at: completedAt
      };
    },
    fromRow(row) {
      return {
        id: String(row.id),
        title: String(row.title),
        notes: String(row.notes ?? ""),
        status: row.status as TodoItem["status"],
        priority: normalizePriority(row.priority) as TodoItem["priority"],
        tags: parseTags(row.tags),
        dueDate: (row.due_date as string | null) ?? null,
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at),
        completedAt: (row.completed_at as string | null) ?? null
      };
    }
  });
}

function normalizePriority(value: unknown) {
  if (value === "low" || value === "medium" || value === "high" || value === "none") {
    return value;
  }
  if (value === "urgent") return "high";
  if (value === "normal") return "none";
  return "none";
}
