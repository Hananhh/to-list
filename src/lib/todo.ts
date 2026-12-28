export type TodoTask = {
  id: string;
  title: string;
  completed: boolean;
};

export type TodoFilter = "all" | "active" | "done";

const emptyTasks: TodoTask[] = [];
const taskSubscribers = new Set<() => void>();
let cachedStorageValue: string | null | undefined;
let cachedTasks = emptyTasks;

export function createTask(title: string, id: string): TodoTask {
  const trimmedTitle = title.trim();
  if (trimmedTitle.length < 1 || trimmedTitle.length > 100) {
    throw new Error("Tên công việc phải dài từ 1 đến 100 ký tự.");
  }

  return { id, title: trimmedTitle, completed: false };
}

export function toggleTask(tasks: TodoTask[], id: string): TodoTask[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, completed: !task.completed } : task,
  );
}

export function removeTask(tasks: TodoTask[], id: string): TodoTask[] {
  return tasks.filter((task) => task.id !== id);
}

export function clearCompletedTasks(tasks: TodoTask[]): TodoTask[] {
  return tasks.filter((task) => !task.completed);
}

export function filterTasks(
  tasks: TodoTask[],
  filter: TodoFilter,
): TodoTask[] {
  if (filter === "active") return tasks.filter((task) => !task.completed);
  if (filter === "done") return tasks.filter((task) => task.completed);
  return tasks;
}

export function searchTasks(tasks: TodoTask[], query: string): TodoTask[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return tasks;
  return tasks.filter((task) => task.title.toLowerCase().includes(normalized));
}

export function countRemaining(tasks: TodoTask[]): number {
  return tasks.filter((task) => !task.completed).length;
}

function isTodoTask(value: unknown): value is TodoTask {
  if (typeof value !== "object" || value === null) return false;
  if (!("id" in value) || !("title" in value) || !("completed" in value)) {
    return false;
  }

  return (
    typeof value.id === "string" &&
    typeof value.title === "string" &&
    typeof value.completed === "boolean"
  );
}

export function loadTasks(
  storage: Pick<Storage, "getItem"> = window.localStorage,
): TodoTask[] {
  let saved: unknown;
  try {
    saved = JSON.parse(storage.getItem("todos") ?? "[]");
  } catch {
    return [];
  }

  return Array.isArray(saved) ? saved.filter(isTodoTask) : [];
}

export function subscribeToTasks(onStoreChange: () => void): () => void {
  taskSubscribers.add(onStoreChange);
  window.addEventListener("storage", onStoreChange);

  return () => {
    taskSubscribers.delete(onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function getTasksSnapshot(): TodoTask[] {
  const saved = window.localStorage.getItem("todos");
  if (saved !== cachedStorageValue) {
    cachedStorageValue = saved;
    cachedTasks = loadTasks({ getItem: () => saved });
  }

  return cachedTasks;
}

export function getServerTasksSnapshot(): TodoTask[] {
  return emptyTasks;
}

export function saveTasks(tasks: TodoTask[]): void {
  const serialized = JSON.stringify(tasks);
  window.localStorage.setItem("todos", serialized);
  cachedStorageValue = serialized;
  cachedTasks = tasks;
  taskSubscribers.forEach((onStoreChange) => onStoreChange());
}
