const { test, expect } = require('@playwright/test');

test.describe('Smoke Test Suite', () => {

  test('Should load the application successfully', async ({ page }) => {

    await page.goto('/');

    await expect(page).toHaveTitle(/Cypress/);

    await expect(
      page.getByRole('heading', { name: 'Kitchen Sink' })
    ).toBeVisible();

  });

});