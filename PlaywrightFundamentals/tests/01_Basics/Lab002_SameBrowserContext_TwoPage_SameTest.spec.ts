import {chromium, Browser, BrowserContext, test, expect, Page} from  'playwright/test';
test("Multiple pages with same context", async () =>
{
    const browser: Browser = await chromium.launch({headless: false});
    console.log("browser started", browser);
    const context: BrowserContext = await browser.newContext();
    console.log("context started", context);

    const page1: Page = await context.newPage();
    console.log("page started", page1);
    await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("page title= ", await page1.title());
    await expect(page1).toHaveTitle("OrangeHRM");

    const page2: Page = await context.newPage();
    console.log("page started", page2);
    await page2.goto("https://app.vwo.com/#/login");
    console.log("page2 title= ", await page2.title());
    await expect(page2).toHaveTitle("Login - VWO");

    await page1.close();
    await page2.close();
    await context.close();
    await browser.close();
})