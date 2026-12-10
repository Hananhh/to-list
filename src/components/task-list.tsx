import { TaskItem } from "@/components/task-item";
import type { TodoTask } from "@/lib/todo";

type TaskListProps = {
  tasks: TodoTask[];
  onToggleDone: (taskId: string) => void;
  onDelete: (taskId: string) => void;
};

export function TaskList({ tasks, onToggleDone, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <section aria-label="Danh sách công việc" className="mb-10">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-white px-6 py-12 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#EFF6FF] text-[#2563EB]">
            <span className="material-symbols-outlined text-[32px]">task_alt</span>
          </div>
          <h3 className="mb-1 text-xl font-semibold text-[#0F172A]">
            Chưa có công việc trong mục này
          </h3>
          <p className="max-w-md text-sm text-[#475569]">
            Thêm một công việc để bắt đầu theo dõi tiến độ học tập của bạn.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Danh sách công việc" className="mb-10 space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleDone={onToggleDone}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
