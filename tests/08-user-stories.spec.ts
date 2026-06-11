import { test, expect } from '@playwright/test';

/**
 * Tests adicionales para cubrir historias de usuario.
 *
 * Se priorizó:
 * - Independencia entre escenarios.
 * - Uso de validaciones explícitas con expect().
 * - Sin dependencias de tiempo (waitForTimeout).
 * - Locators estables para minimizar flakiness.
 */

test.describe('nuevas user stories', () => {
  test('usuario bloqueado no puede iniciar sesión', async ({ page }) => {
    // Abrir la aplicación
    await page.goto('/');

    // Intentar login con usuario bloqueado
    await page.locator('[data-test="username"]').fill('locked_out_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Validar mensaje de error esperado
    await expect(page.locator('[data-test="error"]')).toContainText(
      'Sorry, this user has been locked out'
    );

    // Validar que no navegó al inventario
    await expect(page).not.toHaveURL(/inventory/);
  });

  test('usuario puede ver el detalle de un producto y agregarlo al carrito', async ({ page }) => {
    // Abrir la aplicación
    await page.goto('/');

    // Login exitoso
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Validar que cargó el inventario
    await expect(page).toHaveURL(/inventory/);

    // Entrar al detalle del producto
    await page.locator('[data-test="item-4-title-link"]').click();

    // Validar que estamos en el detalle del producto correcto
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
      'Sauce Labs Backpack'
    );

    // Agregar producto desde el detalle
    await page.locator('[data-test="add-to-cart"]').click();

    // Validar que el carrito tiene 1 producto
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Ir al carrito
    await page.locator('.shopping_cart_link').click();

    // Validar que el producto agregado aparece en el carrito
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(
      'Sauce Labs Backpack'
    );
  });
});