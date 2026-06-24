import express from "express";
import { ZodError } from "zod";
import { todoInputSchema, todoListQuerySchema, epiphanyInputSchema, watchInputSchema } from "@personal-dashboard/schemas";
import type { AppDatabase } from "./db";
import { createDashboardRouter } from "./routes/dashboard";
import { modulesRouter } from "./routes/modules";
import { crudRouter } from "./routes/crud";
import { createTodoService } from "./modules/todos/service";
import { createEpiphanyService } from "./modules/epiphanies/service";
import { createWatchService } from "./modules/watch/service";

export function createApp(db: AppDatabase) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_req, res) => res.json({ data: { ok: true } }));
  app.use("/api/modules", modulesRouter);
  app.use("/api/dashboard", createDashboardRouter(db));
  app.use("/api/todos", crudRouter(todoInputSchema, createTodoService(db), todoListQuerySchema));
  app.use("/api/epiphanies", crudRouter(epiphanyInputSchema, createEpiphanyService(db)));
  app.use("/api/watch", crudRouter(watchInputSchema, createWatchService(db)));

  app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    if (error instanceof ZodError) {
      res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message: "Invalid request",
          details: { issues: error.issues }
        }
      });
      return;
    }
    res.status(500).json({ error: { code: "INTERNAL_ERROR", message: "Unexpected server error" } });
  });

  return app;
}
