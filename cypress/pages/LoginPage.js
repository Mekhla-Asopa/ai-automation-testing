
class LoginPage {

  elements = {
    username: () => cy.get('[data-test="username"]'),
    password: () => cy.get('[data-test="password"]'),
    loginButton: () => cy.get('[data-test="login-button"]'),
    errorMessage: () => cy.get('[data-test="error"]'),
  };

  visit() {
    cy.visit('https://www.saucedemo.com/');
  }

  
enterUsername(username) {
  this.elements.username().clear();

  if (username) {
    this.elements.username().type(username);
  }
}

enterPassword(password) {
  this.elements.password().clear();

  if (password) {
    this.elements.password().type(password);
  }
}

  clickLogin() {
    this.elements.loginButton().click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  getErrorMessage() {
    return this.elements.errorMessage();
  }
}

export default new LoginPage();
