import { test, expect } from "@playwright/test"; // playwright test runner and assertion library

test.describe("Login Tests", () => {

    test.beforeEach(async ({ page }) => {
        // Go to the home page before each test
        await page.goto("https://katalon-demo-cura.herokuapp.com/");
 await page.click("#btn-make-appointment");
     //   Enter valid username and password
    // await page.fill("#txt-username", "John Doe");
    // await page.fill("#txt-password", "ThisIsNotAPassword");
    //   await page.click("#btn-login"); 

        
    });
    

        test("Should load home page with correct title", async ({ page }) => {
    // Go to the home page
    await page.goto("https://katalon-demo-cura.herokuapp.com/");

    // Assert if the title is correct
    await expect(page).toHaveTitle("CURA Healthcare Service");

    // Assert header text
    await expect(page.locator("//h1")).toHaveText("CURA Healthcare Service");

    // Click on the "Make an Appointment" button
    await page.click("#btn-make-appointment");

    // Enter valid username and password
    await page.fill("#txt-username", "John Doe");
    await page.fill("#txt-password", "ThisIsNotAPassword");
   
    // Click on the login button
    await page.click("#btn-login");
    
      "Login failed! Please ensure the username and password are valid."
      

  

    });


    test("Should show error message for invalid login", async ({ page }) => {
        // unsuccessful login attempt with invalid credentials
          await page.click("#btn-make-appointment");
        await page.fill("#txt-username", "invalidUser");
        await page.fill("#txt-password", "invalidPass");
        await page.click("#btn-login");

 });             

test("Should show error message for empty login fields", async ({ page }) => {
    // unsuccessful login attempt with empty fields
       await page.click("#btn-make-appointment");
    await page.click("#btn-login"); 

 }); 

// test("Should book an appointment after successful login", async ({ page }) => {



//  await page.click("#btn-make-appointment");

    

// await page.getByLabel('Facility').selectOption('Hongkong CURA Healthcare Center');

// //assert if the correct facility is selected
// await expect(page.getByLabel('Facility')).toHaveValue('Hongkong CURA Healthcare Center');
// await page.getByRole('checkbox', { name: 'Apply for hospital readmission' }).check();
// await page.getByRole('radio', { name: 'Medicaid' }).check();
// await page.getByRole('textbox', { name: 'Visit Date (Required)' }).click();
// await page.locator('.input-group-addon').click();
// await page.getByRole('columnheader', { name: '»' }).click();
// await page.getByRole('cell', { name: '1' }).nth(1).click();
// await page.getByRole('textbox', { name: 'Comment' }).click();
// await page.getByRole('textbox', { name: 'Comment' }).fill('Shivam Appointment');
// await page.getByRole('textbox', { name: 'Comment' }).click();
// await page.getByRole('button', { name: 'Book Appointment' }).click();
// await page.getByRole('heading', { name: 'Appointment Confirmation' }).click();

// //Assert if the appointment confirmation page is displayed
// await expect(page.getByRole('heading', { name: 'Appointment Confirmation' })).toBeVisible();    
// await page.getByRole('link', { name: 'Go to Homepage' }).click();
// await page.locator('#menu-toggle').click();
// await page.getByRole('link', { name: 'Logout' }).click();



//     }); 

    }); 

