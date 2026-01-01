import {test, expect} from "@playwright/test";

test("Verify page Title", async({page})=>{

   await page.goto("https://uat.efinsurance.in/");

   let title:string = await page.title();
   console.log(title);

   await expect(page).toHaveTitle("EF insurance Broking Pvt Ltd");


})