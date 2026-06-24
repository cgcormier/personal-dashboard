import type { AppDatabase } from "../../db";
import { ListService, parseTags } from "../listService";
import type { WatchInput, WatchItem } from "@personal-dashboard/schemas";

export function createWatchService(db: AppDatabase) {
  return new ListService<WatchInput, WatchItem>(db, {
    table: "watch_items",
    searchableColumns: ["title", "source", "notes"],
    toRow(input, now, id, existing) {
      const status = input.status ?? "candidate";
      const watchedAt = status === "watched" ? existing?.watchedAt ?? now : null;
      return {
        id,
        title: input.title,
        kind: input.kind ?? "movie",
        status,
        priority: input.priority ?? "normal",
        source: input.source ?? "",
        notes: input.notes ?? "",
        tags: JSON.stringify(input.tags ?? []),
        created_at: existing?.createdAt ?? now,
        updated_at: now,
        watched_at: watchedAt
      };
    },
    fromRow(row) {
      return {
        id: String(row.id),
        title: String(row.title),
        kind: row.kind as WatchItem["kind"],
        status: row.status as WatchItem["status"],
        priority: row.priority as WatchItem["priority"],
        source: String(row.source ?? ""),
        notes: String(row.notes ?? ""),
        tags: parseTags(row.tags),
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at),
        watchedAt: (row.watched_at as string | null) ?? null
      };
    }
  });
}
