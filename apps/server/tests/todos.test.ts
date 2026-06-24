import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { createDatabase } from "../src/db";

describe("todos api", () => {
  it("creates title-only todos and rejects blank titles", async () => {
    const app = createApp(createDatabase(":memory:"));

    const created = await request(app).post("/api/todos").send({ title: "Plan the dashboard" }).expect(201);
    expect(created.body.data).toMatchObject({
      title: "Plan the dashboard",
      notes: "",
      status: "active",
      priority: "none",
      tags: [],
      dueDate: null
    });

    await request(app).post("/api/todos").send({ title: "   " }).expect(400);
  });

  it("edits, completes, reopens, archives, and deletes todos", async () => {
    const app = createApp(createDatabase(":memory:"));
    const created = await request(app).post("/api/todos").send({ title: "Plan the dashboard" }).expect(201);
    const id = created.body.data.id;

    const edited = await request(app)
      .patch(`/api/todos/${id}`)
      .send({ priority: "high", notes: "Use Spec Kit", tags: ["dashboard"], dueDate: "2026-06-23" })
      .expect(200);
    expect(edited.body.data).toMatchObject({
      priority: "high",
      notes: "Use Spec Kit",
      tags: ["dashboard"],
      dueDate: "2026-06-23"
    });

    const completed = await request(app).patch(`/api/todos/${id}`).send({ status: "completed" }).expect(200);
    expect(completed.body.data.status).toBe("completed");
    expect(completed.body.data.completedAt).toEqual(expect.any(String));

    const reopened = await request(app).patch(`/api/todos/${id}`).send({ status: "active" }).expect(200);
    expect(reopened.body.data.status).toBe("active");
    expect(reopened.body.data.completedAt).toBeNull();

    const searched = await request(app).get("/api/todos?q=Spec").expect(200);
    expect(searched.body.data).toHaveLength(1);

    const archived = await request(app).post(`/api/todos/${id}/archive`).expect(200);
    expect(archived.body.data.status).toBe("archived");

    await request(app).delete(`/api/todos/${id}`).expect(204);
    await request(app).get(`/api/todos/${id}`).expect(404);
  });

  it("filters and sorts todos by status, priority, tag, and timing", async () => {
    const app = createApp(createDatabase(":memory:"));

    const high = await request(app)
      .post("/api/todos")
      .send({ title: "High tagged overdue", priority: "high", tags: ["dashboard"], dueDate: "2000-01-01" })
      .expect(201);
    await request(app)
      .post("/api/todos")
      .send({ title: "Low today", priority: "low", tags: ["home"], dueDate: new Date().toISOString().slice(0, 10) })
      .expect(201);
    await request(app).post("/api/todos").send({ title: "No date task", priority: "none" }).expect(201);
    await request(app).patch(`/api/todos/${high.body.data.id}`).send({ status: "completed" }).expect(200);

    const completed = await request(app).get("/api/todos?status=completed").expect(200);
    expect(completed.body.data.map((item: { title: string }) => item.title)).toContain("High tagged overdue");

    const tagged = await request(app).get("/api/todos?status=all&tag=dashboard").expect(200);
    expect(tagged.body.data).toHaveLength(1);

    const noDate = await request(app).get("/api/todos?status=all&timing=none").expect(200);
    expect(noDate.body.data.map((item: { title: string }) => item.title)).toContain("No date task");

    const prioritySorted = await request(app).get("/api/todos?status=all&sort=priority").expect(200);
    expect(prioritySorted.body.data[0].priority).toBe("high");

    await request(app).get("/api/todos?timing=soon").expect(400);
  });
});
