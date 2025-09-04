class createAccount {
    
    elements = {
        firstNameInput: () => cy.get('#firstname'),
        lastNameInput: () => cy.get('#lastname'),
        emailInput: () => cy.get('#email_address'),
        passwordInput: () => cy.get('#password'),
        confirmPasswordInput: () => cy.get('#password-confirmation'),
        createAccountButton: () => cy.get('button[title="Create an Account"]'),
        notificationMessage: () => cy.get('[data-bind="html: $parent.prepareMessageForHtml(message.text)"]'),
        requiredFieldMessage: () => cy.get('div.mage-error:visible'),
        invalidEmailMessage: () => cy.get('#email_address-error'),
        confirmPasswordErrorMessage: () => cy.get('#password-confirmation-error'),
        passwordErrorMessage: () => cy.get('#password-error')
    }

    fillFirstName(firstName) {
        if (!firstName) return;
        this.elements.firstNameInput().type(firstName);
    }

    fillLastName(lastName) {
        if (!lastName) return;
        this.elements.lastNameInput().type(lastName);
    }

    fillEmail(email) {
        if (!email) return;
        this.elements.emailInput().type(email);
    }

    fillPassword(password) {
        if (!password) return;
        this.elements.passwordInput().type(password);
    }

    fillConfirmPassword(confirmPassword) {
        if (!confirmPassword) return;
        this.elements.confirmPasswordInput().type(confirmPassword);
    }

    clickCreateAccount() {
        this.elements.createAccountButton().click();
    }

    // Verify the notification message after creating an account
    notificationMessage(notiMessage) {
        this.elements.notificationMessage().invoke('text').should('include', notiMessage);
    }

    // Verify the required field message
    // This method is used to check if the required field message is displayed
    checkRequiredFieldMessage(requiredMessage) {
        this.elements.requiredFieldMessage().each($el => {
            expect($el).to.have.text(requiredMessage);
        })
    }

    // Verify the invalid email message
    // This method is used to check if the invalid email message is displayed
    checkInvalidEmailMessage(invalidEmailMessage) {
        this.elements.invalidEmailMessage().should('have.text', invalidEmailMessage);
    }

    // Verify the confirm password error message
    // This method is used to check if the confirm password error message is displayed
    checkConfirmPasswordErrorMessage(confirmPasswordErrorMessage) {
        this.elements.confirmPasswordErrorMessage().should('have.text', confirmPasswordErrorMessage);
    }

    // Verify the password error message
    checkPasswordErrorMessage(passwordErrorMessage) {
        this.elements.passwordErrorMessage().should('have.text', passwordErrorMessage);
    }
}

export {createAccount};