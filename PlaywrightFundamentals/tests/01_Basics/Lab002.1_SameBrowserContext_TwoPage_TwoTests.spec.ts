import { test, expect} from  'playwright/test';
test("Multiple pages with same context", async ({page}) =>
{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    console.log("page title= ", await page.title());
    await expect(page).toHaveTitle("OrangeHRM");
   
})

test("Multiple pages with same context2", async ({page}) =>
{

    await page.goto("https://app.vwo.com/#/login");
    console.log("page2 title= ", await page.title());
    await expect(page).toHaveTitle("Login - VWO");

})