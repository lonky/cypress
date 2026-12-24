import shopPage from '../support/pageObjects/ShopPage';

describe('login', () => {
    it('Search for product', () => {
      cy.loginAsStandardUser();
      shopPage.visit();
      shopPage.searchProduct('Wireless');
      shopPage.productName.should('have.text', 'Wireless Headphones');
    });
});
