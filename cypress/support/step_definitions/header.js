import { Then } from "@badeball/cypress-cucumber-preprocessor";
import {headerLink, getUrl, getLogo} from "../../pageObjects/header";
// const home = new homePage();
const header = new headerLink();
const get_Url = new getUrl();
const getLogoImg = new getLogo();

Then("I should see the {string} and {string} link in the header", function (link1, link2) {
  header.getHeaderLink(link1).should("be.visible");
  header.getHeaderLink(link2).should("be.visible");
});

Then ('I should be redirected to the login page', () => {
    get_Url.getUrl('/customer/account/login');
});

Then ('I should be redirected to the create account customer page', () => {
    get_Url.getUrl('/customer/account/create');
});

Then ('I should see the logo image displayed', () => {
    getLogoImg.getLogo().should('be.visible');
});
