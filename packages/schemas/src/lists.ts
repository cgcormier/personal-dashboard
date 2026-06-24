import { z } from "zod";
import { idSchema, tagsSchema } from "./common";

export const todoStatusSchema = z.enum(["active", "blocked", "completed", "archived"]);
export const prioritySchema = z.enum(["none", "low", "medium", "high"]);
export const todoTimingSchema = z.enum(["overdue", "today", "upcoming", "none"]);
export const todoSortSchema = z.enum(["updated", "priority", "dueDate"]);

export const todoItemSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1),
  notes: z.string().default(""),
  status: todoStatusSchema.default("active"),
  priority: prioritySchema.default("none"),
  tags: tagsSchema,
  dueDate: z.string().nullable().default(null),
  createdAt: z.string(),
  updatedAt: z.string(),
  completedAt: z.string().nullable().default(null)
});

export const todoInputSchema = todoItemSchema
  .omit({ id: true, createdAt: true, updatedAt: true, completedAt: true })
  .partial({ notes: true, status: true, priority: true, tags: true, dueDate: true });

export const todoListQuerySchema = z.object({
  q: z.string().trim().optional(),
  status: z.union([todoStatusSchema, z.literal("all")]).optional(),
  priority: prioritySchema.optional(),
  tag: z.string().trim().min(1).optional(),
  timing: todoTimingSchema.optional(),
  sort: todoSortSchema.default("updated"),
  limit: z.coerce.number().int().positive().max(500).default(100),
  offset: z.coerce.number().int().nonnegative().default(0)
});

export const epiphanyEntrySchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1),
  body: z.string().trim().min(1),
  sourceContext: z.string().default(""),
  importance: z.enum(["low", "normal", "high"]).default("normal"),
  tags: tagsSchema,
  reviewState: z.enum(["new", "reviewed", "linked", "archived"]).default("new"),
  createdAt: z.string(),
  updatedAt: z.string()
});

export const epiphanyInputSchema = epiphanyEntrySchema
  .omit({ id: true, createdAt: true, updatedAt: true })
  .partial({ title: true, sourceContext: true, importance: true, tags: true, reviewState: true });

export const watchItemSchema = z.object({
  id: idSchema,
  title: z.string().trim().min(1),
  kind: z.enum(["movie", "show", "documentary", "video", "other"]).default("movie"),
  status: z.enum(["candidate", "queued", "watching", "watched", "archived"]).default("candidate"),
  priority: z.enum(["low", "normal", "high"]).default("normal"),
  source: z.string().default(""),
  notes: z.string().default(""),
  tags: tagsSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
  watchedAt: z.string().nullable().default(null)
});

export const watchInputSchema = watchItemSchema
  .omit({ id: true, createdAt: true, updatedAt: true, watchedAt: true })
  .partial({ kind: true, status: true, priority: true, source: true, notes: true, tags: true });

export type TodoItem = z.infer<typeof todoItemSchema>;
export type TodoInput = z.infer<typeof todoInputSchema>;
export type TodoListQuery = z.infer<typeof todoListQuerySchema>;
export type EpiphanyEntry = z.infer<typeof epiphanyEntrySchema>;
export type EpiphanyInput = z.infer<typeof epiphanyInputSchema>;
export type WatchItem = z.infer<typeof watchItemSchema>;
export type WatchInput = z.infer<typeof watchInputSchema>;
