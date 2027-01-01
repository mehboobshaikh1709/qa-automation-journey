import{test, expect} from '@playwright/test';

test('login and verfiy the home page and add inventory to cart',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByLabel('Password').fill('secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();
await expect(page.locator('.title')).toHaveText('Products');
await expect(page.locator('.inventory_item_name')).toHaveCount(6);

const backpackButton =  page.locator('.inventory_item').filter({hasText: 'Sauce Labs Backpack'});
await backpackButton.getByRole('button',{name: 'Add to cart'}).click();
await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
await expect(backpackButton.getByRole('button',{name: 'Remove'})).toBeVisible();

});