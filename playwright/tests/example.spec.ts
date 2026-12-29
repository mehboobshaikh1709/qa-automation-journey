//reusable functions banake test karna 
import{test,expect,Page} from '@playwright/test';

async function login (page: Page,
  username: string,
  password: string){

    await page.getByPlaceholder('Username').fill(username);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button',{name: 'Login'}).click();
  }
test('login with valid credentials and verify successful login ',async({page})=>{
await page.goto('https://www.saucedemo.com/');
await login(page,'standard_user','secret_sauce');
await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
});
