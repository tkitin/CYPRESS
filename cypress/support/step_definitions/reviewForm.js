import { When} from "@badeball/cypress-cucumber-preprocessor";
import { productDetails } from "../../pageObjects/productDetails";
import { headerLink } from "../../pageObjects/header";


const product = new productDetails();
const header = new headerLink();

When ("I hover the Women and I click the top tab", () => {
  cy.get('#ui-id-4').realHover(); // hover vào Women 
  cy.get('#ui-id-9').should('be.visible').click(); // chọn Tops
});

When("I try to submit a review without logging in", () => {
  product.fillReviewForm();
});


When("I input correct email and password", () => {
  product.fillLoginForm("testuser@example.com", "TestPassword123");
});


When("I click the {string} button", (btnText) => {
  product.clickSignInButton(); // có thể thêm kiểm tra nếu cần
});


When("I try to submit a review without purchasing the product", () => {
  product.fillReviewForm();
});




