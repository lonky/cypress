import loginPage from './pageObjects/LoginPage';


Cypress.Commands.add('getByTestId', (testId) => {
    return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add('loginAsStandardUser', () => {
    cy.session('loginAsStandardUser', () => {
          loginPage.visit();
                cy.env(['password']).then(({ password }) => {
                    loginPage.login('standard_user', password);
                });
                cy.url().should('not.include', 'login.html');
    }, { cacheAcrossSpecs: true })
});