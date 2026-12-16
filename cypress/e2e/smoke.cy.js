
describe('Smoke Test Suite', () => {

  it('Should load the application successfully', () => {
    cy.visit('https://example.cypress.io');

    cy.title().should('include', 'Cypress');

    cy.contains('Kitchen Sink').should('be.visible');
  });

});
