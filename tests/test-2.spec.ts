import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  const url = 'https://www.saucedemo.com/v1/';
  const username = 'standard_user';
  const password = 'secret_sauce';
  const firstName = 'Richard';
  const lastName = 'Pachari';
  const postalCode = '591';

  await page.goto(url);
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill(username);
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill(password);
  await page.getByRole('button', { name: 'LOGIN' }).click();
  //
  await page.locator('div').filter({ hasText: /^\$29\.99ADD TO CART$/ }).getByRole('button').click();
  await page.locator('div').filter({ hasText: /^\$9\.99ADD TO CART$/ }).getByRole('button').click();
  await page.getByRole('link', { name: '2' }).click();
  await page.getByRole('link', { name: 'CHECKOUT' }).click();

  //
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill('R');
  await page.locator('[data-test="firstName"]').press('CapsLock');
  await page.locator('[data-test="firstName"]').fill(firstName);
  await page.locator('[data-test="firstName"]').press('Tab');
  await page.locator('[data-test="lastName"]').press('CapsLock');
  await page.locator('[data-test="lastName"]').fill('P');
  await page.locator('[data-test="lastName"]').press('CapsLock');
  await page.locator('[data-test="lastName"]').fill(lastName);
  await page.locator('[data-test="lastName"]').press('Tab');
  await page.locator('[data-test="postalCode"]').fill(postalCode);
  await page.getByRole('button', { name: 'CONTINUE' }).click();
  await page.getByRole('link', { name: 'FINISH' }).click();
  await page.locator('#checkout_complete_container').getByRole('img').click();
  await page.getByText('Finish').click();
});