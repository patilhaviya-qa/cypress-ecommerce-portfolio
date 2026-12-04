class LoginPage {
  visit() {
    cy.visit('/login');
  }

  get emailInput() {
    return cy.get('[data-qa="login-email"]');
  }

  get passwordInput() {
    return cy.get('[data-qa="login-password"]');
  }

  get loginButton() {
    return cy.get('[data-qa="login-button"]');
  }

  get errorMessage() {
    return cy.contains('Your email or password is incorrect!');
  }

  get loggedInBanner() {
    return cy.contains('Logged in as');
  }

  submitLogin(email, password) {
    this.emailInput.clear().type(email);
    this.passwordInput.clear().type(password);
    this.loginButton.click();
  }
}

export default new LoginPage();