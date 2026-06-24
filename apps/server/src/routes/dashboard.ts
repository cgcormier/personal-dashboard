import { Router } from "express";
import type { AppDatabase } from "../db";
import { createEpiphanyService } from "../modules/epiphanies/service";
import { createTodoService } from "../modules/todos/service";
import { createWatchService } from "../modules/watch/service";

export function createDashboardRouter(db: AppDatabase) {
  const router = Router();

  router.get("/summary", (_req, res) => {
    res.json({
      data: {
        todos: createTodoService(db).list().slice(0, 5),
        epiphanies: createEpiphanyService(db).list().slice(0, 5),
        watch: createWatchService(db).list().slice(0, 5),
        guitar: { status: "roadmap" },
        music: { status: "roadmap" },
        agent: { status: "roadmap" }
      }
    });
  });

  return router;
}
