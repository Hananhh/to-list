"use client";

import { useMemo, useState, useSyncExternalStore } from "react";

import { TaskForm } from "@/components/task-form";
import { TaskList } from "@/components/task-list";
import {
  clearCompletedTasks,
  countRemaining,
  createTask,
  filterTasks,
  getServerTasksSnapshot,
  getTasksSnapshot,
  removeTask,
  saveTasks,
  searchTasks,
  subscribeToTasks,
  type TodoFilter,
  type TodoTask,
  toggleTask,
} from "@/lib/todo";

const filters: { label: string; value: TodoFilter }[] = [
  { label: "Tất cả", value: "all" },
  { label: "Chưa xong", value: "active" },
  { label: "Đã xong", value: "done" },
];

export function TaskDashboard() {
  const tasks = useSyncExternalStore(
    subscribeToTasks,
    getTasksSnapshot,
    getServerTasksSnapshot,
  );
  const [filter, setFilter] = useState<TodoFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const visibleTasks = useMemo(
    () => searchTasks(filterTasks(tasks, filter), searchQuery),
    [filter, searchQuery, tasks],
  );
  const remaining = countRemaining(tasks);
  const completedCount = tasks.length - remaining;
  const updateTasks = (update: (currentTasks: TodoTask[]) => TodoTask[]) => {
    saveTasks(update(getTasksSnapshot()));
  };

  const addTask = (title: string) => {
    updateTasks((currentTasks) => [
      createTask(title, crypto.randomUUID()),
      ...currentTasks,
    ]);
  };

  const toggleDone = (taskId: string) => {
    updateTasks((currentTasks) => toggleTask(currentTasks, taskId));
  };

  const deleteTask = (taskId: string) => {
    updateTasks((currentTasks) => removeTask(currentTasks, taskId));
  };

  const clearCompleted = () => {
    updateTasks((currentTasks) => clearCompletedTasks(currentTasks));
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E2E8F0] bg-[#FFFFFF] shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-2 md:px-10">
          <div className="flex select-none items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
              <span className="material-symbols-outlined text-[22px]">school</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-[#2563EB] md:text-xl">Việc học của tôi</span>
          </div>

          <span className="text-sm text-[#64748B]">Danh sách cá nhân</span>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[920px] px-4 py-6 md:px-8 md:py-8">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h1 className="text-[28px] font-semibold tracking-tight text-[#0F172A] md:text-[32px]">
              Quản lý công việc học tập hôm nay
            </h1>
            <p className="mt-1 text-sm text-[#475569] md:text-base">
              Giữ vững sự tập trung, hoàn thành từng mục tiêu nhỏ mỗi ngày.
            </p>
          </div>

          <span className="hidden rounded-full border border-[#DBEAFE] bg-[#F8FAFC] px-3 py-1 text-sm text-[#2563EB] sm:inline">
            Tập trung hôm nay
          </span>
        </div>

        <TaskForm onAdd={addTask} />

        <div className="mb-4">
          <label htmlFor="task-search-input" className="sr-only">
            Tìm kiếm công việc
          </label>
          <input
            id="task-search-input"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Tìm kiếm công việc..."
            className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm text-[#0F172A] placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#DBEAFE]"
          />
        </div>

        <div className="mb-4 flex items-center justify-between pb-1">
          <div className="flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1">
            {filters.map((item) => (
              <button
                key={item.value}
                type="button"
                aria-label={item.label}
                aria-pressed={filter === item.value}
                onClick={() => setFilter(item.value)}
                className={`flex items-center gap-1 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  filter === item.value ? "bg-white text-[#2563EB] shadow-sm" : "text-[#475569] hover:bg-[#E2E8F0]/30"
                }`}
              >
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <p aria-live="polite" className="text-sm text-[#64748B]">
              Còn {remaining} việc
            </p>
            {completedCount > 0 ? (
              <button
                type="button"
                onClick={clearCompleted}
                className="rounded-md px-2.5 py-1 text-sm font-medium text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
              >
                Dọn việc hoàn thành
              </button>
            ) : null}
          </div>
        </div>

        <TaskList
          tasks={visibleTasks}
          onToggleDone={toggleDone}
          onDelete={deleteTask}
        />
      </main>

      <footer className="mt-auto border-t border-[#E2E8F0] bg-white py-5">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-xs text-[#64748B] sm:flex-row md:px-10">
          <div className="flex items-center gap-2">
            <span className="font-medium text-[#0F172A]">Việc học của tôi</span>
            <span>• Không gian học tập tập trung &amp; kỷ luật nhẹ nhàng</span>
          </div>
          <span>Dữ liệu được lưu trên thiết bị này</span>
        </div>
      </footer>
    </>
  );
}
