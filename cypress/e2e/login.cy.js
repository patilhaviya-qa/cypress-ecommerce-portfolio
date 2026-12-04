import LoginPage from '../pages/LoginPage';

describe('User Authentication Flow', () => {
  beforeEach(function () {
    cy.fixture('users').as('userData');
  });

  it('should log in successfully with valid credentials', function () {
    cy.login(this.userData.validUser.email, this.userData.validUser.password);

    LoginPage.loggedInBanner
      .should('be.visible')
      .and('contain.text', this.userData.validUser.name);
  });

  it('should display an error message with invalid credentials', function () {
    cy.login(this.userData.invalidUser.email, this.userData.invalidUser.password);

    LoginPage.errorMessage.should('be.visible');
  });
});