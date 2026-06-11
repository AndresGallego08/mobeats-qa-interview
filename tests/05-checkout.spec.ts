import { test, expect } from '@playwright/test';

/**
 * Este test pasa a veces y falla a veces en CI.
 * En local parece funcionar la mayoría de las veces.
 * El equipo lo dejó así porque "ya casi anda".
 */
test('flujo de checkout completo end-to-end', async ({ page }) => {
  await page.goto('/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');

  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory/);

  await page
    .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
    .click();

  await page.locator('.shopping_cart_link').click();

  await expect(page).toHaveURL(/cart/);

  await page.locator('[data-test="checkout"]').click();

  await expect(
    page.locator('[data-test="firstName"]')
  ).toBeVisible();

  await page.locator('[data-test="firstName"]').fill('Alan');
  await page.locator('[data-test="lastName"]').fill('Tester');
  await page.locator('[data-test="postalCode"]').fill('1414');

  await page.locator('[data-test="continue"]').click();

  await expect(
    page.locator('[data-test="finish"]')
  ).toBeVisible();

  await page.locator('[data-test="finish"]').click();

  await expect(
    page.locator('.complete-header')
  ).toHaveText('Thank you for your order!');
});
