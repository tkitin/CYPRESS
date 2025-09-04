

class productDetails {
  //Lấy tất cả item ở trang hiện tại => trả về số lượng sản phẩm
  getAllCrrentItems() {
    return cy.get(".product-items .product-item-info:visible").then(($item) => {
      return $item.length;
    });
  }

  //kiểm tra có nút Next không => trả về True nếu có nút Next
  hasNextPage() {
    return cy.get("body").then(($body) => {
      // Kiểm tra xem phần tử li.pages-item-next có tồn tại trong body không
      const $next = $body.find("li.pages-item-next");

      // Nếu không có nút next => false
      if ($next.length === 0) {
        return false;
      }

      // Nếu có => kiểm tra có bị disabled và có hiển thị không
      return !$next.hasClass("disabled") && $next.is(":visible");
    });
  }

  //Click sang trang kế tiếp
  clickNextPage() {
    cy.get("li.pages-item-next > a:visible").click({ force: true });
  }
  //Hàm đệ quy đếm số lượng item trong nhiều trang tiếp theo
  getAllNextItems() {
    return this.getAllCrrentItems().then((currentItem) => {
      return this.hasNextPage().then((hasNext) => {
        if (hasNext) {
          this.clickNextPage();
          cy.wait(1000);
          return this.getAllNextItems().then((nextItem) => {
            return currentItem + nextItem;
          });
        } else {
          return currentItem;
        }
      });
    });
  }

  //click chọn 1 sản phẩm v
  clickProduct() {
    cy.get('.product-item').eq(0).click();
  }

  //click review form
  clickReview(popupName) {
    cy.contains(popupName).click({ force: true });
  }

  // thực hiện đánh giá
  fillReviewForm() {
    //chọn đánh giá
    cy.get('#Rating_2_label').click();
    //to fill nick name
    cy.get('#nickname_field').type('Tien Kim');
    //to fill sumary
    cy.get('#summary_field').type('Tôi không thích sản phẩm này');
    //To fill review
    cy.get('#review_field').type('Tôi không thích sản phẩm này');

  }

  //Click submit review
  clickSubmitReview() {
    cy.contains('button', 'Submit Review').click({ force: true });
  }

  //Kiểm tra thông báo có hiện ra không
  checkMessage(message) {
    cy.contains(message).should("be.visible");
  }

  //kiểm tra review có được submit hay không
  clickSubmitReviews() {
    cy.contains('button', 'Submit Review').click({ force: true });
  }

  // Click vào link "Sign In"
  clickSignInLink() {
    cy.get('a[href$="customer/account/login/"]').click({ force: true });
  }

  // Điền email và mật khẩu hợp lệ
  fillLoginForm(email, password) {
    cy.get('#email').type(email);
    cy.get('#pass').type(password);
  }

  // Click vào nút Sign In
  clickSignInButton() {
    cy.get('#send2').click();
  }


  //product details
  elements = {
    productStockStatus: () => cy.get('.stock span'),
    productName: () => cy.get('.product-info-main .page-title'),
    productPrice: () => cy.get('.product-info-price .price'),
    productDescription: () => cy.get('.product.attribute.description'),
    productAddToCartButton: () => cy.get('#product-addtocart-button'),
    productAddToWishlistButton: () => cy.get('.action.towishlist'),
    productAddToCompareButton: () => cy.get('.action.tocompare'),
    productImage: () => cy.get('.fotorama__img'),
    productReviewLink: () => cy.get('.reviews-actions a'),
    productReviewCount: () => cy.get('.reviews-actions span'),
    productRating: () => cy.get('.rating-summary'),
    productAvailability: () => cy.get('.product-info-stock-sku'),
    productSizeOptions: () => cy.get('.product-options-wrapper .size'),
    productColorOptions: () => cy.get('.product-options-wrapper .color'),
    productQuantitySelector: () => cy.get('.product-options-bottom .qty'),
    sizeOptions: (size) => cy.get(`.swatch-option.text[option-label="${size}"]`),
    colorOptions: (color) => cy.get(`.swatch-option.color[option-label="${color}"]`),
    quantityInput: () => cy.get('#qty'),
    miniCart: () => cy.get('.minicart-items-wrapper'),
    showCartButton: () => cy.get('.showcart'),
    messageText: () => cy.get('[data-bind="html: $parent.prepareMessageForHtml(message.text)"]'),
    reviewsTab: () => cy.get('#tab-label-reviews-title'),
    reviewSection: () => cy.get('#product-review-container'),
    reviewItems: () => cy.get('.review-item'),
    reviewRatings: () => cy.get('.review-ratings'),
    reviewComments: () => cy.get('.review-content'),
    reviewDates: () => cy.get('.review-date'),
    reviewAuthors: () => cy.get('.review-author'),
    relatedProducts: () => cy.get('.products-grid .product-item'),
    relatedProductNames: () => cy.get('.products-grid .product-item-name'),
    relatedProductPrices: () => cy.get('.products-grid .price'),
    relatedProductImages: () => cy.get('.products-grid .product-image-photo')
  }

  selectProduct(productName) {
    cy.visit('/');
    cy.get('.product-item-link').contains(productName).click();
    return this;
  }

  checkProductName(productName) {
    this.elements.productName().should('contain', productName);
  }

  checkProductPrice(productPrice) {
    this.elements.productPrice().should('have.text', productPrice);
  }

  checkProductDescription(productDescription) {
    this.elements.productDescription().should('include.text', productDescription);
  }

  checkProductAddToCartButton() {
    this.elements.productAddToCartButton().should('be.visible');
  }

  checkProductAddToWishlistButton() {
    this.elements.productAddToWishlistButton().should('be.visible');
  }

  checkProductAddToCompareButton() {
    this.elements.productAddToCompareButton().should('be.visible');
  }

  checkProductImage() {
    this.elements.productImage().should('be.visible').and(($img) => {
      expect($img[0].naturalWidth).to.be.greaterThan(0);
    });
  }

  checkProductReviewLink() {
    this.elements.productReviewLink().should('be.visible');
  }

  checkProductReviewCount() {
    this.elements.productReviewCount().should('be.visible');
  }

  checkProductRating() {
    this.elements.productRating().should('be.visible');
  }

  checkproductAvailability() {
    this.elements.productAvailability().should('be.visible');
  }

  checkProductSizeOptions() {
    this.elements.productSizeOptions().should('be.visible');
  }

  checkProductColorOptions() {
    this.elements.productColorOptions().should('be.visible');
  }

  checkProductQuantitySelector() {
    this.elements.productQuantitySelector().should('be.visible');
  }

  checkProductAddToWishlistButton() {
    this.elements.productAddToWishlistButton().should('be.visible');
  }

  checkProductAddToCompareButton() {
    this.elements.productAddToCompareButton().should('be.visible');
  }

  checkMessageText(messageText) {
    this.elements.messageText().should('be.visible').should('include.text', messageText);
  }

  selectSize(size) {
    this.elements.sizeOptions(size).click();
    return this;
  }

  selectColor(color) {
    this.elements.colorOptions(color).click();
    return this;
  }

  enterQuantity(quantity) {
    this.elements.quantityInput().clear().type(quantity);
    return this;
  }

  clickAddToCart() {
    this.elements.productAddToCartButton().click();
  }

  clickAddToWishlist() {
    this.elements.productAddToWishlistButton().click();
  }

  clickAddToCompare() {
    this.elements.productAddToCompareButton().click();
  }

  openMiniCart() {
    this.elements.showCartButton().click();
    return this;
  }

  verifytProductAddedToCart(productName, productPrice, qty) {
    this.openMiniCart();
    this.elements.miniCart().should('be.visible');
    this.elements.miniCart().find('.product-item-name').should('contain', productName);
    this.elements.miniCart().find('.minicart-price').should('contain', productPrice);
    this.elements.miniCart().find('.minicart-items input.item-qty').should('have.value', qty); // Assuming quantity is 1
    return this;
  }

  // reviews section
  clickReviewsTab() {
    this.elements.reviewsTab().click()
    this.elements.reviewSection().should('be.visible')
  }

  verifyReviewsVisible() {
    this.elements.reviewItems().should('have.length.gt', 0)
  }

  verifyReviewRatings() {
    this.elements.reviewRatings().should('be.visible')
  }

  verifyReviewComments() {
    this.elements.reviewComments().should('be.visible')
  }

  verifyReviewDates() {
    this.elements.reviewDates().should('be.visible')
  }

  verifyReviewAuthors() {
    this.elements.reviewAuthors().should('be.visible')
  }

  // Scroll to related products section

  verifyRelatedProductsList() {
    this.elements.relatedProducts().should('have.length.gt', 0)
  }

  verifyRelatedproductPages() {
    this.elements.relatedProductNames().each(($name) => {
      expect($name).to.be.visible
      expect($name.text().trim()).to.not.be.empty
    })

    this.elements.relatedProductPrices().each(($price) => {
      expect($price).to.be.visible
      expect($price.text().trim()).to.match(/^\$\d+\.\d{2}$/)
    })

    this.elements.relatedProductImages().each(($img) => {
      expect($img).to.be.visible
      expect($img).to.have.attr('src').and.include('magento.softwaretestingboard.com')
      expect($img).to.have.attr('alt').and.not.be.empty
    })
  }

  verifyInStockStatus() {
    this.elements.productStockStatus()
      .should('be.visible')
      .and('contain', 'In stock');
    return this;
  }

  verifyOutOfStockStatus() {
    this.elements.productStockStatus()
      .should('be.visible')
      .and('contain', 'Out of stock');
    return this;
  }

  selectProductByName(productName) {
    cy.get('.product-item-link').contains(productName).click();
    return this;
  }
}

export { productDetails };