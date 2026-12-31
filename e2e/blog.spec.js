const { test, expect } = require("@playwright/test");

/**
 * Smoke tests for the /blog page. React Native Web renders to <div>s, so these
 * target stable visible text rather than ARIA roles.
 */
test.describe("Blog page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/blog");
  });

  test("renders the featured hero", async ({ page }) => {
    await expect(page).toHaveTitle(/Rene Kolednik/);
    await expect(page.getByText("Say your idea")).toBeVisible();
    await expect(page.getByText("LATEST FROM LINKEDIN")).toBeVisible();
  });

  test("lists LinkedIn posts that link to LinkedIn", async ({ page }) => {
    await expect(page.getByText("More LinkedIn posts")).toBeVisible();
    await expect(
      page.getByRole("link", { name: /Silver Recognition for my greenhouse/ })
    ).toHaveAttribute("href", /linkedin\.com\/feed\/update\/urn:li:activity:\d+/);
  });

  test("reuses the site navigation and footer", async ({ page }) => {
    await expect(page.getByText("LET'S TALK")).toBeVisible();
    await expect(
      page.getByText("Engineered for the future.")
    ).toBeVisible();
  });
});
