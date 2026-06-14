import { test, expect } from "@playwright/test";

test.describe("Inventory Tests", () => {

  test.beforeEach(async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
  });

  test("Print all prices and validate non-zero", async ({ page }) => {

    await page.waitForSelector('.inventory_item');

    const prices = await page.locator('.inventory_item_price').allTextContents();

    console.log("All Prices:", prices);

    const numericPrices = prices.map(p => parseFloat(p.replace('$', '')));

    for (const price of numericPrices) {
      expect(price).toBeGreaterThan(0);
    }
  });

  test("Validate inventory item count", async ({ page }) => {

    await page.waitForSelector('.inventory_item');

    const items = await page.locator('.inventory_item').count();

    console.log("Total Inventory Items:", items);

    expect(items).toBe(6);

  });

});  // End of Inventory Tests