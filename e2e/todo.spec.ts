import { expect, test } from "@playwright/test";

test("adds, completes, and filters a task", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Tên công việc").fill("Nộp báo cáo");
  await page.getByRole("button", { name: "Thêm" }).click();
  await page.getByRole("checkbox", { name: "Nộp báo cáo" }).check();

  await expect(page.getByText("Còn 0 việc")).toBeVisible();
  await page.getByRole("button", { name: "Chưa xong" }).click();
  await expect(page.getByText("Nộp báo cáo")).toHaveCount(0);
  await page.getByRole("button", { name: "Đã xong" }).click();
  await expect(page.getByText("Nộp báo cáo")).toBeVisible();
});

test("keeps the task after the page reloads", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Tên công việc").fill("Ôn thi cuối kỳ");
  await page.getByRole("button", { name: "Thêm" }).click();
  await page.reload();

  await expect(page.getByText("Ôn thi cuối kỳ")).toBeVisible();
  await expect(page.getByText("Còn 1 việc")).toBeVisible();
});
