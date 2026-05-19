import { test, expect } from '@playwright/test';

/**
 * Tests del flujo de remoción de productos del carrito.
 * Decidimos compartir el setup entre tests para no repetir código.
 */

test('agregar productos al carrito como setup', async ({ page }) => {
  await page.goto('/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
});

test('eliminar un producto desde la página del carrito', async ({ page }) => {
  await page.locator('.shopping_cart_link').click();
  await page.locator('[data-test="remove-sauce-labs-backpack"]').click();

  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
