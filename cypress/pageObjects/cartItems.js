class cartItems {
    elements = {
        cartIcon: () => cy.get('.minicart-wrapper .showcart'),
        viewCartButton: () => cy.get('.viewcart'),
        productList: () => cy.get('.cart.item'),
        Subtotal: () => cy.get('.subtotal .price'),
        InputQuantity: () => cy.get('.input-text.qty'),
        couponUrl: () => cy.intercept('POST', 'https://magento.softwaretestingboard.com/checkout/cart/couponPost/'),
        messageEvent: () => cy.get('[data-bind="html: $parent.prepareMessageForHtml(message.text)"]', { timeout: 5000 }),
    }

    get cartIcon() {
        return cy.get('.showcart',{timeout:5000});
    }

    navigateToCart() {
        cy.get('.action.showcart', {timeout: 5000}).click({ force: true });
        cy.get('.viewcart').click();
        cy.url().should('include', '/checkout/cart');
        return this;
    }

    viewCart() {
        this.elements.viewCartButton().click({ force: true });
    }

    verifyUrl() {
        cy.url().should('include', '/checkout/cart');
    }

    verifyPageTitle(title) {
        cy.title().should('include', title);
    }

    verifyProductList(expectedCount) {
        this.elements.productList().should('have.length', expectedCount)
        return this
    }

    verifyProductDetail(productName, options = {}) {
        cy.get('.cart.item').contains('.product-item-name', productName).should('exist').and('be.visible');

        if (options.size) {
            cy.contains('.item-options dd', options.size).should('be.visible');
        }

        if (options.color) {
            cy.contains('.item-options dd', options.color).should('be.visible');
        }

        cy.get('.cart-item-qty').should('have.value', options.quantity || 1);
        cy.get('.cart.item').contains('.price', options.expectedPrice).should('be.visible');
        return this;
    }

    verifyProductDetails(productName, options = {}) {
        cy.get('.cart.item').contains('.product-item-name', productName)
            .parents('.cart.item')
            .within(() => {
                if (options.size) cy.contains('.item-options dd', options.size).should('exist');
                if (options.color) cy.contains('.item-options dd', options.color).should('exist');
                this.elements.InputQuantity().should('have.value', options.quantity);
                cy.contains('.price', options.expectedPrice).should('exist');
            });
        return this;

    }

    verifyLineSubtotal(productName, expectedAmount) {
        this.getProductRow(productName).within(() => {
            cy.get('.price-excluding-tax .price', { timeout: 5000 })
                .should('contain', expectedAmount);
        });
        return this;
    }

    verifyCartState(productName, expectedQuantity, expectedSubtotal) {
        this.verifyQuantity(productName, expectedQuantity)
            .verifyLineSubtotal(productName, expectedSubtotal);
        return this;
    }

    verifySubtotal() {
        this.elements.Subtotal().should('be.visible');
        return this;
    }

    verifySubtotals(expectedAmount) {
        this.elements.Subtotal().should('contain', expectedAmount);
        return this;
    }

    verifyOrderTotal() {
        cy.get('.grand.totals .price').should('be.visible');
        return this;
    }

    verifyQuantity(productName, expectedQuantity) {
        this.getProductRow(productName).within(() => {
            this.elements.InputQuantity().should('have.value', expectedQuantity);
        });
        return this;
    }

    updateQuantityForProduct(productName, newQuantity) {
        this.getProductRow(productName).within(() => {
            this.elements.InputQuantity()
                .clear()
                .type(newQuantity)
                .should('have.value', newQuantity);
        });
        return this;
    }

    clickUpdateCart() {
        cy.get('.action.update').click();
        return this;
    }

    getProductRow(productName) {
        // Thử tìm theo selector phổ biến nhất cho từng dòng sản phẩm trong cart
        return cy.get('.cart.item').contains('.product-item-name', productName)
            .closest('.cart.item') // closest sẽ trả về element cha gần nhất khớp selector
            .should('exist');
    }

    removeProduct(productName) {
        this.getProductRow(productName).within(() => {
            cy.get('.action-delete, .action-remove', { timeout: 8000 })
                .first()
                .click({ force: true }); // Force click for hidden elements
        });
        return this;
    }

    verifyEmptyCart() {
        cy.get('.cart-empty', { timeout: 10000 }).should('be.visible');
        return this;
    }

    verifyEmptyMessage(message) {
        cy.get('.cart-empty', { timeout: 8000 })
            .should('contain', message)
            .and('be.visible');
        return this;
    }

    verifyProductAbsence(productName) {
        cy.get('body').then(($body) => {
            if ($body.find('.product-item-name:contains("' + productName + '")').length > 0) {
                throw new Error(`Product ${productName} still exists in cart`);
            }
        });
        return this;
    }

    InvalidQuantityUpdate(productName, invalidQuantity) {
        this.getProductRow(productName).within(() => {
            this.elements.InputQuantity()
                .clear()
                .type(invalidQuantity)
                .should('have.value', invalidQuantity);
        });
        return this;
    }

    verifyQuantityMinValidation(productName) {
        this.getProductRow(productName).within(() => {
            cy.get('.input-text')
                .should('have.attr', 'data-validate')
                .and('include', 'validate-greater-than-zero');
        });
        return this;
    }

    verifyQuantityErrorMessage(errMessage) {
        cy.get('.mage-error')
            .should('be.visible')
            .and('contain', errMessage);
        return this;
    }

    //coupon code
    applyCouponCode(code) {
        // Expand coupon section if needed
        cy.get('body').then(($body) => {
            if ($body.find('#block-discount-heading').length) {
                cy.get('#block-discount-heading').click();
            }
        });

        cy.get('#coupon_code')
            .clear()
            .type(code);
        cy.get('.action.apply', { timeout: 5000 })
            .should('be.visible')
            .click();

        // Wait for coupon processing
        cy.get('.loader', { timeout: 10000 }).should('not.exist');
        cy.get('[data-bind="html: $parent.prepareMessageForHtml(message.text)"]', { timeout: 5000 })
            .invoke('text')
            .should('include', 'You used coupon code');
        return this;
    }

    // verifyDiscountApplied(expectedDiscount) {
    //     cy.get('.totals.discount', { timeout: 10000 })
    //         .should('be.visible')
    //         .within(() => {
    //             cy.get('.price').should('contain', expectedDiscount);
    //         });
    //     return this;
    // }

    // verifyDiscountedTotal(expectedTotal) {
    //     cy.get('.grand.totals .price', { timeout: 5000 })
    //         .should('contain', expectedTotal);
    //     return this;
    // }

    calculateExpectedDiscount(subtotal, discountPercentage) {
        return subtotal * (discountPercentage / 100);
    }

    verifyDiscountApplied() {
        // First get the subtotal
        return cy.get('.totals.sub .price').invoke('text').then(subtotalText => {
            const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));

            // Then get the discount percentage from the coupon
            return cy.get('[data-th="Discount"] .price').invoke('text').then(discountText => {
                const discountAmount = parseFloat(discountText.replace(/[^0-9.]/g, ''));

                // Verify discount is reasonable (1-100% of subtotal)
                expect(discountAmount).to.be.gt(0)
                    .and.lt(subtotal);

                return {
                    subtotal,
                    discountAmount,
                    expectedTotal: subtotal - discountAmount
                };
            });
        });
    }

    verifyDiscountedTotal() {
        this.verifyDiscountApplied().then(({ expectedTotal }) => {
            cy.get('.grand.totals .price')
                .invoke('text')
                .then(totalText => {
                    const actualTotal = parseFloat(totalText.replace(/[^0-9.]/g, ''));
                    expect(actualTotal).to.equal(expectedTotal);
                });
        });
        return this;
    }

    verifyPercentageDiscount(expectedPercentage) {
        cy.get('.totals.sub .price').invoke('text').then(subtotalText => {
            const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
            const expectedDiscount = subtotal * (expectedPercentage / 100);

            // Lấy discount
            cy.get('[data-th="Discount"] .price').invoke('text').then(discountText => {
                const discountAmount = Math.abs(parseFloat(discountText.replace(/[^0-9.]/g, '')));


                // Tính expected discount (ví dụ 10%)
                const expectedDiscount = subtotal * (expectedPercentage / 100);
                cy.log('Expected Discount:', expectedDiscount);

                // So sánh
                expect(discountAmount).to.be.closeTo(expectedDiscount, 0.1);

                // Kiểm tra grand total
                cy.get('.grand.totals .price').invoke('text').then(totalText => {
                    const actualTotal = parseFloat(totalText.replace(/[^0-9.]/g, ''));
                    const expectedTotal = subtotal - discountAmount;

                    expect(actualTotal).to.be.closeTo(expectedTotal, 0.1);
                });
            });
        });
    }

    applyInvalidCoupon(couponCode) {
        // Store the original total before applying the coupon
        return cy.get('.totals.sub .price').invoke('text').then(originalTotal => {
            this.originalTotal = originalTotal.trim();
            cy.get('body').then(($body) => {
                if ($body.find('#block-discount-heading').length && $body.find('#coupon_code').is(':hidden')) {
                    cy.get('#block-discount-heading').click();
                }
            });
            // Attempt to apply coupon
            cy.get('#coupon_code').clear().type(couponCode);
            return cy.get('.action.apply').click();
        });
    }

    verifyErrorMessage(errMessage) {
        this.elements.messageEvent()
            .should('be.visible')
            .and('contain', errMessage);
        return this;
    }

    verifyTotalUnchanged() {
        cy.get('.grand.totals .price')
            .invoke('text')
            .then(currentTotal => {
                expect(currentTotal.trim()).to.equal(this.originalTotal);
            });
        return this;
    }

    getCartAmounts() {
        return {
            subtotal: this.getPriceValue('.subtotal .price'),
            shipping: this.getPriceValue('.totals.shipping .price'),
            total: this.getPriceValue('.grand.totals .price')
        };
    }

    getPriceValue(selector) {
        return cy.get(selector)
            .should('be.visible')
            .invoke('text')
            .then(text => parseFloat(text.replace(/[^0-9.]/g, '')));
    }

    verifyShippingCalculation() {
        return this.getCartAmounts().then(amounts => {
            // Verify initial state (total = subtotal before shipping)
            expect(amounts.total).to.equal(amounts.subtotal);

            // Return amounts for further verification
            return amounts;
        });
    }

    verifyFinalTotalWithShipping() {
        cy.get('.subtotal .price').invoke('text').then(subtotalText => {
            const subtotal = parseFloat(subtotalText.replace(/[^0-9.]/g, ''));
            cy.get('.totals.shipping .price').invoke('text').then(shippingText => {
                const shipping = parseFloat(shippingText.replace(/[^0-9.]/g, ''));
                cy.get('.grand.totals .price').invoke('text').then(grandTotalText => {
                    const grandTotal = parseFloat(grandTotalText.replace(/[^0-9.]/g, ''));
                    expect(grandTotal).to.be.closeTo(subtotal + shipping, 0.1);
                });
            });
        });
    }

}
export {cartItems};