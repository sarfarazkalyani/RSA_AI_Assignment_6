import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(process.env.EVENTHUB_EMAIL);
  await page.getByLabel("Password").fill(process.env.EVENTHUB_PASSWORD);
  await page.getByRole("button", { name: "Sign In" }).click();
});

test("Shows Browse Events after sign-in", async ({ page }) => {
  await expect(page.getByRole("link", { name: "Browse Events →" })).toBeVisible();
});

test("Browse Events opens the events page", async ({ page }) => {
  await page.getByRole("link", { name: "Browse Events →" }).click();
  await expect(page).toHaveURL("/events");
});
