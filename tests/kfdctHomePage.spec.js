import { test, expect } from '@playwright/test';
import { loginPage } from '../pages/loginPage'
import { attachScreenshot } from '../utils/allure-utils';


test.describe('KF DCT Home Page Test', () => {
    test.beforeEach(async ({ page }) => {
        const lPage = new loginPage(page);
        await lPage.navigateToLoginPage();
    });

    test('@DCTRegression Verify DCT Home Page Title', async ({ page }) => {
        const lPage = new loginPage(page);
        await lPage.loginToApplication();
        await attachScreenshot(page, 'Home Page Screenshot');
    });

    test('@DCTRegression Verify DCT Home Next button', async ({ page }) => {
        const lPage = new loginPage(page);
        await lPage.verifySignInButton();
        await lPage.verifyErrorMessage();
        await attachScreenshot(page, 'Error Message Screenshot');
    });
});