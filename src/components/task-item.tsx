import type { TodoTask } from "@/lib/todo";

type TaskItemProps = {
  task: TodoTask;
  onToggleDone: (taskId: string) => void;
  onDelete: (taskId: string) => void;
};

export function TaskItem({ task, onToggleDone, onDelete }: TaskItemProps) {
  return (
    <article
      data-testid="task-item"
      className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-all duration-150 ${
        task.completed
          ? "border-[#E2E8F0] bg-[#F8FAFC] opacity-80 hover:opacity-100"
          : "border-[#E2E8F0] bg-white hover:shadow-[0_10px_25px_-5px_rgba(37,99,235,0.06)]"
      }`}
    >
      <div className="flex min-w-0 flex-1 items-center gap-4">
        <input
          type="checkbox"
          checked={task.completed}
          aria-label={task.title}
          onChange={() => onToggleDone(task.id)}
          className="h-5 w-5 shrink-0 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
        />
        <h2
          className={`min-w-0 flex-1 truncate text-base font-medium ${
            task.completed
              ? "text-[#94A3B8] line-through"
              : "text-[#0F172A]"
          }`}
        >
          {task.title}
        </h2>
      </div>

      <div className="flex shrink-0 items-center text-[#475569]">
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium transition-colors hover:bg-[#FEF2F2] hover:text-[#DC2626]"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[18px]">delete</span>
          <span>Xóa</span>
        </button>
      </div>
    </article>
  );
}
