export interface Task {
  id: number;
  title: string;
  description: string | null;
  status: "todo" | "in-progress" | "done";
  category: string | null;
  priority: "low" | "medium" | "high";
  created_at: number;
  updated_at: number;
}

export type NewTask = Pick<Task, "title"> &
  Partial<Pick<Task, "description" | "status" | "category" | "priority">>;

const BASE = "/api/tasks";

export async function fetchTasks(
  status?: string,
  category?: string
): Promise<Task[]> {
  const params = new URLSearchParams();
  if (status) params.set("status", status);
  if (category) params.set("category", category);
  const qs = params.toString();
  const res = await fetch(`${BASE}${qs ? `?${qs}` : ""}`);
  return res.json();
}

export async function createTask(task: NewTask): Promise<Task> {
  const res = await fetch(BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task),
  });
  return res.json();
}

export async function updateTask(
  id: number,
  data: Partial<Task>
): Promise<Task> {
  const res = await fetch(`${BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteTask(id: number): Promise<void> {
  await fetch(`${BASE}/${id}`, { method: "DELETE" });
}

export async function updateTaskStatus(
  id: number,
  status: Task["status"]
): Promise<Task> {
  const res = await fetch(`${BASE}/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}
