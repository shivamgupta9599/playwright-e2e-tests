import { test, expect } from "@playwright/test";

 test("Go to amazon and search iphone and print all the iphone prices", async ({ page }) => {
    // Go to the home page
    await page.goto("https://www.amazon.in/");

    // Assert if the title is correct
    await expect(page).toHaveTitle("Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in");

    // Enter search term "iphone" in the search bar
    await page.fill("#twotabsearchtextbox", "iphone");  

    // Click on the search button
    await page.click("#nav-search-submit-button");

    // Wait for the search results to load
    await page.waitForSelector('.s-main-slot');

    // Get all the prices of the search results
    const prices = await page.locator('.a-price-whole').allTextContents();  

    console.log("All iPhone Prices:", prices);

    // click 2nd iphone from the search results
    await page.click("(//span[@class='a-size-medium a-color-base a-text-normal'])[2]");
// add to cart
    await page.click("#add-to-cart-button");    
        




   
}); 


