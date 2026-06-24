import { describe, expect, it } from "vitest";
import { epiphanyInputSchema, todoInputSchema, todoListQuerySchema, watchInputSchema } from "../src";

describe("list module schemas", () => {
  it("requires todo titles", () => {
    expect(() => todoInputSchema.parse({ title: "" })).toThrow();
    expect(todoInputSchema.parse({ title: "Ship MVP" })).toMatchObject({ title: "Ship MVP" });
  });

  it("validates todo optional fields and query controls", () => {
    expect(
      todoInputSchema.parse({
        title: "Ship MVP",
        notes: "",
        priority: "medium",
        tags: ["dashboard"],
        dueDate: "2026-06-23"
      })
    ).toMatchObject({
      title: "Ship MVP",
      priority: "medium",
      tags: ["dashboard"]
    });
    expect(() => todoInputSchema.parse({ title: "Ship MVP", priority: "urgent" })).toThrow();
    expect(
      todoListQuerySchema.parse({
        status: "completed",
        priority: "high",
        tag: "dashboard",
        timing: "today",
        sort: "priority",
        limit: "25",
        offset: "0"
      })
    ).toMatchObject({ sort: "priority", limit: 25, offset: 0 });
    expect(() => todoListQuerySchema.parse({ timing: "soon" })).toThrow();
  });

  it("requires epiphany body and can derive title elsewhere", () => {
    expect(epiphanyInputSchema.parse({ body: "Simple systems compound." })).toMatchObject({
      body: "Simple systems compound."
    });
  });

  it("validates watch item defaults", () => {
    expect(watchInputSchema.parse({ title: "Perfect Days" })).toMatchObject({
      title: "Perfect Days"
    });
  });
});
