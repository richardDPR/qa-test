import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  const url = 'https://www.saucedemo.com/v1/';
  const username = 'standard_user';
  const password = 'secret_sauce';
  await page.goto(url);
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="password"]').fill(password);
  await page.getByRole('button', { name: 'LOGIN' }).click();
});

test('test login success', async ({ page }) => {
  await expect(page.getByText('Products')).toBeVisible();
  await expect(page.getByText('Products')).toHaveText('Products');
});

test('test image login Visible', async ({ page }) => {
  await expect(page.locator('.peek')).toBeVisible();
  await expect(page.locator('.peek')).toHaveScreenshot();
});