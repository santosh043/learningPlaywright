import { chromium} from 'playwright'

 async function verifyVWO() {
    const browser = await chromium.launch({headless: false});
   const context = await browser.newContext();
   const page = await context.newPage();
     await page.goto('https://app.vwo.com');
 // await expect(page).toHaveTitle('Login - VWO');
  
}
verifyVWO();