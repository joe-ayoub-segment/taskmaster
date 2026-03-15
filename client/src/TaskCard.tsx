import { Task } from "./api";

const CATEGORY_COLORS: Record<string, string> = {
  health: "bg-emerald-500/20 text-emerald-400",
  finance: "bg-amber-500/20 text-amber-400",
  dev: "bg-blue-500/20 text-blue-400",
  personal: "bg-purple-500/20 text-purple-400",
};

const PRIORITY_STYLES: Record<string, { dot: string; label: string }> = {
  high: { dot: "bg-red-500", label: "High" },
  medium: { dot: "bg-yellow-500", label: "Med" },
  low: { dot: "bg-gray-500", label: "Low" },
};

const STATUS_STYLES: Record<string, string> = {
  todo: "border-gray-700 bg-gray-900",
  "in-progress": "border-indigo-500/30 bg-indigo-950/20",
  done: "border-emerald-500/30 bg-emerald-950/20",
};

interface Props {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onStatusChange: (status: Task["status"]) => void;
}

export default function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}: Props) {
  const priority = PRIORITY_STYLES[task.priority];
  const isDone = task.status === "done";

  return (
    <div
      className={`border rounded-xl p-4 transition-all hover:border-gray-600 ${STATUS_STYLES[task.status] || STATUS_STYLES.todo}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={() =>
            onStatusChange(isDone ? "todo" : "done")
          }
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
            isDone
              ? "bg-emerald-500 border-emerald-500"
              : "border-gray-600 hover:border-indigo-400"
          }`}
        >
          {isDone && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3
              className={`font-medium ${isDone ? "line-through text-gray-500" : "text-gray-100"}`}
            >
              {task.title}
            </h3>
            {task.category && (
              <span
                className={`px-2 py-0.5 rounded-full text-xs font-medium ${CATEGORY_COLORS[task.category] || "bg-gray-700 text-gray-300"}`}
              >
                {task.category}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <span className={`w-2 h-2 rounded-full ${priority.dot}`} />
              {priority.label}
            </span>
          </div>
          {task.description && (
            <p className={`text-sm mt-1 ${isDone ? "text-gray-600" : "text-gray-400"}`}>
              {task.description}
            </p>
          )}

          {/* Status quick-switch */}
          {!isDone && (
            <div className="flex gap-2 mt-3">
              {task.status === "todo" && (
                <button
                  onClick={() => onStatusChange("in-progress")}
                  className="text-xs px-2.5 py-1 rounded-md bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 transition-colors"
                >
                  Start
                </button>
              )}
              {task.status === "in-progress" && (
                <button
                  onClick={() => onStatusChange("todo")}
                  className="text-xs px-2.5 py-1 rounded-md bg-gray-700/50 text-gray-400 hover:bg-gray-700 transition-colors"
                >
                  Pause
                </button>
              )}
              <button
                onClick={() => onStatusChange("done")}
                className="text-xs px-2.5 py-1 rounded-md bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 transition-colors"
              >
                Complete
              </button>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={onEdit}
            className="p-1.5 rounded-md text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 rounded-md text-gray-500 hover:text-red-400 hover:bg-gray-800 transition-colors"
            title="Delete"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
