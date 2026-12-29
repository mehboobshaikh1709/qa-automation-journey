import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://qa-www.indiabonds.com/customer/login/');
  await page.getByRole('textbox', { name: 'Please enter a valid Mobile' }).fill('9372633458');
  await page.getByText('Send OTP', { exact: true }).click();
  await page.locator('#one').click();
});