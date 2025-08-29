import { test } from '@playwright/test';
/**
 * Attach a screenshot to the Allure report.
 * @param {import('@playwright/test').page} page - The Playwright page instance.
 * @param {string} name - The name of the screenshot attachment.
 */
export async function attachScreenshot(page, name = 'Screenshot') {
    const SCREENSHOT_DELAY = 2000; // Set a constant for bettaer maintainability
    await page.waitForTimeout(SCREENSHOT_DELAY); // Wait for a short duration to ensure the page is fully loaded
    const screenshot = await page.screenshot();
    await test.info().attach(name, {
        body: screenshot,
        contentType: 'image/png'
    });
}
/**
 * Attach a video to the Allure report.
 * @param {import('@playwright/test').page} page - The Playwright page instance.
 * @param {string} name - The name of the video attachment.
 */
export async function attachVideo(page, name = 'Video') {
    const videoPath = page.video()?.path();
    if (videoPath) {

        await test.info().attach(name, {
            body: videoPath,
            contentType: 'video/mp4'

        });
    }

}
/**
 * Attach log to the Allure report.
 * @param {string} logData - The log data to attach.
 * @param {string} name - The name of the log attachment.
 */
export async function attachLog(logData, name = 'Log') {
    await test.info().attach(name, {
        body: typeof logData === 'string' ? logData : JSON.stringify(logData, null, 2),
        contentType: 'text/plain'
    });
}
/**
 * Attach a failure screenshot automatically on test failure.
 * @param {import('@playwright/test').page} page - The Playwright page instance
 */
export async function attachFailureScreenshot(page) {
    test.afterEach(async ({}, testInfo) => {
        if (testInfo.status !== testInfo.expectedStatus) {
            await attachScreenshot(page, 'Failure Screenshot');
        }
    });
}