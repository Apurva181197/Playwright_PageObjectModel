const { Given, When, Then } = require('@cucumber/cucumber')
import POManager from '../../pageobjects/POManager';
import {expect} from '@playwright/test';
import {playwright} from '@playwright/test';

Given('a login to Ecommerce application with {string} and {string}', async function(username , password) {

    const browser = playwright.chromium.launch();
    const context = await browser.newContext(); //to open new browser
     const page = await context.newPage();
     this.poManager = new POManager(page);
    //js file- Login js, DashboardPage
     const products = page.locator(".card-body");
     const loginPage = this.poManager.getLoginPage();
     await loginPage.goTo();
     await loginPage.validLogin(username,password);
});

When ('add {string} to Cart', async function (productName){

      this.dashboardPage = this.poManager.getDashboardPage();
     await this.dashboardPage.searchProductAddCart(productName);
     await this.dashboardPage.navigateToCart();
});

Then ('verify {string} is displayed in the cart', async function(productName){

    const cartPage = this.poManager.getCartPage();
    await cartPage.VerifyProductIsDisplayed(productName);
    await cartPage.Checkout();
});

When ('enter valid details and place the order', async function (){
    const ordersReviewPage = this.poManager.getOrdersReviewPage();
    await ordersReviewPage.searchCountryAndSelect("ind","India");
    const orderId = await ordersReviewPage.SubmitAndGetOrderId();
    console.log(orderId);
});

Then ('verify order is present in the OrderHistory ', async function(){
   await this.dashboardPage.navigateToOrders();
   const ordersHistoryPage = this.poManager.getOrdersHistoryPage();
   await ordersHistoryPage.searchOrderAndSelect(orderId);
   expect(orderId.includes(await ordersHistoryPage.getOrderId())).toBeTruthy();
});