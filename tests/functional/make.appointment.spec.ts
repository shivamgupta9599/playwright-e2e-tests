import { test, expect } from "@playwright/test"; // playwright test runner and assertion library

test.describe("Make Appointment Tests", () => {
  test.beforeEach("login with valid credentials", async ({ page }) => {
    // Go to the home page before each test
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
//assert if the title is correct
     await expect(page).toHaveTitle("CURA Healthcare Service");
   
    await page.click("#btn-make-appointment");
    await page.fill("#txt-username", "John Doe");
    await page.fill("#txt-password", "ThisIsNotAPassword");
    await page.click("#btn-login");
  
  
    
  });

  //Test goes here  



  test("Should book an appointment with non-default values", async ({
    page,
  }) => {
    // Click on the "Make an Appointment" button
    await page
      .getByLabel("Facility")
      .selectOption("Hongkong CURA Healthcare Center");

    //assert if the correct facility is selected
    await expect(page.getByLabel("Facility")).toHaveValue(
      "Hongkong CURA Healthcare Center",
    );

    // Check the "Apply for hospital readmission" checkbox
    await page
      .getByRole("checkbox", { name: "Apply for hospital readmission" })
      .check();

    // Select the "Medicaid" radio button
    await page.getByRole("radio", { name: "Medicaid" }).check();
    // Click on the "Visit Date" input field and select a date from the calendar
    await page.getByRole("textbox", { name: "Visit Date (Required)" }).click();

    // Click on the calendar icon to open the date picker
    await page.locator(".input-group-addon").click();
    // Select a date (e.g., the 1st of the month)
    await page.getByRole("columnheader", { name: "»" }).click();
    // Click on the desired date (e.g., the 1st of the month)
    await page.getByRole("cell", { name: "1" }).nth(1).click();
    // Enter a comment in the "Comment" textarea
    await page.getByRole("textbox", { name: "Comment" }).click();
    // Fill in the comment field
    await page
      .getByRole("textbox", { name: "Comment" })
      .fill("Shivam Appointment");
    // Click on the "Book Appointment" button
    await page.getByRole("button", { name: "Book Appointment" }).click();
    
    await expect(page.locator('h2')).toContainText('Appointment Confirmation');
    await page.getByRole('link', { name: 'Go to Homepage' }).click();
    await page.locator('#menu-toggle').click();
    await page.getByRole('link', { name: 'Logout' }).click();
    await expect(page.locator('h1')).toContainText('CURA Healthcare Service');
   
  });

});

