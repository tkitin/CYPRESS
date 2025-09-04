import {Given, When, Then} from "@badeball/cypress-cucumber-preprocessor";
import {login} from "../../pageObjects/login";
import { productDetails } from "../../pageObjects/productDetails";
import {headerLink, getUrl, getLogo} from "../../pageObjects/header";


const productPage = new productDetails();
const loginPage = new login();

Given('At Home Page User select product {string}', (productName) => {
    productPage.selectProduct(productName);
})

When('I view the product details', () => {
})

Then('I should see the product name {string}', (productName) => {
    productPage.checkProductName(productName);
})

Then('I should see the product price {string}', (productPrice) => {
    productPage.checkProductPrice(productPrice);
})

Then('I should see the product description {string}', (productDescription) => {
    productPage.checkProductDescription(productDescription);
})

Then('I should see the product image', () => {
    productPage.checkProductImage();
})

Then('I should see the product reviews', () => {
     productPage.checkProductReviewLink();
     productPage.checkProductReviewCount();
 })

Then('I should see the product rating', () => {
    productPage.checkProductRating()
})

Then('I should see the product availability', () => {
    productPage.checkproductAvailability();
})

Then('I should see the product size options', () => {
    productPage.checkProductSizeOptions();
})

Then('I should see the product color options', () => {
    productPage.checkProductColorOptions();
})

Then('I should see the product quantity selector', () => {
    productPage.checkProductQuantitySelector();
})

Then('I should see the add to cart button', () => {
    productPage.checkProductAddToCartButton();
})

Then('I should see the add to wishlist button', () => {
    productPage.checkProductAddToWishlistButton();
})

Then('I should see the add to compare button', () => {
    productPage.checkProductAddToCompareButton();
})

When('I select a size {string}', (productSize) => {
    productPage.selectSize(productSize);
})

Then('I select color {string}', (productColor) => {
    productPage.selectColor(productColor);
})

Then('I enter a quantity of {string}', (productQuantity) => {
    productPage.enterQuantity(productQuantity);
})

Then('I click the add to cart button', () => {
    productPage.clickAddToCart();
})

Then('I should see the product in the cart with correct details', () => {
    productPage.verifytProductAddedToCart('Radiant Tee', '$22.00', '3');
})

Given('User click the add to wishlist button', () => {
    productPage.clickAddToWishlist();
})

When('I not logged in',() => {
    cy.get('.authorization-link a').should('contain', 'Sign In');
    
})

Then('I should see a login prompt {string}', (errorMessage) => {
    productPage.checkMessageText(errorMessage);
})

Given('I has logged in successfully', () => {
    loginPage.login('QTest1@gmail.com','QTest1123');
})

Then('I should see the product in the wishlist with correct details', () => {
    cy.get('.product-item-name').should('contain', 'Radiant Tee');
})

When('I click the add to compare button', () => {
    productPage.clickAddToCompare();
})

Then('I should see a success message {string} for compare', (successMessage) => {
    productPage.checkMessageText(successMessage);
})

When('I click on the reviews tab', () => {
  productPage.clickReviewsTab()
})

Then('I should see the review rating', () => {
  productPage.verifyReviewRatings()
})

Then('I should see the review comments', () => {
  productPage.verifyReviewComments()
})

Then('I should see the review date', () => {
  productPage.verifyReviewDates()
})

Then('I should see the review author', () => {
  productPage.verifyReviewAuthors()
})

When('I scroll down to the You might also like section', () => {
  cy.scrollTo('bottom');
  cy.wait(1000); 
})

Then('I should see a list of similar products', () => {
  productPage.verifyRelatedProductsList()
})

Then('I should see the product name, price, and image for each similar product', () => {
  productPage.verifyRelatedproductPages()
})

//Add product In stock successfully
Given('I is select product {string} on gear page', (productName) => {
    cy.get('.ui-menu li').contains('Gear').trigger('mouseover', { force: true })
    cy.get('.ui-menu li').contains('Bags').click({ force: true })
    productPage.selectProductByName(productName);
    productPage.verifyInStockStatus();
})
