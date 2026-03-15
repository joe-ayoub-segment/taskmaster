import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { tasks } from "./schema.js";
import { eq } from "drizzle-orm";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import { mkdirSync } from "fs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const dbPath = resolve(__dirname, "../../../db/taskmaster.db");

mkdirSync(dirname(dbPath), { recursive: true });

const sqlite = new Database(dbPath);
sqlite.pragma("journal_mode = WAL");

export const db = drizzle(sqlite, { schema: { tasks } });

export async function seedIfEmpty() {
  const existing = db.select().from(tasks).all();
  if (existing.length > 0) return;

  const seedTasks = [
    {
      title: "Set up morning workout routine",
      description: "Create a 30-minute bodyweight workout plan for weekday mornings",
      status: "todo" as const,
      category: "health",
      priority: "high" as const,
    },
    {
      title: "Review monthly budget",
      description: "Check spending vs savings goals and adjust categories",
      status: "in-progress" as const,
      category: "finance",
      priority: "medium" as const,
    },
    {
      title: "Refactor auth middleware",
      description: "Extract JWT validation into reusable middleware function",
      status: "todo" as const,
      category: "dev",
      priority: "high" as const,
    },
    {
      title: "Book dentist appointment",
      description: null,
      status: "done" as const,
      category: "personal",
      priority: "low" as const,
    },
  ];

  for (const task of seedTasks) {
    db.insert(tasks).values(task).run();
  }

  console.log("Seeded database with sample tasks");
}
