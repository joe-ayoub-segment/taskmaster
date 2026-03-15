import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { db, seedIfEmpty } from "./db/index.js";
import { tasks } from "./db/schema.js";
import { eq, and, SQL } from "drizzle-orm";

const app = new Hono();

app.use("/api/*", cors());

// GET /api/tasks — list all, with optional ?status= and ?category= filters
app.get("/api/tasks", (c) => {
  const status = c.req.query("status");
  const category = c.req.query("category");

  const conditions: SQL[] = [];
  if (status) conditions.push(eq(tasks.status, status));
  if (category) conditions.push(eq(tasks.category, category));

  const where = conditions.length > 0 ? and(...conditions) : undefined;
  const result = db.select().from(tasks).where(where).all();
  return c.json(result);
});

// POST /api/tasks — create task
app.post("/api/tasks", async (c) => {
  const body = await c.req.json();
  const result = db
    .insert(tasks)
    .values({
      title: body.title,
      description: body.description || null,
      status: body.status || "todo",
      category: body.category || null,
      priority: body.priority || "medium",
    })
    .returning()
    .get();
  return c.json(result, 201);
});

// PUT /api/tasks/:id — update task
app.put("/api/tasks/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const body = await c.req.json();
  const result = db
    .update(tasks)
    .set({
      ...body,
      updatedAt: new Date(),
    })
    .where(eq(tasks.id, id))
    .returning()
    .get();
  if (!result) return c.json({ error: "Task not found" }, 404);
  return c.json(result);
});

// DELETE /api/tasks/:id — delete task
app.delete("/api/tasks/:id", (c) => {
  const id = Number(c.req.param("id"));
  const result = db.delete(tasks).where(eq(tasks.id, id)).returning().get();
  if (!result) return c.json({ error: "Task not found" }, 404);
  return c.json({ success: true });
});

// PATCH /api/tasks/:id/status — quick status update
app.patch("/api/tasks/:id/status", async (c) => {
  const id = Number(c.req.param("id"));
  const { status } = await c.req.json();
  const result = db
    .update(tasks)
    .set({ status, updatedAt: new Date() })
    .where(eq(tasks.id, id))
    .returning()
    .get();
  if (!result) return c.json({ error: "Task not found" }, 404);
  return c.json(result);
});

seedIfEmpty();

serve({ fetch: app.fetch, port: 3001 }, (info) => {
  console.log(`TaskMaster API running on http://localhost:${info.port}`);
});
