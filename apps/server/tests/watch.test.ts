import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { createDatabase } from "../src/db";

describe("watch api", () => {
  it("creates and filters watch items", async () => {
    const app = createApp(createDatabase(":memory:"));
    await request(app).post("/api/watch").send({ title: "Perfect Days", priority: "high" }).expect(201);
    const response = await request(app).get("/api/watch?status=candidate").expect(200);
    expect(response.body.data[0]).toMatchObject({ title: "Perfect Days", status: "candidate" });
  });
});
