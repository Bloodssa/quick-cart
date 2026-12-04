import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('qc.test');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('qwerty123');
  await page.getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: 'View shopping cart' }).click();
  await page.getByRole('link', { name: 'Start shopping' }).click();
  await expect(page.getByRole('main')).toBeVisible();
});