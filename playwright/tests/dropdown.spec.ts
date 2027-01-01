import{test,expect} from '@playwright/test';

test('login and test the select dropown',async({page})=>{

    await page.goto('https://www.saucedemo.com/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce'); 
    await page.getByRole('button',{name: 'Login'}).click();
    await expect(page.locator('.title')).toHaveText('Products');
     const sortDropdown = page.locator('.product_sort_container');
     await sortDropdown.selectOption('hilo');
     await expect(sortDropdown).toHaveValue('hilo');

     await expect(page.locator('.inventory_item_price').first()).toHaveText('$49.99');
     await sortDropdown.selectOption('za');
     await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');
});