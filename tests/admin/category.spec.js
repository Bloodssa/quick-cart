import { test, expect } from '@playwright/test';

test('admin can add, edit, and delete category', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.getByRole('link', { name: 'Log In' }).click();
  await page.getByRole('button', { name: 'Admin Demo' }).click();
  await page.getByRole('link', { name: 'Categories' }).click();
  await page.getByText('CategoriesOrganize the catalog. A category with products cannot be deleted. Add').click();
  await page.getByRole('button', { name: 'Add category' }).click();
  await page.getByRole('textbox', { name: 'Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Name' }).fill('C');
  await page.getByRole('textbox', { name: 'Name' }).press('CapsLock');
  await page.getByRole('textbox', { name: 'Name' }).fill('Clothes');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Category added')).toBeVisible();
  await page.getByRole('listitem').filter({ hasText: 'Category added' }).click();
  await page.locator('tr:nth-child(12) > .border-b.border-gray-100.px-4.py-3.text-sm.text-right > .flex > button').first().click();
  await page.getByRole('textbox', { name: 'Name' }).fill('Clothessss');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Category updated').first()).toBeVisible();
  await page.locator('tr:nth-child(12) > .border-b.border-gray-100.px-4.py-3.text-sm.text-right > .flex > .inline-flex.h-9.items-center.justify-center.rounded-md.border.border-gray-300.bg-white.px-3.text-xs.font-semibold.text-heading.hover\\:bg-gray-50.disabled\\:cursor-not-allowed.disabled\\:opacity-50.text-red-600').click();
  await page.locator('.h-10.rounded-md.bg-red-600').click();
  await expect(page.getByText('Category deleted')).toBeVisible();
});