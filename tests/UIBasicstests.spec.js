// author: apurva
// Summary: Basic UI tests for login, navigation, and control interactions using Playwright.
//const {test} = require("@playwright/test");
//const {expect} = require("@playwright/test");
import { test, expect, request } from '@playwright/test';
//async = it won't wait for next steps, parallely executing
//await = it wait for each step to executed in serially

test('Browser context Playwright test',async ({browser}) =>
{
   
     const context = await browser.newContext(); //to open new browser
     const page = await context.newPage();
     const userName = page.locator('#username');
     const signIn = page.locator("#signInBtn");
     const cardTitles = page.locator(".card-body a");
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     console.log(await page.title());
     await userName.fill("rahulshetty");
     await page.locator("[type='password']").fill("Learning@830$3mK2");
     await signIn.click();
     console.log(await page.locator("[style*='block']").textContent());
     await expect(page.locator("[style*='block']")).toContainText('Incorrect')
     await userName.fill("");
     await userName.fill("rahulshettyacademy");
     await signIn.click();
     console.log(await cardTitles.nth(0).textContent());
     const allTitles = await cardTitles.allTextContents();
     console.log(allTitles);

});

test('Page context Playwright test',async ({page}) =>
{
     await page.goto("https://google.com/");
     console.log(await page.title());
     await expect(page).toHaveTitle("Google");


});

test('UI controls',async ({page}) =>
{
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const userName = page.locator('#username');
     const signIn = page.locator("#signInBtn");
     const documentLink = page.locator("[href*='documents-request']");
     const dropdown = page.locator("select.form-control");
     await dropdown.selectOption("consult");
     
     await page.locator(".radiotextsty").last().click();
     await page.locator("#okayBtn").click();
     console.log(await page.locator(".radiotextsty").last().isChecked());
     await expect(page.locator(".radiotextsty").last()).toBeChecked();
     await page.locator("#terms").click();
     await expect(page.locator("#terms")).toBeChecked();
     await page.locator("#terms").uncheck();
     expect (await page.locator("#terms").isChecked()).toBeFalsy();
     await expect(documentLink).toHaveAttribute("class","blinkingText");
   //  await page.pause();


});

test.only('child windows hadl', async({browser}) =>
{
     const context = await browser.newContext();
     const page = await context.newPage();
     const userName = page.locator('#username');
     await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
     const documentLink = page.locator("[href*='documents-request']");

     const [newPage]= await Promise.all(           //if you want 2-3 steps work simultanuously then promise is used
    [ 
     context.waitForEvent('page'),  //wait for to open new tab or page
     documentLink.click(),
    ])

    const text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain= arrayText[1].split(" ")[0]
   // console.log(domain);
    await page.locator("#username").fill(domain);
    await page.pause();
    console.log(await page.locator("#username").inputValue());   //textcontent used when value is attached to dome otherwise used inputValue
})

