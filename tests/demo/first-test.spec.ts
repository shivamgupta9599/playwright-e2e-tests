import{test,expect}from'@playwright/test';   // playwright test runner and assertion library

test("Should load home page with correct title", async ({ page }) => {
        // Go to the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // Assert if the title is correct
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // Assert header text
    await expect(page.locator('//h1')).toHaveText('CURA Healthcare Service')
});
// Go to the home page

 
