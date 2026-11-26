import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.js';

test('logs in with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);

    await login.gotoLoginPage();
    await login.login('tomsmith', 'SuperSecretPassword!');

    await expect(page).toHaveURL(/\/secure$/);
    await expect(page.getByText('You logged into a secure area!')).toBeVisible();
});