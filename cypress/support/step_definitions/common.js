import "cypress-real-events/support";
import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { headerLink, getUrl} from "../../pageObjects/header";
import { productDetails} from "../../pageObjects/productDetails";

const header = new headerLink();
const get_Url = new getUrl();
const productPage = new productDetails();


Given('I visit the home page', () => {
  cy.visit("https://magento.softwaretestingboard.com");
});

When ('I click the {string} link', (text) => {
   header.getHeaderLink(text).click(); 
});

When('I hover over the {string} tab', (tabName) => {
  header.getNavLink(tabName).realHover(); 
});

When('I click the {string} tab', (tabName) => {
  header.getNavLink(tabName).click();
});

When ('I click the {string} category', (tabName) => {
  header.getNavLink(tabName).click();
})


When("I click the {string} popup", (popupName) => {
  productPage.clickReview(popupName);
});

When("I click on a product item", () => {
  productPage.clickProduct();
});

When("I click the Submit Reviews button", () => {
  productPage.clickSubmitReviews();
});

When('I click the add to wishlist button', () => {
     productPage.clickAddToWishlist();
});

Then ('I should see the {string} and {string} categories', (link1, link2) =>{
  header.getMenuItems(link1).should("be.visible");
  header.getMenuItems(link2).should("be.visible");
});
Then ('I should see the {string} category', (link) =>{
  header.getMenuItems(link).should("be.visible");
});

Then('I should be navigated to the {string} page', (path) => {
  get_Url.getUrl(path);
});

Then("I should see {int} total items from all pages", (expectedTotal) => {
  productPage.getAllNextItems().then((actualTotal) => {
    expect(actualTotal).to.equal(expectedTotal);
  });
});

Then("I should see an error message {string}", (message) => {
  productPage.checkMessage(message);
});

Then('I should see a success message {string}', (successMessage) => {
    productPage.checkMessageText(successMessage);
});
