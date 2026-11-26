import { test, expect } from '@playwright/test';

test('playwright special locators', async ({page}) =>{
 
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    // if you want to used checkbox or select option used getbyLabel locator
    await page.getByLabel("check me out if you love IceCreams!").click(); 
    await page.getByLabel("Employed").click();
    await page.getByLabel("Gender").selectOption("Female");
    //fill the text box used getByPlaceholder locator
    await page.getByPlaceholder("Password").fill("abc123");
    //want to click on button used getByRole locator
    await page.getByRole("button", {name: "Submit"}).click();
    await page.getByText("Success! The Form has been submitted successfully!").isVisible();
    await page.getByRole("link", {name: "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();

}
)