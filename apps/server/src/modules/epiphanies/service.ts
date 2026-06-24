import type { EpiphanyEntry, EpiphanyInput } from "@personal-dashboard/schemas";
import type { AppDatabase } from "../../db";
import { ListService, parseTags } from "../listService";

export function createEpiphanyService(db: AppDatabase) {
  return new ListService<EpiphanyInput, EpiphanyEntry>(db, {
    table: "epiphanies",
    searchableColumns: ["title", "body", "source_context"],
    toRow(input, now, id, existing) {
      const body = input.body ?? "";
      return {
        id,
        title: input.title?.trim() || body.slice(0, 48) || "Untitled epiphany",
        body,
        source_context: input.sourceContext ?? "",
        importance: input.importance ?? "normal",
        tags: JSON.stringify(input.tags ?? []),
        review_state: input.reviewState ?? "new",
        created_at: existing?.createdAt ?? now,
        updated_at: now
      };
    },
    fromRow(row) {
      return {
        id: String(row.id),
        title: String(row.title),
        body: String(row.body),
        sourceContext: String(row.source_context ?? ""),
        importance: row.importance as EpiphanyEntry["importance"],
        tags: parseTags(row.tags),
        reviewState: row.review_state as EpiphanyEntry["reviewState"],
        createdAt: String(row.created_at),
        updatedAt: String(row.updated_at)
      };
    }
  });
}
