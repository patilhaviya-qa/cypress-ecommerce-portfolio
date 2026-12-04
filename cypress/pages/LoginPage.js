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

    get DuplicateSignupMessage() {
    return cy.contains('Email Address already exist!');
  }

  get loggedInBanner() {
    return cy.contains('Logged in as');
  }

  submitLogin(email, password) {
    this.emailInput.clear().type(email);
    this.passwordInput.clear().type(password);
    this.loginButton.click();
  }

  submitNewUser(name,email) {
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(email);
    cy.get('[data-qa="signup-button"]').click();
  }

  FillAccountDetails() {
    cy.get('#id_gender1').click();
    cy.get('#password').type('test@123');
    cy.get('#first_name').type('Test');
    cy.get('#last_name').type('User');
    cy.get('#address1').type('Test Adress');
    cy.get('#country').select('India');
    //cy.get('option[value="India"]').select();
    cy.get('#state').type('Maharashtra');
    cy.get('#city').type('Mumbai');
    cy.get('#zipcode').type('400007');
    cy.get('#mobile_number').type('9869711111');
    cy.contains('button','Create Account').click()
  }
  
  get VerifyAccountCreatedDeleted() {
    return cy.get('b')
  }



  get ClickLogout()
  {
    return cy.get('a[href="/logout"]').click();
    
  }

  get VerifyLoginPage()
  {
    return cy.contains('Login to your account');
  }

  get VerifyHomePage()
  {
    return cy.get('.active h1');
  }
  get ClickContinue()
  {
    return cy.contains('Continue').click();
  }

  get ClickDeleteAccount()
  {
    return cy.get('a[href="/delete_account"]').click();
  
  }


  
}

export default new LoginPage();