import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { createDatabase } from "../src/db";

describe("epiphanies api", () => {
  it("creates and searches epiphanies", async () => {
    const app = createApp(createDatabase(":memory:"));
    await request(app).post("/api/epiphanies").send({ body: "Small local tools compound." }).expect(201);
    const response = await request(app).get("/api/epiphanies?q=compound").expect(200);
    expect(response.body.data[0].title).toContain("Small local tools");
  });
});
