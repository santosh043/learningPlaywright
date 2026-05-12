import {chromium, Browser, BrowserContext, test, expect, Page} from  'playwright/test';
test("Different browser context example", async ({browser}) =>
{
    
    const context1: BrowserContext = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'fr-FR',
        timezoneId: 'Europe/Paris',
        geolocation: { latitude: 48.8566, longitude: 2.3522 },
        permissions: ['geolocation'],
    });
    console.log("context1 started", context1);
    const page1: Page = await context1.newPage();
    console.log("page started", page1);
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("page title= ", await page1.title());
    await expect(page1).toHaveTitle("OrangeHRM");

    const context2: BrowserContext = await browser.newContext();
    console.log("context1 started", context2);
    const page2: Page = await context2.newPage();
    console.log("page2 started", page2);
    await page2.goto("https://app.vwo.com/#/login");
    console.log("page2 title= ", await page2.title());
    await expect(page2).toHaveTitle("Login - VWO");

    context1.close();
    context2.close();
    
})

