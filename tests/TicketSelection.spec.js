import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill(process.env.EVENTHUB_EMAIL);
  await page.getByLabel("Password").fill(process.env.EVENTHUB_PASSWORD);
  await page.getByRole("button", { name: "Sign In" }).click();
  await page.getByRole("link", { name: "Browse Events →" }).click();
  await expect(page).toHaveURL("/events");
  const eventCard = page.getByTestId("event-card").filter({ hasText: "Hollywood Monsoon Night — Los Angeles" });
  await eventCard.getByRole("link", { name: "Book Now" }).click();
});

test("The booking form starts at one ticket", async ({ page }) => {
  await expect(page.locator("#ticket-count")).toHaveText("1");
});

test("Clicking plus twice increases the ticket count to three", async ({ page }) => {
  await page.getByRole("button", { name: "+" }).click();
  await page.getByRole("button", { name: "+" }).click();
  await expect(page.locator("#ticket-count")).toHaveText("3");
});
