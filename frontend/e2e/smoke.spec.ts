import { test, expect } from "@playwright/test";

test.describe("dashboard", () => {
  test("redirects / to /dashboard", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/dashboard/);
  });

  test("renders KPI cards", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText("Total Revenue")).toBeVisible();
    await expect(page.getByText("Total Orders")).toBeVisible();
    await expect(page.getByText("Avg Order Value")).toBeVisible();
    await expect(page.getByText("Delivery Rate")).toBeVisible();
  });

  test("renders revenue chart", async ({ page }) => {
    await page.goto("/dashboard");
    await expect(page.getByText("Monthly Revenue")).toBeVisible();
  });
});

test.describe("orders", () => {
  test("renders orders page", async ({ page }) => {
    await page.goto("/dashboard/orders");
    await expect(page.getByText("Recent Orders")).toBeVisible();
  });
});
