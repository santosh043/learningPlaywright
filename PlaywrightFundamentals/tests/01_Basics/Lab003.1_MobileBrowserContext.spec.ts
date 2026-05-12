import {chromium, Browser, BrowserContext, test, expect, Page} from  'playwright/test';
test("Mobile browser context example", async ({browser}) =>
{
      const iPhone = {
        viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
    } 
    const context1: BrowserContext = await browser.newContext(iPhone);
    console.log("context1 started", context1);
    const page1: Page = await context1.newPage();
    console.log("page started", page1);
    await page1.goto("https://playwright.dev");
    
    context1.close();
       
})

