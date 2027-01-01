import{test , expect} from '@playwright/test';
test('testing with the checkboxes',async({page})=>{
  await page.goto('https://demo.playwright.dev/todomvc/#/');
  await page.getByPlaceholder('What needs to be done?').fill('learn the checkboxes in playwright');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    await page.getByPlaceholder('What needs to be done?').fill('learn the multi checkboxes in playwright');
    await page.getByPlaceholder('What needs to be done?').press('Enter');
    const todoitem = page.locator('.view').filter({hasText: 'learn the multi checkboxes in playwright'})
    const checkbox2 = todoitem.getByRole('checkbox',{name: 'Toggle Todo'});
    await checkbox2.check();
    await expect(checkbox2).toBeChecked();
    // await checkbox.uncheck();
    // await expect(checkbox).not.toBeChecked();


});