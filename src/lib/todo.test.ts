import { beforeEach, describe, expect, it } from "vitest";

import {
  clearCompletedTasks,
  countRemaining,
  createTask,
  filterTasks,
  loadTasks,
  removeTask,
  searchTasks,
  toggleTask,
  type TodoTask,
} from "./todo";

const tasks: TodoTask[] = [
  { id: "1", title: "Ôn bài", completed: false },
  { id: "2", title: "Đọc sách", completed: true },
];

describe("createTask", () => {
  it("rejects empty and whitespace-only titles", () => {
    expect(() => createTask("", "1")).toThrow();
    expect(() => createTask("   ", "1")).toThrow();
  });

  it("trims a valid title and creates an active task", () => {
    expect(createTask("  Ôn bài  ", "1")).toEqual({
      id: "1",
      title: "Ôn bài",
      completed: false,
    });
  });

  it("accepts titles with 1 and 100 characters", () => {
    expect(createTask("a", "1").title).toHaveLength(1);
    expect(createTask("a".repeat(100), "2").title).toHaveLength(100);
  });

  it("rejects titles longer than 100 characters after trimming", () => {
    expect(() => createTask("a".repeat(101), "1")).toThrow();
    expect(() => createTask(` ${"a".repeat(101)} `, "1")).toThrow();
  });
});

describe("task list operations", () => {
  it("toggles the matching task without mutating the original list", () => {
    expect(toggleTask(tasks, "1")[0].completed).toBe(true);
    expect(tasks[0].completed).toBe(false);
    expect(toggleTask(tasks, "missing")).toEqual(tasks);
  });

  it("removes only the task with the requested id", () => {
    expect(removeTask(tasks, "1")).toEqual([tasks[1]]);
    expect(removeTask(tasks, "missing")).toEqual(tasks);
  });

  it("filters all, active, and completed tasks", () => {
    expect(filterTasks(tasks, "all")).toEqual(tasks);
    expect(filterTasks(tasks, "active")).toEqual([tasks[0]]);
    expect(filterTasks(tasks, "done")).toEqual([tasks[1]]);
  });

  it("counts only unfinished tasks", () => {
    expect(countRemaining([])).toBe(0);
    expect(countRemaining(tasks)).toBe(1);
  });

  it("clears only completed tasks without mutating the original list", () => {
    expect(clearCompletedTasks(tasks)).toEqual([tasks[0]]);
    expect(tasks).toHaveLength(2);
  });

  it("searches tasks case-insensitively and ignores surrounding whitespace", () => {
    expect(searchTasks(tasks, "")).toEqual(tasks);
    expect(searchTasks(tasks, "   ")).toEqual(tasks);
    expect(searchTasks(tasks, "  sách ")).toEqual([tasks[1]]);
    expect(searchTasks(tasks, "không có")).toEqual([]);
  });
});

describe("loadTasks", () => {
  beforeEach(() => localStorage.clear());

  it("loads saved tasks from the todos key", () => {
    localStorage.setItem("todos", JSON.stringify(tasks));
    expect(loadTasks()).toEqual(tasks);
  });

  it("returns an empty list for invalid JSON or an invalid saved shape", () => {
    localStorage.setItem("todos", "{hỏng");
    expect(loadTasks()).toEqual([]);

    localStorage.setItem("todos", JSON.stringify({ title: "Không phải danh sách" }));
    expect(loadTasks()).toEqual([]);

    localStorage.setItem("todos", JSON.stringify([{ id: 1, title: "Sai", completed: false }]));
    expect(loadTasks()).toEqual([]);
  });
});
