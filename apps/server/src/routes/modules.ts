import { Router } from "express";
import { modules } from "../modules/registry";

export const modulesRouter = Router();

modulesRouter.get("/", (_req, res) => {
  res.json({ data: modules });
});
