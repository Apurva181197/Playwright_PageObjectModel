//import {test, expect} = require('@playwright/test');
import { test, expect, request } from '@playwright/test';
//import {expect} = require("@playwright/test");

/*test('Browser context Playwright test',async ({page}) =>
{
   
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator("#userEmail").fill("anshika@gmail.com");
    await page.locator("#userPassword").fill("Iamking@000");
    await page.locator("[value = 'Login']").click();
    await page.waitForLoadState('networkidle');
   // await page.locator(".card-body b").first().waitFor(); alternate solution for wait to load data
    const titles = await page.locator(".card-body b").allTextContents();
    console.log(titles);
}); */

test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
   const email = "anshika@gmail.com";
   const password = "Iamking@000";
  // const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   await page.goto("https://rahulshettyacademy.com/client");
   await page.getByPlaceholder("email@example.com").fill(email);
   await page.getByPlaceholder("enter your passsword").fill(password);
   await page.getByRole("button", { name: "Login" }).click();
   await page.waitForLoadState('networkidle');
   await page.locator(".card-body b").first().waitFor();
   await page.locator(".card-body").filter({hasText: "ZARA COAT 3"})
   .getByRole("button", { name: " Add To Cart" }).click();
   await page.getByRole("listitem").getByRole("button", { name: "Cart" }).click();


   await page.locator("div li").first().waitFor();
   await expect(page.getByText("ZARA COAT 3")).toBeVisible();
   await page.getByRole("button", { name: "Checkout" }).click();
   
   await page.getByPlaceholder("Select Country").pressSequentially("ind",{delay: 150});
   await page.getByRole("button", { name: "India" }).nth(1).click();
   await page.getByText("Place Order").click();
   await expect(page.getByText("Thank you for the order.")).toBeVisible();
   //await page.pause();

});

/* test("Calendar validations",async({page})=>
{
 
    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber,date,year];
    
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.locator(".react-calendar__navigation__label").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthNumber)-1).click();
    await page.locator("//abbr[text()='"+date+"']").click();
 
    const inputs =  page.locator('.react-date-picker__inputGroup__input')
 
    for(let i =0; i<expectedList.length;i++)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedList[i]);
 
    } 
}) */