import { expect, test } from "@playwright/test";

test("creates a todo from the dashboard", async ({ page }) => {
  const stamp = Date.now();
  const title = `Validate personal dashboard ${stamp}`;
  await page.goto("/");
  await page.getByRole("button", { name: /^Todos/ }).click();
  await page.getByLabel("Title", { exact: true }).fill(title);
  await page.getByLabel("Notes", { exact: true }).fill("Created by Playwright");
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByLabel(`Title for ${title}`)).toBeVisible();
});

test("manages todo progress, filters, context, and delete confirmation", async ({ page }) => {
  const stamp = Date.now();
  const title = `Filterable task ${stamp}`;

  await page.goto("/");
  await page.getByRole("button", { name: /^Todos/ }).click();
  await page.getByLabel("Title", { exact: true }).fill(title);
  await page.getByLabel("Notes", { exact: true }).fill("Created by Playwright");
  await page.getByRole("button", { name: "Add" }).click();
  const item = page.locator("article", { has: page.getByLabel(`Title for ${title}`) });
  await expect(item).toBeVisible();

  await item.getByLabel("Priority").selectOption("high");
  await item.getByLabel("Tags").fill("dashboard, playwright");
  await item.getByLabel("Tags").blur();
  await item.getByLabel("Target date").fill("2000-01-01");
  await expect(item.getByText("Overdue")).toBeVisible();

  await page.getByLabel("Priority").first().selectOption("high");
  await page.getByLabel("Tag").fill("dashboard");
  await page.getByLabel("Timing").selectOption("overdue");
  await expect(page.getByLabel(`Title for ${title}`)).toBeVisible();

  await item.getByRole("button", { name: "Complete" }).click();
  await page.getByLabel("Timing").selectOption("");
  await page.getByLabel("Status").selectOption("completed");
  await expect(page.getByLabel(`Title for ${title}`)).toBeVisible();
  await page.locator("article", { has: page.getByLabel(`Title for ${title}`) }).getByRole("button", { name: "Reopen" }).click();
  await page.getByLabel("Status").selectOption("active");
  await expect(page.getByLabel(`Title for ${title}`)).toBeVisible();

  page.once("dialog", async (dialog) => {
    expect(dialog.message()).toContain(title);
    await dialog.accept();
  });
  await page.locator("article", { has: page.getByLabel(`Title for ${title}`) }).getByRole("button", { name: "Delete" }).click();
  await expect(page.getByLabel(`Title for ${title}`)).toHaveCount(0);
});
