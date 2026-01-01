import{test, expect} from "@playwright/test";
test("Verify the Browser", async ({page})=>{

    await page.goto("https://www.orangehrm.com/");
     await page.waitForLoadState("domcontentloaded");
  await  expect(page).toHaveTitle("Human Resources Management System |HRMS| Orange|HRM");

})
    
