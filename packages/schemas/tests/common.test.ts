import { describe, expect, it } from "vitest";
import { apiErrorSchema, dashboardModuleSchema } from "../src";

describe("shared schemas", () => {
  it("validates api errors", () => {
    expect(apiErrorSchema.parse({ code: "VALIDATION_ERROR", message: "Invalid" })).toEqual({
      code: "VALIDATION_ERROR",
      message: "Invalid"
    });
  });

  it("validates dashboard modules", () => {
    expect(
      dashboardModuleSchema.parse({
        id: "todos",
        name: "Todos",
        description: "Personal tasks",
        status: "enabled",
        navigationOrder: 10
      })
    ).toMatchObject({ id: "todos", dataScope: [] });
  });
});
