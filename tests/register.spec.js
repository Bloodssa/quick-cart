import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('link', { name: 'Register here' }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('test acc');
  await page.getByRole('textbox', { name: 'Full name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('test1');
  await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  await page.getByRole('textbox', { name: 'Email' }).fill('test1@gmail.com');
  await page.getByRole('textbox', { name: 'Email' }).press('Tab');
  await page.getByRole('textbox', { name: 'Mobile number' }).fill('09123456777');
  await page.getByRole('textbox', { name: 'Mobile number' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('qwerty123');
  await page.getByRole('textbox', { name: 'Password', exact: true }).press('Tab');
  await page.getByRole('button', { name: 'Show password' }).first().press('Tab');
  await page.getByRole('textbox', { name: 'Confirm password' }).fill('qwerty123');
  await page.getByRole('button', { name: 'Register' }).click();
  await page.getByRole('link', { name: 'View shopping cart' }).click();
  await page.getByRole('link', { name: 'Start shopping' }).click();
  await expect(page.getByRole('link', { name: 'View shopping cart' })).toBeVisible();
});