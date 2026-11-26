import {test,expect} from "@playwright/test";

test('Client App login', async ({browser})=>
{
  // const dialog = page.getByText('Sign in to access this site').locator('xpath="//ancestor::div[@role=\'dialog\']"');

  // await dialog.getByLabel('Username').fill('webshopdev');
  // await dialog.getByLabel('Password').fill('Rexel$56');
  // await dialog.getByRole('button', { name: 'Sign in' }).click();
 // const dialog = page.locator('xpath=//div[contains(., "Sign in to access this site")]');
//await dialog.locator('input[type="text"]').fill('webshopdev');
//await dialog.locator('input[type="password"]').fill('Rexel$56');
//await dialog.getByRole('button', { name: 'Sign in' }).click();

  const context = await browser.newContext({
  httpCredentials: {
    username: 'webshopdev',
    password: 'Rexel$56',
  },
});
const page = await context.newPage();
await page.goto('https://rexelnl-eu.dif-dev.rexel.com/nln/');


   await page.goto("https://rexelnl-eu.dif-dev.rexel.com/nln/login");
   await page.getByPlaceholder("Gebruikersnaam").fill("uattester");
   await page.getByPlaceholder("Wachtwoord").fill("12345678");
   await page.getByRole("button", {name: 'Inloggen'}).click();
   await page.getByRole("button", {name: 'Alle cookies accepteren'}).click();
   await page.getByRole("button",{name: 'Selecteer een project'}).click();
   //await page.getByLabel("006 - 260 Woningen te Apeldoorn").click();
   await page.getByText('006 - 260 Woningen te Apeldoorn', { exact: true }).click();
   await page.getByRole("button", {name: 'Wijzigingen opslaan '}).click();
   await page.waitForLoadState('networkidle');
   const search =  page.getByPlaceholder("zoek op artikelnummer, EAN-code, merk of leveranciersnummer");
  // await search.waitFor({ state: 'visible' });
  // await search.fill('cable ');
  await search.click();
  await search.pressSequentially('cable',{delay: 200});
  await page.waitForTimeout(1000); // Wait for 2 seconds before pressing Enter
   await search.press('Enter'); 
  
  const product = page.getByRole('link', { name: /Bohm SIHF-J Siliconenkabel 3G1.5mm² rubber 100M 00907015R100/i});
  await product.waitFor({ state: 'visible', timeout: 15000 });
  await product.click();
});