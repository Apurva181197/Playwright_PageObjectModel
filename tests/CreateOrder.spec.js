// author : apurva
//import { test, expect, request } from '@playwright/test';
import { test, expect, request } from '@playwright/test';
import { APiUtils } from './utils/APiUtils';
//export default APiUtils;

//const {ApiUtils} = require('./utils/APiUtils');
const loginPayload = {userEmail: "anshika@gmail.com", userPassword: "Iamking@000"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
let response;


test.beforeAll(async () =>
{
 const apiContext = await request.newContext({
 ignoreHTTPSErrors: true
 });
 const apiUtils = new APiUtils (apiContext, loginPayload);
 response = await apiUtils.createOrder(orderPayload);
 

 const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",
{
   data: loginPayload
}
)

console.log('Login status:', loginResponse.status());
console.log('Login body:', await loginResponse.text());
expect (loginResponse.ok());
const loginResponseJson = await loginResponse.json();
const token = loginResponseJson.token;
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
const orderId = orderResponseJson.orders[0];
}); 






//create order
test('@Webst Client App login', async ({ page }) => {
   //js file- Login js, DashboardPage
  
  await page.addInitScript(value =>{

      window.localStorage.setItem('token', value);
   },response.token);
   const email = "";
   const productName = 'ZARA COAT 3';
   await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("button[routerlink*='myorders']").click();
   await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
  for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (response.orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   await page.pause();
   expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
   
   
 
});