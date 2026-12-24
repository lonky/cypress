class ShopPage {
    get searchInput() {
        return cy.getByTestId('search-input');
    }

    get productName() {
        return cy.getByTestId('product-name');
    }

    visit() {
        cy.visit('/shop.html');
    }

    searchProduct(productName) {
        this.searchInput.type(productName);
    }
}

export default new ShopPage();