"use client";

import { useState, type FormEvent } from "react";

type TaskFormProps = {
  onAdd: (title: string) => void;
};

const validateTitle = (title: string) => {
  const trimmed = title.trim();
  if (trimmed.length < 1 || trimmed.length > 100) {
    return "Tên công việc phải dài từ 1 đến 100 ký tự sau khi bỏ khoảng trắng.";
  }
  return "";
};

export function TaskForm({ onAdd }: TaskFormProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const trimmedLength = value.trim().length;
  const isTooLong = trimmedLength > 100;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError = validateTitle(value);

    if (nextError) {
      setError(nextError);
      return;
    }

    onAdd(value.trim());
    setValue("");
    setError("");
  };

  return (
    <section className="mb-8 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-sm transition-all duration-200 focus-within:border-[#2563EB] focus-within:ring-2 focus-within:ring-[#DBEAFE]">
      <form onSubmit={handleSubmit} className="flex flex-col items-stretch gap-2 sm:flex-row" noValidate>
        <div className="relative flex-1">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor="task-title-input" className="block text-sm font-semibold text-[#0F172A]">
              Tên công việc
            </label>
            <span
              className={`text-xs font-medium ${
                isTooLong ? "text-[#DC2626]" : "text-[#64748B]"
              }`}
            >
              {trimmedLength}/100 ký tự
            </span>
          </div>

          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[20px] text-[#64748B]">
              edit_note
            </span>
            <input
              id="task-title-input"
              name="task-title-input"
              type="text"
              value={value}
              onBlur={() => {
                const nextError = validateTitle(value);
                setError(nextError);
              }}
              onChange={(event) => {
                const nextValue = event.target.value;
                setValue(nextValue);
                if (error) setError(validateTitle(nextValue));
              }}
              placeholder="Nhập tên bài tập hoặc công việc học mới..."
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "task-title-error" : undefined}
              className="w-full rounded-lg border-0 bg-transparent py-3 pl-10 pr-4 text-base text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none"
            />
          </div>

          {error ? (
            <p id="task-title-error" className="mt-2 text-sm text-[#DC2626]">{error}</p>
          ) : null}
        </div>

        <button
          type="submit"
          className="mt-8 flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1D4ED8] active:scale-[0.99]"
        >
          <span aria-hidden="true" className="material-symbols-outlined text-[20px]">add</span>
          <span>Thêm</span>
        </button>
      </form>
    </section>
  );
}
