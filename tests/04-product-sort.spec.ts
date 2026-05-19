import { test, expect } from '@playwright/test';

/**
 * Este test estaba pasando en verde la semana pasada.
 * Empezó a fallar después de un cambio en el frontend.
 */
test('ordenar productos de menor a mayor precio', async ({ page }) => {
  await page.goto('/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  await expect(page).toHaveURL(/inventory/);

  const sortDropdown = page.locator(
    'xpath=/html/body/div[@id="root"]/div/div[2]/div[1]/div[2]/span/select'
  );
  await sortDropdown.selectOption('lohi');

  const priceTexts = await page.locator('.inventory_item_price').allTextContents();
  const prices = priceTexts.map((p) => parseFloat(p.replace('$', '')));
  const expectedOrder = [...prices].sort((a, b) => a - b);

  expect(prices).toEqual(expectedOrder);
});
