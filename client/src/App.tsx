import { useState, useEffect, useCallback } from "react";
import {
  Task,
  NewTask,
  fetchTasks,
  createTask,
  updateTask,
  deleteTask,
  updateTaskStatus,
} from "./api";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

const STATUS_TABS = [
  { label: "All", value: "" },
  { label: "Todo", value: "todo" },
  { label: "In Progress", value: "in-progress" },
  { label: "Done", value: "done" },
] as const;

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const load = useCallback(async () => {
    const data = await fetchTasks(filter || undefined);
    setTasks(data);
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const handleCreate = async (data: NewTask) => {
    await createTask(data);
    setModalOpen(false);
    load();
  };

  const handleUpdate = async (data: NewTask) => {
    if (!editingTask) return;
    await updateTask(editingTask.id, data);
    setEditingTask(null);
    load();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this task?")) return;
    await deleteTask(id);
    load();
  };

  const handleStatusChange = async (id: number, status: Task["status"]) => {
    await updateTaskStatus(id, status);
    load();
  };

  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    "in-progress": tasks.filter((t) => t.status === "in-progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight">
            <span className="text-indigo-400">Task</span>Master
          </h1>
          <button
            onClick={() => {
              setEditingTask(null);
              setModalOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            + New Task
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Filter Tabs */}
        <div className="flex gap-1 mb-6 bg-gray-900 rounded-lg p-1 w-fit">
          {STATUS_TABS.map((tab) => {
            const count =
              tab.value === ""
                ? counts.all
                : counts[tab.value as keyof typeof counts];
            return (
              <button
                key={tab.value}
                onClick={() => setFilter(tab.value)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  filter === tab.value
                    ? "bg-indigo-600 text-white"
                    : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
                }`}
              >
                {tab.label}
                <span className="ml-1.5 text-xs opacity-70">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Task List */}
        {tasks.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <p className="text-lg">No tasks yet</p>
            <p className="text-sm mt-1">
              Click "+ New Task" to get started
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={() => {
                  setEditingTask(task);
                  setModalOpen(true);
                }}
                onDelete={() => handleDelete(task.id)}
                onStatusChange={(status) =>
                  handleStatusChange(task.id, status)
                }
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {(modalOpen || editingTask) && (
        <TaskModal
          task={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onClose={() => {
            setModalOpen(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
