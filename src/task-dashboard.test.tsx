import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";

import { TaskDashboard } from "@/components/task-dashboard";

beforeEach(() => {
  localStorage.clear();
});

describe("Todo interface", () => {
  it("adds a task and updates the remaining count", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);

    await user.type(screen.getByLabelText("Tên công việc"), "Mua sữa");
    await user.click(screen.getByRole("button", { name: "Thêm" }));

    expect(screen.getByText("Mua sữa")).toBeInTheDocument();
    expect(screen.getByText("Còn 1 việc")).toBeInTheDocument();
  });

  it("shows a validation error and does not add a whitespace-only task", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);

    await user.type(screen.getByLabelText("Tên công việc"), "   ");
    await user.click(screen.getByRole("button", { name: "Thêm" }));

    expect(screen.getByText(/phải dài từ 1 đến 100 ký tự/)).toBeInTheDocument();
    expect(screen.getByText("Còn 0 việc")).toBeInTheDocument();
  });

  it("marks a task complete, filters it, and deletes it", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);
    await user.type(screen.getByLabelText("Tên công việc"), "Nộp báo cáo");
    await user.click(screen.getByRole("button", { name: "Thêm" }));
    await user.click(screen.getByRole("checkbox", { name: "Nộp báo cáo" }));

    expect(screen.getByText("Còn 0 việc")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Chưa xong" }));
    expect(screen.queryByText("Nộp báo cáo")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Đã xong" }));
    expect(screen.getByText("Nộp báo cáo")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Xóa" }));
    expect(screen.queryByText("Nộp báo cáo")).not.toBeInTheDocument();
  });

  it("restores saved tasks when the dashboard mounts again", async () => {
    const user = userEvent.setup();
    const firstRender = render(<TaskDashboard />);
    await user.type(screen.getByLabelText("Tên công việc"), "Đọc chương 2");
    await user.click(screen.getByRole("button", { name: "Thêm" }));
    firstRender.unmount();

    render(<TaskDashboard />);
    expect(await screen.findByText("Đọc chương 2")).toBeInTheDocument();
  });

  it("clears only completed tasks when clicking Dọn việc hoàn thành", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);

    await user.type(screen.getByLabelText("Tên công việc"), "Làm bài tập");
    await user.click(screen.getByRole("button", { name: "Thêm" }));
    await user.type(screen.getByLabelText("Tên công việc"), "Ôn tập");
    await user.click(screen.getByRole("button", { name: "Thêm" }));

    expect(
      screen.queryByRole("button", { name: "Dọn việc hoàn thành" }),
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("checkbox", { name: "Làm bài tập" }));
    await user.click(
      screen.getByRole("button", { name: "Dọn việc hoàn thành" }),
    );

    expect(screen.queryByText("Làm bài tập")).not.toBeInTheDocument();
    expect(screen.getByText("Ôn tập")).toBeInTheDocument();
    expect(screen.getByText("Còn 1 việc")).toBeInTheDocument();
  });

  it("updates the character counter while typing and highlights over-limit titles", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);

    expect(screen.getByText("0/100 ký tự")).toBeInTheDocument();

    const input = screen.getByLabelText("Tên công việc");
    await user.type(input, "  Mua sữa  ");
    expect(screen.getByText("7/100 ký tự")).toBeInTheDocument();

    await user.clear(input);
    await user.type(input, "a".repeat(101));
    expect(screen.getByText("101/100 ký tự")).toBeInTheDocument();
  });

  it("filters displayed tasks by search keyword", async () => {
    const user = userEvent.setup();
    render(<TaskDashboard />);

    await user.type(screen.getByLabelText("Tên công việc"), "Học Toán");
    await user.click(screen.getByRole("button", { name: "Thêm" }));
    await user.type(screen.getByLabelText("Tên công việc"), "Đọc Văn");
    await user.click(screen.getByRole("button", { name: "Thêm" }));

    await user.type(screen.getByLabelText("Tìm kiếm công việc"), "toán");

    expect(screen.getByText("Học Toán")).toBeInTheDocument();
    expect(screen.queryByText("Đọc Văn")).not.toBeInTheDocument();
  });
});
