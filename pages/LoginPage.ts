import { Page, expect } from '@playwright/test';

/**
 * Page Object para el login de SauceDemo.
 *
 * NOTA: Este page object fue escrito hace tiempo por otro miembro del equipo
 * y nunca se refactorizó. Sentite libre de usarlo, modificarlo o reemplazarlo
 * según lo que consideres apropiado durante el ejercicio.
 */
export class LoginPage {
  static readonly USERNAME = 'standard_user';
  static readonly PASSWORD = 'secret_sauce';

  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async loginAndVerifyDashboard() {
    await this.page.locator('#user-name').fill(LoginPage.USERNAME);
    await this.page.locator('#password').fill(LoginPage.PASSWORD);
    await this.page.locator('#login-button').click();
    await expect(this.page).toHaveURL(/inventory/);
    await this.page.waitForTimeout(1000);
  }

  async login() {
    await this.page.fill('#user-name', LoginPage.USERNAME);
    await this.page.fill('#password', LoginPage.PASSWORD);
    await this.page.click('#login-button');
  }

  async loginWithCredentials(username: string, password: string) {
    await this.page.locator('#user-name').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login-button').click();
  }
}
