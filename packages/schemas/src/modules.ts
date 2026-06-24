import { z } from "zod";

export const moduleStatusSchema = z.enum(["enabled", "experimental", "disabled", "roadmap"]);

export const dashboardModuleSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string().min(1),
  status: moduleStatusSchema,
  navigationOrder: z.number().int(),
  dataScope: z.array(z.string()).default([])
});

export type DashboardModule = z.infer<typeof dashboardModuleSchema>;
