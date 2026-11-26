import { test, expect, request } from '@playwright/test';
//const {test, expect, request} = require('@playwright/test');
const loginPayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let token;
let orderId;


test.beforeAll(async () =>
{
 const apiContext = await request.newContext({
 ignoreHTTPSErrors: true
 });
 

 const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
   data: loginPayload
}
)

expect (loginResponse.ok());
const loginResponseJson = await loginResponse.json();
token = loginResponseJson.token;
console.log(token);

const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
{
 data : orderPayload,
 headers: {
            'Authorization' : token,
            'Content-Type'  : 'application/json'
          },


});

const orderResponseJson = await orderResponse.json();
console.log(orderResponseJson);
orderId = orderResponseJson.orders[0];


}); 



//create order
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
  await page.addInitScript(value =>{

      window.localStorage.setItem('token', value);
   },token);
 //  const email = "";
 //  const productName = 'ZARA COAT 3';
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
  for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   await page.pause();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
   
   
 
});