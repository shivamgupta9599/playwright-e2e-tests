import { test, expect } from "@playwright/test"; // playwright test runner and assertion library

test.describe("Make Appointment Tests", () => {
  test.beforeEach("login with valid credentials", async ({ page }) => {
    // Go to the home page before each test
    await page.goto("https://katalon-demo-cura.herokuapp.com/");
//assert if the title is correct
     await expect(page).toHaveTitle("CURA Healthcare Service");

  await page.getByRole('link', { name: 'Make Appointment' }).press("Enter");
//  await page.getByRole('link', { name: 'Make Appointment' }).dblclick();
// await page.getByRole('link', { name: 'Make Appointment' }).click({ button: 'right' });
 // await page.getByRole('link', { name: 'Make Appointment' }).click({ button: 'right' });
 // await page.getByRole('link', { name: 'Make Appointment' }).hover();

/** ELEMTent : Test box
    1.clear/click before fill
    2.✅fill
    3.✅pressSequentially  (slow typing) )
    */

    //await page.click("#btn-make-appointment");
      
    await page.getByLabel("Username").clear();
    await page.getByLabel("Username").fill("John Doe");
   // await page.getByLabel("Password").fill("ThisIsNotAPassword");
    await page.getByLabel("Password").pressSequentially("ThisIsNotAPassword", { delay: 100 });
    await page.getByRole("button", { name: "Login" }).click();  

    // await page.fill("#txt-username", "John Doe");
    // await page.fill("#txt-password", "ThisIsNotAPassword");
    // await page.click("#btn-login");
  
  
    
  });

  //Test goes here  



  test("Should book an appointment with non-default values", async ({
    page,
  }) => {
    // Click on the "Make an Appointment" button
/**
 * Element : Dropdown
1.Assert default options
2.Select option by /label
/index
3.Assert the count 
4.Get all dropdown values 
 */
// Dropdown
//Assert default option 
   // await expect(page.getByLabel("Facility")).toHaveValue("Tokyo CURA Healthcare Center");
    //Select option by label

    await page.getByLabel("Facility").selectOption("Hongkong CURA Healthcare Center");
   // await page.getByLabel("Facility").selectOption({"label": "Seoul CURA Healthcare Center"});
   //   await page.getByLabel("Facility").selectOption({"index": 0});

   //assert the count 
    await expect(page.getByLabel("Facility").locator("option")).toHaveCount(3);



    // Get all dropdown values
    const options = await page.getByLabel("Facility").locator("option").allTextContents();
    console.log("Dropdown options:", options);  
    

    //assert if the correct facility is selected
    await expect(page.getByLabel("Facility")).toHaveValue(
      "Hongkong CURA Healthcare Center",
    );


    /** 
     * Assert the default option - to be checked/unchecked 
     * 2. Check/uncheck the checkbox
     * 3. Assert the checkbox state
     */ 



    // Check the "Apply for hospital readmission" checkbox
    await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).check();
     await page.getByRole("checkbox", { name: "Apply for hospital readmission" }).uncheck();

    // Select the "Medicaid" radio button
   // await page.getByRole("radio", { name: "Medicare" }).check();
    
    await expect(page.getByRole("radio", { name: "Medicare" })).toBeChecked();

    await page.getByRole("radio", { name: "Medicaid" }).check();
    await expect(page.getByRole("radio", { name: "Medicare" })).not.toBeChecked();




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
    await page.locator('#menu-toggle').click({timeout: 50_000});
   // await page.getByRole('link', { name: 'Logout' }).click();
    await page.getByRole('link', { name: 'Logout' }).click({timeout: 50_000});
    await expect(page.locator('h1')).toContainText('CURA Healthcare Service');
   
  });

});

