import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { createDatabase } from "../src/db";

describe("module discovery", () => {
  it("returns registered modules", async () => {
    const app = createApp(createDatabase(":memory:"));
    const response = await request(app).get("/api/modules").expect(200);
    expect(response.body.data.map((module: { id: string }) => module.id)).toContain("todos");
  });
});
