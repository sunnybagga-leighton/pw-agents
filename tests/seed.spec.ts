import { test, expect } from "@playwright/test";

test("seed: homepage loads", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Restful-booker-platform demo");
});