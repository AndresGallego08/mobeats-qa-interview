import { defineConfig, devices } from '@playwright/test';

/**
 * Configuración de Playwright para el ejercicio de Mobeats.
 * - retries: 0 (queremos que la flakiness sea visible)
 * - trace: retain-on-failure (el candidato puede usar el trace viewer)
 * - workers: 1 (ejecución secuencial para facilitar el análisis en vivo)
 */
export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },
  fullyParallel: false,
  retries: 0,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    baseURL: 'https://www.saucedemo.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
