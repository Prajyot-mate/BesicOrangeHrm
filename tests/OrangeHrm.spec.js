import {test,chromium} from '@playwright/test';



test("orange hrm test case ",async()=>{
    const browser=await chromium.launch({headless:false});
    const context=await browser.newContext();
    const page=await context.newPage();

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.waitForTimeout(2000);

    await page.getByPlaceholder("Username").fill("Admiin");

    await page.getByPlaceholder("Password").fill("admin123");
  
    await page.locator("//button[text()=' Login ']").click();

    await page.waitForTimeout(5000);

  

});