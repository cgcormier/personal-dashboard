import { z } from "zod";

export const apiErrorSchema = z.object({
  code: z.string(),
  message: z.string(),
  details: z.record(z.unknown()).optional()
});

export const apiSuccessSchema = <T extends z.ZodTypeAny>(data: T) =>
  z.object({
    data
  });

export const apiFailureSchema = z.object({
  error: apiErrorSchema
});

export type ApiError = z.infer<typeof apiErrorSchema>;

export type ApiResult<T> = { data: T } | { error: ApiError };

export const isoDateSchema = z.string().datetime();

export const idSchema = z.string().min(1);

export const tagsSchema = z.array(z.string().trim().min(1)).default([]);
