import LoginPage from '../pages/LoginPage';

describe('User Authentication Flow', () => {
  beforeEach(function () {
    cy.fixture('users').as('userData')
  });

  it('Successful Login', function () {
    cy.login(this.userData.validUser.email, this.userData.validUser.password)

    LoginPage.loggedInBanner
      .should('be.visible')
      .and('contain.text', this.userData.validUser.name)
    LoginPage.VerifyHomePage
      .should('be.visible')
      .and('contain.text','AutomationExercise')
  });

  it('Successful Logout', function () {
    cy.login(this.userData.validUser.email, this.userData.validUser.password)
    LoginPage.loggedInBanner
      .should('be.visible')
      .and('contain.text', this.userData.validUser.name)
    LoginPage.VerifyHomePage
      .should('be.visible')
      .and('contain.text','AutomationExercise')
    LoginPage.ClickLogout
    LoginPage.VerifyLoginPage
      .should('be.visible')
  });

  it('Login with Invalid Credentials', function () {
    cy.login(this.userData.invalidUser.email, this.userData.invalidUser.password);

    LoginPage.errorMessage.should('be.visible')
  });

  it ('Create and Delete New User', function() {
    LoginPage.visit()
    LoginPage.submitNewUser(this.userData.NewUser.name,this.userData.NewUser.email)
    LoginPage.FillAccountDetails()
    LoginPage.VerifyAccountCreatedDeleted
      .should('be.visible')
      .and ('contain.text','Account Created!')
    LoginPage.ClickContinue
    LoginPage.VerifyHomePage
      .should('be.visible')
      .and('contain.text','AutomationExercise')
    LoginPage.ClickDeleteAccount
    LoginPage.VerifyAccountCreatedDeleted
      .should('be.visible')
      .and ('contain.text','Account Deleted!')
  
  })
  it ('Create new user with existing email', function() {
    LoginPage.visit()
    LoginPage.submitNewUser(this.userData.validUser.name,this.userData.validUser.email)
    LoginPage.DuplicateSignupMessage.should('be.visible')
  })
});