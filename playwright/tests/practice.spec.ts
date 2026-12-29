//multiple step se test cases likhne ka code 

import {test, expect, Locator} from '@playwright/test';
 test('launch the website', async({page})=>{
    await page.goto('https://www.saucedemo.com/');
    await test.step('Verify the title of the website',async({})=>{
    const title:Locator = page.getByText('Swag Labs');
    await expect(title).toBeVisible();
   // await page.close();
 });

await test.step('Login in the Website with valid credentials,',async()=>{
//await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Password').fill('secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();
await expect (page).toHaveURL('https://www.saucedemo.com/inventory.html');

 });



 await test.step('logout from website',async()=>{
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button' ,{name : 'Logout'}).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
 });


 await test.step('invalid login verification' ,async()=>{
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce1');
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
    await page.getByRole('button',{name: 'Login'}).click();

});

  });