class LoginPage {
    get usernameInput() {
        return cy.getByTestId('username');
    }
    get passwordInput() {
        return cy.getByTestId('password');
    }
    get loginButton() {
        return cy.getByTestId('login-button');
    }

    get errorMessage() {
        return cy.getByTestId('login-error');
    }

    visit() {
        cy.visit('/login.html');
    }

    login(username, password) {
        this.usernameInput.type(username);
        this.passwordInput.type(password);
        this.loginButton.click();
    }
}

export default new LoginPage();