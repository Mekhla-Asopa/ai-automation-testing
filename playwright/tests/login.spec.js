
const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const scenarios = require('../../shared/test-data/loginScenarios.json');

test.describe('Data-Driven Login Test Suite', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.visit();
  });

  for (const scenario of scenarios) {

    test(`${scenario.id}: ${scenario.description}`, async ({ page }) => {

      await loginPage.login(
        scenario.username,
        scenario.password
      );

      if (scenario.expectedResult === 'success') {
        await expect(page).toHaveURL(/inventory.html/);
      } else {
        await expect(loginPage.getErrorMessage()).toBeVisible();

        await expect(loginPage.getErrorMessage())
          .toContainText(scenario.expectedError);
      }

    });

  }

});
