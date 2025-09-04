import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import {login} from "../../pageObjects/login";

const loginPage = new login();
const messageError = 'The account sign-in was incorrect or your account is disabled temporarily. Please wait and try again later.'
const messageErrorRequired = `A login and a password are required.`
const messageRequiredField = 'This is a required field.'
const messageInvalidEmail = 'Please enter a valid email address (Ex: johndoe@domain.com).'

Given('User opens the login page', () => {
    cy.visit('/customer/account/login/')
});

When('User enter the username {string}', (username) => {
    loginPage.fillEmail(username)
});

When('User enter the password {string}', (password) => {
    loginPage.fillPassword(password)
});

When('User click on the signin button', () => {
    loginPage.clickLogin()
});

Then('User will be loggin successful', () => {
    cy.url().should('include', '/customer/account/')
});

Then('User will be see a failed message', () => {
    loginPage.checkErrorMessage(messageError)
});


Then('User will be see a message required username and password', () => {
    loginPage.checkErrorMessage(messageErrorRequired)
});

Then('User will be see a message required field', () => {
    loginPage.checkRequiredFieldMessage(messageRequiredField)
});

Then('User will be see a message invalid email format', () => {
    loginPage.checkEmailErrorMessage(messageInvalidEmail)
});
