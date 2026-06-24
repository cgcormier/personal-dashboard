import type { Request, Router } from "express";
import { Router as createRouter } from "express";
import type { z } from "zod";
import type { ListFilters, ListService } from "../modules/listService";

export function crudRouter<TInput, TOutput extends { id: string }>(
  schema: z.ZodType<TInput>,
  service: ListService<TInput, TOutput>,
  querySchema?: z.ZodType<ListFilters>
): Router {
  const router = createRouter();

  router.get("/", (req, res, next) => {
    try {
      const query: ListFilters = querySchema
        ? querySchema.parse(req.query)
        : { q: stringQuery(req, "q"), status: stringQuery(req, "status") };
      if (query?.status === "all") {
        query.status = undefined;
      }
      res.json({ data: service.list(query) });
    } catch (error) {
      next(error);
    }
  });

  router.post("/", (req, res, next) => {
    try {
      const parsed = schema.parse(req.body);
      res.status(201).json({ data: service.create(parsed) });
    } catch (error) {
      next(error);
    }
  });

  router.get("/:id", (req, res) => {
    const item = service.get(req.params.id);
    if (!item) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "Item not found" } });
      return;
    }
    res.json({ data: item });
  });

  router.patch("/:id", (req, res, next) => {
    try {
      const parsed = schema.partial().parse(req.body);
      const item = service.update(req.params.id, parsed);
      if (!item) {
        res.status(404).json({ error: { code: "NOT_FOUND", message: "Item not found" } });
        return;
      }
      res.json({ data: item });
    } catch (error) {
      next(error);
    }
  });

  router.post("/:id/archive", (req, res) => {
    const item = service.update(req.params.id, { status: "archived" } as Partial<TInput>);
    if (!item) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "Item not found" } });
      return;
    }
    res.json({ data: item });
  });

  router.delete("/:id", (req, res) => {
    if (!service.delete(req.params.id)) {
      res.status(404).json({ error: { code: "NOT_FOUND", message: "Item not found" } });
      return;
    }
    res.status(204).send();
  });

  return router;
}

function stringQuery(req: Request, key: string) {
  const value = req.query[key];
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}
