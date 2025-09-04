class login{

    elements = {
        emailInput: () => cy.get('#email'),
        passwordInput: () => cy.get('#pass'),
        loginButton: () => cy.get('#send2'),
        errorMessage: () => cy.get('[data-bind="html: $parent.prepareMessageForHtml(message.text)"]'),
        requiredFieldMessage: () => cy.get('div.mage-error'),
        emailErrorMessage: () => cy.get('#email-error'),
        loginLink: () => cy.get('.authorization-link a')
    }

    login(email, password){
        this.elements.loginLink().first().click();
        this.fillEmail(email);
        this.fillPassword(password);
        this.clickLogin();

    }

    fillEmail(email) {
        if (!email) {
            console.warn('Email is empty, skipping email input step'); // Log cảnh báo
            return; // Bỏ qua bước nhập liệu
        }
        this.elements.emailInput().type(email);
    }

    fillPassword(password) {
        //if (!password) throw new Error('Password is required');
        if (!password) {
            console.warn('Password is empty, skipping password input step'); // Log cảnh báo
            return; // Bỏ qua bước nhập liệu
        }
        this.elements.passwordInput().type(password);
    }

    clickLogin() {
        this.elements.loginButton().click();
    }

    checkErrorMessage(errorMessage) {
        this.elements.errorMessage().should('be.visible').should('have.text', errorMessage);
    }

    checkRequiredFieldMessage(requiredMessage) {
        this.elements.requiredFieldMessage().should('have.text', requiredMessage);
    }

    checkEmailErrorMessage(emailErrorMessage) {
        this.elements.emailErrorMessage().should('have.text', emailErrorMessage);
    }
}

export {login};
// Compare this snippet from cypress/integration/login/login.js:
