import { test, expect } from "@playwright/test"; // playwright test runner and assertion library

/**
 * Scanario
 * 1. Login with valid credentials
 * GET A LIST OF PRODUCTS WITH ITS PRICE 
 * ASSERT THAT ALL PRODUCT HAVE NON-ZERO DOLLAR VALUE   
 * 
 */

test.describe("Inventory Tests", () => {
  test.beforeEach("login with valid credentials", async ({ page }) => {
    // Go to the home page before each test
    await page.goto("https://www.saucedemo.com/");
    //assert if the title is correct
    await expect(page).toHaveTitle("Swag Labs");    
 await page.goto('https://www.saucedemo.com/');
await page.locator('[data-test="username"]').fill('standard_user');
await page.locator('[data-test="password"]').fill('secret_sauce');
await page.locator('[data-test="login-button"]').click();


  });

    test("Should display products with non-zero price", async ({ page }) => {   
    // Get a list of all products and their prices
    const products = await page.getByTestId("product-item").all();  
    for (const product of products) {
      const priceText = await product.getByTestId("product-price").textContent();
      const price = parseFloat(priceText?.replace("$", "") || "0"); 
        // Assert that the price is greater than zero

        expect(price).toBeGreaterThan(0);   

        console.log(`Product: ${await product.getByTestId("product-name").textContent()}, Price: ${price}`);
    

    }
});   
    });






