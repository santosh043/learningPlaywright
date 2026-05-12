import {test,expect} from '@playwright/test'

test.only('test case1', async({page})=>{
 // await page.goto('https://app.vwo.com');
 // await expect(page).toHaveTitle('Login - VWO');
  
})

test.skip('test case2', async({page})=>{
 // await page.goto('https://app.vwo.com');
 // await expect(page).toHaveTitle('Login - VWO');
  
})

test.fail('test case3', async({page})=>{
 // await page.goto('https://app.vwo.com');
 // await expect(page).toHaveTitle('Login - VWO');
  
})

//3X default timeout
test.slow('slow test', async({page})=>{
 // await page.goto('https://app.vwo.com');
 // await expect(page).toHaveTitle('Login - VWO');
  
})

test('conditional' , async({page, browserName})=>{
 test.skip(browserName === 'firefox', 'not supported in firefox')
  
})