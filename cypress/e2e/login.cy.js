import loginPage from "../support/pageObjects/LoginPage";


describe('login', () => {
    it('login with valid creds', () => {
      cy.loginAsStandardUser();
    });
    it('login with wrong creds', () => {
        loginPage.visit();
        loginPage.login('user', 'Password');
        cy.url().should('include', 'login.html');
        loginPage.errorMessage.should('contain.text', 'Username and password do not match any user in this service');
    });
});
