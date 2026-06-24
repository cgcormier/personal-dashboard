import { expect, test } from "@playwright/test";

test("dashboard shell renders module navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Personal Dashboard")).toBeVisible();
  await expect(page.getByRole("button", { name: /Todos/ })).toBeVisible();
});
