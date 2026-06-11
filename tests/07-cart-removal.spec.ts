import { test, expect } from '@playwright/test';

/**
 * Tests del flujo de remoción de productos del carrito.
 *
 * Importante:
 * No usamos un test como setup de otro test.
 * Cada test debe preparar su propio estado o usar beforeEach.
 */
test.describe('remoción de productos del carrito', () => {
  test.beforeEach(async ({ page }) => {
    // Abrir la aplicación
    await page.goto('/');

    // Login
    await page.locator('#user-name').fill('standard_user');
    await page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();

    // Validar que el login fue exitoso
    await expect(page).toHaveURL(/inventory/);

    // Agregar primer producto
    await page
      .locator('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click();

    // Agregar segundo producto
    await page
      .locator('[data-test="add-to-cart-sauce-labs-bike-light"]')
      .click();

    // Validar que hay 2 productos en el carrito
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
  });

  test('eliminar un producto desde la página del carrito', async ({ page }) => {
    // Ir al carrito
    await page.locator('.shopping_cart_link').click();

    // Validar que estamos en la página del carrito
    await expect(page).toHaveURL(/cart/);

    // Eliminar un producto
    await page
      .locator('[data-test="remove-sauce-labs-backpack"]')
      .click();

    // Validar que ahora queda solo 1 producto en el carrito
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Validar que el producto eliminado ya no aparece en el carrito
    await expect(
      page.locator('[data-test="inventory-item-name"]', {
        hasText: 'Sauce Labs Backpack',
      })
    ).toHaveCount(0);
  });
});