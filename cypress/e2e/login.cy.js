
import LoginPage from '../pages/LoginPage';
import scenarios from '../../shared/test-data/loginScenarios.json';

describe('Data-Driven Login Test Suite', () => {

  beforeEach(() => {
    LoginPage.visit();
  });

  scenarios.forEach((scenario) => {

    it(`${scenario.id}: ${scenario.description}`, () => {

      LoginPage.login(
        scenario.username,
        scenario.password
      );

      if (scenario.expectedResult === 'success') {
        cy.url().should('include', '/inventory.html');
      } else {
        LoginPage.getErrorMessage()
          .should('be.visible')
          .and('contain.text', scenario.expectedError);
      }

    });

  });

});
