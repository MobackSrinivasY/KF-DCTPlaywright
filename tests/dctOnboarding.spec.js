import { test } from '@playwright/test';
import { loginPage } from '../pages/loginPage'
import { attachScreenshot } from '../utils/allure-utils';
import { onboardingPage } from '../pages/onboardingPage';
const TEST_STEP_TIMEOUT = 5 * 60 * 1000; // 10minutes
test.describe('KF DCT Onboarding Page Test', () => {
    test.beforeEach(async ({ page }) => {
        const lPage = new loginPage(page);
        await lPage.navigateToLoginPage();
    });

    test.only('@DCTOnboard Verify Successful onboarding and survey submission', async ({ page }) => {
        test.setTimeout(TEST_STEP_TIMEOUT);
        const lPage = new loginPage(page);
        const oPage = new onboardingPage(page);
        await lPage.loginToApplication();
        await oPage.navigateToMenuItem('Data Submission');
        await attachScreenshot(page, 'Onboarding Page Screenshot');
        await oPage.clickOnLink('Onboarding');
        await oPage.fillOrganizationData();
        await attachScreenshot(page, 'Filled Organization Data Screenshot');
        await oPage.clickOnButton('Continue');
        await oPage.fillOperatingCountriesData();
        await attachScreenshot(page, 'Filled Operating Country Data Screenshot');
        await oPage.clickOnConituneButton();
        await oPage.clickOnButton('Continue to Review');
        await attachScreenshot(page, 'Review Page Screenshot');
        await oPage.clickOnButton('Submit Survey');
        await attachScreenshot(page, 'Submit Survey Screenshot');
        await oPage.verifyOrgDataCreatedMessage();
        await attachScreenshot(page, 'Onboarding Completed Screenshot');
    });
});