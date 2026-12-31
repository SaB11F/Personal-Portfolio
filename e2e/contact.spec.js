const { test, expect } = require("@playwright/test");

const CONTACT_URL = "**/api/contact";

const fillForm = async (page) => {
  await page.locator("#contact-name").fill("Ada");
  await page.locator("#contact-email").fill("ada@example.com");
  await page.locator("#contact-message").fill("Hello");
};

test.describe("Contact form", () => {
  test.beforeEach(async ({ page }) => {
    await page.route("**/api/health", (route) => route.fulfill({ json: {} }));
    await page.goto("/");

    // Text typed before React hydrates is lost, so wait until the form reacts.
    await expect(async () => {
      await page.getByRole("button", { name: "Send Message" }).click();
      await expect(
        page.getByText("Name, email, and message are required.")
      ).toBeVisible({ timeout: 1000 });
    }).toPass();
  });

  test("submits the message and confirms delivery", async ({ page }) => {
    let payload;
    await page.route(CONTACT_URL, (route) => {
      payload = route.request().postDataJSON();
      return route.fulfill({
        status: 201,
        json: { message: "Message sent successfully.", delivered: true },
      });
    });

    await fillForm(page);
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByText("Message sent successfully.")).toBeVisible();
    expect(payload).toMatchObject({ name: "Ada", email: "ada@example.com", message: "Hello" });
  });

  test("keeps the message when sending fails", async ({ page }) => {
    await page.route(CONTACT_URL, (route) =>
      route.fulfill({ status: 503, json: { message: "Try again later." } })
    );

    await fillForm(page);
    await page.getByRole("button", { name: "Send Message" }).click();

    await expect(page.getByText("Try again later.")).toBeVisible();
    await expect(page.locator("#contact-message")).toHaveValue("Hello");
  });
});
