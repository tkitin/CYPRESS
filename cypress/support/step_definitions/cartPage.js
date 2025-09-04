import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import {cartItems} from "../../pageObjects/cartItems";
import {productDetails} from "../../pageObjects/productDetails";
import {headerLink, getUrl, getLogo} from "../../pageObjects/header";

const header = new headerLink();
const productPage = new productDetails();
const cartPage = new cartItems();

// Scenario: Navigate to cart page
Given('I am on any page of the Magento store', () => {
    cy.visit('/');
});
When('I click on the cart icon in the header', () => {
    cartPage.cartIcon.click();
});
Then('I should be redirected to the cart page', () => {
    cartPage.viewCart();
});
Then('The cart page URL should be correct', () => {
    cartPage.verifyUrl();
});
Then('The cart page title should contain {string}', (title) => {
    cartPage.verifyPageTitle(title);
});

//Scenario: Điều hướng đến trang giỏ hàng sau khi thêm sản phẩm vào giỏ hàng thành công
Given('I have added products to my cart', (dataTable) => {
    dataTable.hashes().forEach(row => {
        productPage
            .selectProduct(row.productName)
            .selectSize(row.size)
            .selectColor(row.color)
            .enterQuantity(row.quantity)
            // Giả sử thêm sản phẩm vào giỏ hàng
            .clickAddToCart();
        cy.wait(3000); // chờ cart cập nhật
    });
});

When('I navigate to the cart page', () => {
    cartPage.cartIcon.click();
    cartPage.viewCart();
})

Then('I should see a list of products in my cart', () => {
    cartPage.verifyProductList(1);
})

Then('Each product should display its name, price, quantity, and total price', () => {
    cartPage.verifyProductDetail('Radiant Tee', {
        size: 'M',
        color: 'Orange',
        quantity: '3',
        expectedPrice: '$66.00' // 3 x $22.00
    });
});
Then('The cart should display the subtotal and total amount', () => {
    cartPage
        .verifySubtotal()
        .verifyOrderTotal();
})

//Scenario: Thêm nhiều sản phẩm vào giỏ hàng
Given('I have added these products to my cart', (dataTable) => {
    const products = dataTable.hashes();
    products.forEach(product => {
        productPage
            .selectProduct(product.productName)
            .selectSize(product.size)
            .selectColor(product.color)
            .enterQuantity(product.quantity)
            .clickAddToCart();
        cy.wait(2000); // Chờ giỏ hàng cập nhật
    });
});

When('I view my shopping cart', () => {
    cartPage.navigateToCart()
});
Then('I should see {int} distinct products in the cart', (expectedCount) => {
    cartPage.verifyProductList(expectedCount);
});
Then('Subtotal equals the total price of the product list in the shopping cart', () => {
    cartPage
        .verifyProductDetails('Radiant Tee', {
            size: 'M',
            color: 'Orange',
            quantity: '3',
            expectedPrice: '$66.00' // 3 x $22
        })
        .verifyProductDetails('Breathe-Easy Tank', {
            size: 'M',
            color: 'Purple',
            quantity: '3',
            expectedPrice: '$102.00' // 3 x $34
        });
    // Xác minh tổng của (66 + 102 = 168)
    cartPage.verifySubtotals('$168.00');
});

//Scenario: Cập nhật tăng số lượng sản phẩm trong giỏ hàng
Given('I have {string} in my cart with quantity {int}', (productName, quantity) => {
    productPage
        .selectProduct(productName)
        .selectSize('M')// mặc định size M
        .selectColor('Orange')// Mặc định màu cam
        .enterQuantity(quantity)
        .clickAddToCart();
    cy.wait(2000);
    cartPage.navigateToCart();
});
When('I change the quantity to {int}', (newQuantity) => {
    cartPage.updateQuantityForProduct('Radiant Tee', newQuantity);
});
When('I click button Update shopping cart', () => {
    cartPage.clickUpdateCart();
})

Then('I should see the quantity feild show {string}', (expectedQuantity) => {
    cartPage.verifyQuantity('Radiant Tee', expectedQuantity);
});
Then('The subtotal updates accordingly', () => {
    cartPage.verifySubtotals('$66.00'); // 3 x $22
});

Then('The quantity field show {string}', (expectedQuantity) => {
    cartPage.verifyQuantity('Radiant Tee', expectedQuantity);
});
Then('The line subtotal equals {string}', (expectedSubtotal) => {
    cartPage.verifyLineSubtotal('Radiant Tee', expectedSubtotal);
});

//Scenario: remove sản phẩm từ giỏ hàng
Given('I have {string} in my cart', (productName) => {
    productPage
        .selectProduct(productName)
        .selectSize('M') // Default size
        .selectColor('Orange') // Default color
        .enterQuantity(1)
        .clickAddToCart();
    cy.wait(2000);
    cartPage.navigateToCart();
});
When('I click {string} for this product', (buttonText) => {
    if (buttonText === 'Remove Item') {
        cartPage.removeProduct('Radiant Tee');
    }
});
Then('The product disappears from the cart', () => {
    cartPage.verifyProductAbsence('Radiant Tee');
});
Then('The Cart page return empty And show message {string}', (message) => {
    cartPage
        .verifyEmptyCart()
        .verifyEmptyMessage(message);
});

Then('The quantity field should not be less than 1', () => {
    cartPage.verifyQuantityMinValidation('Radiant Tee');
});
Then('The error message {string} should be displayed', (errMessage) => {
    cartPage.verifyQuantityErrorMessage(errMessage);
});

//áp dụng mã giảm giá
Given('I have products in my cart', (dataTable) => {
    const products = dataTable.hashes();

    products.forEach(product => {
        productPage
            .selectProduct(product.productName)
            .selectSize('M')
            .selectColor(product.color)
            .enterQuantity(product.quantity)
            .clickAddToCart();
    });
    cy.wait(2000);
    cartPage.navigateToCart();
});
When('I apply a coupon code {string}', (couponCode) => {
    cartPage.elements.couponUrl().as('applyCoupon');
    cartPage.applyCouponCode(couponCode);
    cy.wait('@applyCoupon').its('response.statusCode').should('eq', 200);
});
Then('A {int}% discount should be applied', (percentage) => {
    cartPage.verifyPercentageDiscount(percentage)
});
Then('The cart should display the updated total with the discount applied', () => {
    //($78 - $7.80 = $70.20)
    cartPage.verifyDiscountedTotal();
});

//Mã giảm có sẵn
When('I apply an invalid coupon code {string}', (couponCode) => {
    cartPage.elements.couponUrl().as('applyCoupon');
    cartPage.applyInvalidCoupon(couponCode);
    cy.wait('@applyCoupon').its('response.statusCode').should('eq', 400);
});
Then('The error message {string} should be invalid coupon code', (errMessage) => {
    cartPage.verifyErrorMessage(errMessage);
});
Then('The cart total should remain unchanged', () => {
    cartPage.verifyTotalUnchanged();
});

// áp dụng miễn phí ship
When('I apply a shipping fee of {string}', (shippingFee) => {
    cy.get('#block-shipping').click(); // Click vào phần shipping nếu có
    cy.get('#co-shipping-method-form .price').each(($el, idx, $list) => {
        const priceText = $el.text().replace(/[^0-9.]/g, '');
        const expected = shippingFee.replace(/[^0-9.]/g, '');
        if (expected === priceText) {
            // Tìm radio button trong cùng dòng với .price này
            // cy.wrap($el)
            //     .closest('tr') // tuỳ HTML, có thể là tr hoặc .row
            //     .find('input[type="radio"]')
            //     .check({ force: true });

        cy.get('#co-shipping-method-form input[type="radio"]').eq(idx).check({ force: true });
        }
    });
});
Then('I should see the shipping cost and total before adding shipping cost in cart', () => {
    // Kiểm tra phí ship hiển thị đúng
    cy.get('.totals.shipping span.price').should('be.visible');
    // Kiểm tra tổng trước khi cộng phí ship (nếu cần)
    cy.get('.subtotal .price').should('be.visible');
});
Then('The total amount should reflect the added shipping cost', () => {
    cartPage.verifyFinalTotalWithShipping();
});