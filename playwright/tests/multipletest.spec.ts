//multiple grouping of test cases in particluar module using test.describe
//before each hook is used to perform some action before each test case in the describe block

import{test,expect}from '@playwright/test';

test.describe('Login test', ()=> {

test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
});

test('Login with invalid credentials and verify error message ',async({page})=>{
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Password').fill('secret_sauce1');
await page.getByRole('button',{name: 'Login'}).click();
await expect(page.locator('[data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');
await page.getByRole('button',{name: 'Login'}).click();
});

test('Login with valid credentials and verify successful login ',async({page})=>{
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Password').fill('secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});


test('Logout from the application and verify successful logout',async({page})=>{
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Password').fill('secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');       
await page.getByRole('button', { name: 'Open Menu' }).click();
await page.getByRole('button' ,{name : 'Logout'}).click();
await expect(page).toHaveURL('https://www.saucedemo.com/');

});

});