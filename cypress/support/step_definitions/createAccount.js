import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import {createAccount} from "../../pageObjects/createAccount";

const createAccountPage = new createAccount();
let accountData = {};

Given('User opens the create account page', () => {
    cy.visit('/customer/account/create/')
})

When('User fill in the form with valid details:', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})

Then('User submit the form', () => {
    createAccountPage.clickCreateAccount()
})

Then('User should be redirected to the account page Then User should see a success message: {string}', (notiMessage) => {
    createAccountPage.notificationMessage(notiMessage)
})

When('User fill in the form with empty fields', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {

        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})

Then('User should see a required field message: {string}', (requiredMessage) => {
    createAccountPage.checkRequiredFieldMessage(requiredMessage)
})

// email không hợp lệ
When('User fill in the form with invalid email', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})

Then('User should see an invalid email message: {string}', (invalidEmailMessage) => {
    createAccountPage.checkInvalidEmailMessage(invalidEmailMessage)
})

// Mật khẩu ko hợp lệ
When('User fill in the form with confirmpassword mismatch', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})

Then('User should see a confirm password mismatch message {string}', (confirmPasswordErrorMessage) => {
createAccountPage.checkConfirmPasswordErrorMessage(confirmPasswordErrorMessage)
})


When('User fill in the form with password less than 8 characters', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})

Then('User should see a password length message: {string}', (passwordErrorMessage) => {
    createAccountPage.checkPasswordErrorMessage(passwordErrorMessage)
})

// độ dài mật khẩu sai
When('User fill in the form with password correct length but wrong format', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})
Then('User should see a password format message: {string}', (passwordErrorMessage) => {
    createAccountPage.checkPasswordErrorMessage(passwordErrorMessage)
})

// Người dùng đã đk
When('User fill in the form with already registered email', (dataTable) => {
    accountData = dataTable.hashes();
    accountData.forEach(data => {
        createAccountPage.fillFirstName(data.firstName)
        createAccountPage.fillLastName(data.lastName)
        createAccountPage.fillEmail(data.email)
        createAccountPage.fillPassword(data.password)
        createAccountPage.fillConfirmPassword(data.confirmPassword)
    });
})
Then('User should see an already registered email message: {string}', (alreadyRegisteredMessage) => {
    createAccountPage.notificationMessage(alreadyRegisteredMessage)
})
