import{test,expect} from '@playwright/test';

test.describe('negqativelogintest',async()=>{

    test.beforeEach(async({page})=>{
        await page.goto('https://www.saucedemo.com/');
    });

    const testdata=[
        {name:'khali form',username:'',password:'',error:'Epic sadface: Username is required'},
        {name:'username only',username:'standard_user',password:'',error:'Epic sadface: Password is required'},
        {name:'password only',username:'',password:'secret_sauce',error:'Epic sadface: Username is required'},
        {name:'invalid credentials',username:'standard_user',password:'secret_sauce1',error:'Epic sadface: Username and password do not match any user in this service'},
        {name:'locked out user',username:'locked_out_user',password:'secret_sauce',error:'Epic sadface: Sorry, this user has been locked out.'}
    ]

    for(const data of testdata){
        test(`login with ${data.name} and verify error message`,async({page})=>{
            await page.getByPlaceholder('Username').fill(data.username);
            await page.getByLabel('Password').fill(data.password);
            await page.getByRole('button',{name: 'Login'}).click();
            await expect(page.locator('[data-test="error"]')).toHaveText(data.error);
        });
}
});