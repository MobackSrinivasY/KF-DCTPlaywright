const { test, expect } = require('@playwright/test');
const { orgData } = require('../testdata/orgData');
import { attachScreenshot } from '../utils/allure-utils';
import { baseUtils } from '../utils/baseUtils';

export class onboardingPage {
    constructor(page) {
        this.page = page;
        this.menuIcon = this.page.getByRole('img', { name: 'Navigation Menu' }).first();
        this.availableItems = this.page.locator("//a[@class='link-sm']");
        this.parentOrganization = this.page.locator("((//label[text()='Parent Organization']//ancestor::div//button)[2]//div)[2]");
        this.editOrg = this.page.locator("//label[text()='Organization Details']//following-sibling::a").first();
        this.operatingCountry = this.page.getByText('Operating Countries').nth(1);
        this.orgDataCreated_msg = this.page.getByText('Org data has been created Successfully');
        this.submitSurveyButton = this.page.locator("//span[text()='Continue to Review']//parent::button");
    }


    /**
     * This function returns a locator for a menu item based on its text.
     * @param {*} item 
     * @returns 
     */
    async getMenuItemLocator(item) {
        return this.page.locator(`//a[text()='${item}']`);
    }
    /**
     * this function returns a locator for an element based on its text.
     * @param {*} linkText 
     * @returns 
     */
    async getByTextLocator(linkText) {
        return this.page.getByText(linkText);
    }
    /**
     * This function returns a locator for a heading based on its text.
     * @param {*} headingText 
     * @returns 
     */
    async getByHeadingLocator(headingText) {
        return this.page.getByRole('heading', { name: headingText });
    }
    /**
     * This function returns a locator for a button based on its text.
     * @param {*} buttonText
     */
    async clickOnButton(buttonText) {
        const button = this.page.locator(`//span[text()='${buttonText}']//parent::button`)
        if (!await button.isVisible()) {
            throw new Error(`Button with text "${buttonText}" not found`);
        }
        await button.click();
        console.info(`Clicked on button: ${buttonText}`);
    }
    /**
     * This function selects an option from a dropdown based on the provided locator and option text.
     * @param {*} dropdownLocator 
     * @param {*} optionText 
     */
    async selectDropdownOption(dropdownLocator, optionText) {
        const dropdown = await this.page.locator(`(//label[text()='${dropdownLocator}']//parent::div//parent::div//following-sibling::div)[2]//span`).first();
        await dropdown.waitFor({ state: 'visible', timeout: 5000 }); // waits up to 5 seconds
        await dropdown.click();
        const option = await this.page.locator(`//li[text()='${optionText}']`);
        await option.waitFor({ state: 'visible', timeout: 5000 }); // waits up to 5 seconds
        await option.click();
        console.info(`Selected option: ${optionText} from ${dropdownLocator} dropdown`);
    }
    async getRandomDigits(length) {
        if (length < 1) throw new Error('Length must be at least 1');
        const min = Math.pow(10, length - 1);
        const max = Math.pow(10, length) - 1;
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    async enterRandomValue(label, value) {
        const element = await this.page.locator(`//label[text()='${label}']//parent::div//parent::div//parent::div//input`);
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 5 seconds
        await element.fill(value);
        await this.page.waitForLoadState('networkidle'); // waits up to 1 second
        console.info(`Entered value: ${value} in ${label} field`);
    }


    /**
     * Onbarding page - Navigate to specific menu item
     * @param {string} item - The name of the menu item to navigate to
     */
    async navigateToMenuItem(item) {
        const element = await this.getMenuItemLocator(item);
        if (!item) {
            throw new Error('Menu item name must be provided');
        }
        await this.menuIcon.click();
        let items = await this.availableItems.allInnerTexts();
        if (!items.includes(item)) {
            await this.page.screenshot({ path: `screenshots/${item}_not_found.png` });
            throw new Error(`Menu item "${item}" not found`);
        }
        await element.click();
        await this.page.waitForLoadState('networkidle');
        const headingLocator = await this.getByHeadingLocator(item);
        const itemVisible = await headingLocator.textContent();
        expect(itemVisible.trim()).toBe(item.trim());
        console.info("Navigated to " + item + " Utility");
    }
    async clickOnLink(linkText) {
        const element = await this.getByTextLocator(linkText);
        await element.waitFor({ state: 'visible', timeout: 5000 }); // waits up to 5 seconds
        if (!await element.isVisible()) {
            throw new Error(`Link with text "${linkText}" not found`);
        }
        await element.click();
        await this.page.waitForLoadState('networkidle');
        console.info(`Clicked on link: ${linkText}`);
    }
    async fillOrganizationData() {
        const baseP = new baseUtils(this.page)
        await baseP.clickOnElement(this.parentOrganization);
        // const element = this.parentOrganization;
        // await element.waitFor({ state: 'visible', timeout: 5000 }); // waits up to 5 seconds
        // await element.click();
        await this.page.waitForLoadState('networkidle');
        await baseP.clickOnElement(this.editOrg);
        await this.page.waitForLoadState('networkidle');
        console.info(`Clicked on Parent Organization dropdown`);
        await this.selectDropdownOption(orgData.currencyData.Currency, orgData.currencyData.Value);
        await this.selectDropdownOption(orgData.industryData.Industry, orgData.industryData.Value);
        await this.selectDropdownOption(orgData.industrySegmentData.IndustrySegment, orgData.industrySegmentData.Value);
        await this.selectDropdownOption(orgData.ownershipStructure.OwnershipStructure, orgData.ownershipStructure.Value);
        await this.selectDropdownOption(orgData.ownershipType.OwnershipType, orgData.ownershipType.Value);
        await this.enterRandomValue('Total Global Revenue', (await this.getRandomDigits(9)).toString());
        await this.enterRandomValue('Total Global Assets', (await this.getRandomDigits(8)).toString());
        await this.enterRandomValue('Market Capitalization', (await this.getRandomDigits(8)).toString());
        await this.enterRandomValue('Total Global Employees', (await this.getRandomDigits(6)).toString());
        await this.selectDropdownOption(orgData.revenueOperations.RevenuefromInternationaloperations, orgData.revenueOperations.Value);
    }
    async fillOperatingCountriesData() {
        const baseP = new baseUtils(this.page)
        await baseP.verifyText(this.operatingCountry, 'Operating Countries');
        await baseP.clickOnElement(await this.getByTextLocator('Add Another Country'));
        const rows = await this.page.locator("tbody tr");
        //Select Country
        const country = rows.nth(0).locator("td").nth(0);
        await country.click();
        await this.page.locator("//li[text()='United States of America']").click();
        await this.page.waitForLoadState('networkidle');
        console.info(`Selected Operating Country`);
        //Select Organization Mapping
        const orgMapping = rows.nth(0).locator("td").nth(1);
        await orgMapping.click();
        await this.page.locator("//li[text()='SINGLE COUNTRY TEST US 1']").click();
        await this.page.waitForLoadState('networkidle');
        console.info(`Selected Organization Mapping`);
        //Select Revenue
        const revenue = rows.nth(0).locator("td").nth(2).locator("input");
        await expect(revenue).toBeEnabled({ timeout: 10000 });
        //await revenue.clear();
        await revenue.fill('1000');
        await this.page.waitForLoadState('networkidle');
        console.info(`Selected Revenue`);
        //Select Currency
        const currency = rows.nth(0).locator("td").nth(3);
        await currency.click();
        await this.page.locator("//li[text()='US Dollar']").click();
        await this.page.waitForLoadState('networkidle');
        console.info(`Selected Currency`);
        //Select Head Count
        const headCount = rows.nth(0).locator("td").nth(4).locator("input");
        await expect(headCount).toBeEnabled({ timeout: 5000 });
        await headCount.clear();
        await headCount.fill('100');
        console.info(`Selected Head Count`);
    }
    async clickOnConituneButton() {
        let count=0;
        do {
            const continueButton = this.page.locator("//span[text()='Continue']//parent::button")
            await continueButton.click();
            await this.page.waitForLoadState('networkidle');
            count++;
            await attachScreenshot(this.page, `Clicked on Continue button ${count} time(s) Screenshot`);
            console.info(`Clicked on Continue button ${count} time(s)`);
        } while (!await this.submitSurveyButton.isVisible());

    }
    async verifyOrgDataCreatedMessage() {
        const element = this.orgDataCreated_msg;
        await element.waitFor({ state: 'visible', timeout: 10000 }); // waits up to 10 seconds
        const text = await element.textContent();
        expect(text.trim()).toBe('Org data has been created Successfully');
        console.info(`Organization data created successfully message is displayed`);
    }
}