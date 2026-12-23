import { expect, test } from "@playwright/test";

test("homepage hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#hero-section")).toHaveScreenshot("homepage-hero.png");
});

test("pricing cards", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#pricing-section")).toHaveScreenshot("pricing-cards.png");
});

test("mobile navigation and hero", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator("#hero-section")).toHaveScreenshot("mobile-nav.png");
});
