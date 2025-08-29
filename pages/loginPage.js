const { test, expect } = require('@playwright/test');
const { configData } = require('../testdata/configData');
const config = require('../config');
import { attachScreenshot } from '../utils/allure-utils';

export class loginPage {
    constructor(page) {
        this.page = page;
        this.username = this.page.locator("//input[@type='email']");
        this.nextButton = this.page.getByRole('button', { name: 'Next' });
        this.signInButton = this.page.getByRole('button', { name: 'Sign In' });
        this.password = this.page.locator("//input[@type='password']");
        this.errorMessage = this.page.locator("//span[text()='This field is required']");
        this.spinner = this.page.getByRole('img', { name: 'spinner' });
        this.cokkies = this.page.getByRole('button', { name: 'Accept All' });
    }

    /* Navigate to Login Page 
     @param {string} url - The URL of the login page
     verify the title of the page
    */
    async navigateToLoginPage() {
        await this.page.goto(config.baseURL);
        await this.page.waitForLoadState('networkidle');
        await expect(this.page).toHaveURL(config.baseURL);
        const title = await this.page.title();
        expect(title).toBe("Korn Ferry Digital");
        if (await this.cokkies.isVisible()){
            await this.cokkies.click();
            console.info("Clicked on Accept All cookies button");
        }
        console.info("Page title: " + title);
    }
    /* Login to Application
     @param {string} username - The username for login
     @param {string} password - The password for login
     verify the title of the home page
    */
    async loginToApplication() {
        await this.username.fill(config.username);
        await this.nextButton.click();
        await this.password.fill(config.password);
        await this.signInButton.click();
        const title = await this.page.title();
        expect(title).toBe("Korn Ferry Digital");
        await attachScreenshot(this.page, 'Home Page Screenshot');
        console.log("Page title on home page: " + title);
    }

    /* Verify SignIn Button is visible when enters email
    
     */

    async verifySignInButton() {
        expect(this.nextButton).toBeDisabled();
        await attachScreenshot(this.page, 'Next Button Disabled Screenshot');
        console.info("Next Button is disabled when user not entered email");
        await this.username.fill(config.username);
        await expect(this.nextButton).toBeEnabled();
        await attachScreenshot(this.page, 'Next Button Enabled Screenshot');
        await this.nextButton.click();
        await this.spinner.waitFor({ state: 'detached' });
        await this.password.fill(config.password);
        await expect(this.signInButton).toBeEnabled();
        await attachScreenshot(this.page, 'SignIn Button Enabled Screenshot');
        console.info("Next Button is enabled when user entered email");
    }
    /**
     * Verify error message is displayed when user not entered email and password
     * @param {string} errorMessage - The expected error message text
     * Verify the error message text
     */
    async verifyErrorMessage() {
        await this.username.fill("test");
        await this.username.clear();
        await this.page.keyboard.press('Tab');
        await expect(this.errorMessage).toBeVisible();
        const errorMessage = this.errorMessage.textContent();
        await expect(this.errorMessage).toHaveText("This field is required");
        await attachScreenshot(this.page, 'Email Error Message Screenshot');
        console.info("Error message is displayed when user not entered email: " + errorMessage);
        await this.username.fill(config.username);
        await this.nextButton.click();
        await this.password.fill(config.password);
        await this.password.clear();
        await this.page.keyboard.press('Tab');
        await expect(this.errorMessage).toBeVisible();
        const errorMessage1 = this.errorMessage.textContent();
        await expect(this.errorMessage).toHaveText("This field is required");
        await attachScreenshot(this.page, 'Password Error Message Screenshot');
        console.info("Error message is displayed when user not entered password: " + errorMessage1);
    }
}
//
