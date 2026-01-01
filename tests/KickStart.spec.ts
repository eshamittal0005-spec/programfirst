import { test, expect } from "@playwright/test";

test("Kick Start with playwright", async ({ page }) => {
  // 1. Open a website
  await page.goto("https://example.com");

  // 2. Check page title
  const title = await page.title();
  expect(title).toBe("Example Domain"); // assertion

  // 3. Optional: take a screenshot
  await page.screenshot({ path: "example.png" });
});
