import {test} from '@playwright/test';
import env from '../env/env.config.js';


test("Orange hrm test case ",async({page})=>{
    test.setTimeout(60 * 2000);
    // const browser=await chromium.launch({headless:false});

    // const context=await browser.newContext();

    // const page=await context.newPage();
    

    await page.goto(env.BASE_URI);

 

    await page.getByPlaceholder("Username").fill(env.USERNAME);

    await page.getByPlaceholder("Password").fill(env.PASSWORD);
   await page.waitForTimeout(5000);
    await page.locator("//button[text()=' Login ']").click();

    await page.waitForTimeout(3000);

  

});