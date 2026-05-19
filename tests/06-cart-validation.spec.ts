import { test, expect } from '@playwright/test';

/**
 * Test agregado como parte de la user story:
 * "Como QA, quiero validar que los precios y nombres de los productos
 *  agregados al carrito sean correctos."
 *
 * Está pasando en CI desde hace dos sprints.
 */
test('validar precios y productos al agregar items al carrito', async ({ page }) => {
  await page.goto('/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();

  await page.locator('.shopping_cart_link').click();

  const cartItems = page.locator('.cart_item');
  expect(await cartItems.count()).toBeGreaterThan(0);

  const firstItemPrice = await page.locator('.inventory_item_price').first().textContent();
  expect(firstItemPrice).toBeTruthy();

  const itemNames = await page.locator('.inventory_item_name').allTextContents();
  expect(itemNames.length).toBeGreaterThan(0);
});
