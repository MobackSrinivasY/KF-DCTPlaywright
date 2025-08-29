const { test, expect } = require('@playwright/test');
import { attachScreenshot } from '../utils/allure-utils';
export class baseUtils {

    constructor(page) {
        this.page = page;
    }

    async clickOnElement(locator) {
        const element = locator
        const text = await element.textContent();
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 10 seconds
        await element.click();
        await this.page.waitForLoadState('networkidle');
        console.info(`Clicked on element: ${text}`);
    }
    async enterText(locator, text) {
        const element = locator;
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 10 seconds
        await element.fill(text);
        console.info(`Entered text: ${text} in element: ${locator}`);
    }
    async verifyText(locator, expectedText) {
        const element = locator;
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 10 seconds
        const text = await element.textContent();
        expect(text.trim()).toBe(expectedText);
        console.info(`Verified text: ${text} is displayed`);
    }
    async isElementVisible(locator) {
        const element = locator;
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 10 seconds
        const isVisible = await element.isVisible();
        console.info(`Element ${locator} is visible: ${isVisible}`);
        return isVisible;
    }
}

