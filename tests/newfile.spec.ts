import {test, expect} from "@playwright/test";
test("Verify pages Title",async({page})=>{

 await page.goto("https://uat.grovercare.com/");

 let title: string = await page.title();
 console.log(title);
 await expect(page).toHaveTitle("Grover Insurance Brokers Pvt. Ltd.");

})
