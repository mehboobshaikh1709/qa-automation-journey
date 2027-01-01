import {test, expect} from '@playwright/test';

test.describe('login test',()=>{

    test.beforeEach(async({page})=>{
        await page.goto('https://www.saucedemo.com/');
    });

    test('login with valid credentials and verify successful login',async({page})=>{
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByLabel('Password').fill('secret_sauce');
        await page.getByRole('button',{name: 'Login'}).click();
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});

test('login with invalid credentials and verify error message',async({page})=>{
        await page.getByPlaceholder('Username').fill('locked_out_user');
        await page.getByLabel('Password').fill('secret_sauce1');
        await page.getByRole('button',{name: 'Login'}).click();
        await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
});

test('login without credentials and verify error message',async({page})=>{
        await page.getByRole('button',{name: 'Login'}).click();
        await expect(page.locator('.error-button')).toBeVisible();


});

test('login with only username not password',async({page})=>{
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByRole('button',{name: 'Login'}).click();
        await expect(page.locator('.error-button')).toBeVisible();  
        await expect(page.getByText('Epic sadface: Password is required')).toBeVisible();
});
test('login with only password not username',async({page})=>{
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button',{name: 'Login'}).click();
        await expect(page.locator('.error-button')).toBeVisible();  
        await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();
});

});