Feature: Product Detail Page
  As a user
  I want to view product details
  So that I can make informed purchase decisions
  Background:
    Given At Home Page User select product "Radiant Tee"

  @PD_001
  Scenario: Header links are displayed correctly on the product detail page
    Then I should see the "Sign In" and "Create an Account" link in the header

  @PD_002
  Scenario: Should be redirected to the login page when user clicks Sign In link on the product detail page
    Then I click the "Sign In" link
    And I should be redirected to the login page

  @PD_003
  Scenario: Should be redirected to the create account when user clicks Create an Account link on the product detail page
    Then I click the "Create an Account" link
    And I should be redirected to the create account customer page

  @PD_004
  Scenario: The logo image is displayed correctly on the product detail page
    Then I should see the logo image displayed

  @PD_005
  Scenario: View product details
    When I view the product details
    Then I should see the product name "Radiant Tee"
    And I should see the product price "$22.00"
    And I should see the product description "So light and comfy, you'll love the Radiant Tee's organic fabric, feel, performance and style. You may never want to stop moving in this shirt."
    And I should see the product image
    And I should see the product reviews
    And I should see the product rating
    And I should see the product availability
    And I should see the product size options
    And I should see the product color options
    And I should see the product quantity selector
    And I should see the add to cart button
    And I should see the add to wishlist button
    And I should see the add to compare button

  @PD_006
  Scenario: Add product to cart
    When I select a size "M"
    Then I select color "Orange"
    And I enter a quantity of "3"
    And I click the add to cart button
    Then I should see a success message "You added Radiant Tee to your shopping cart."
    And I should see the product in the cart with correct details

  @PD_007
  Scenario: Add to wishlist when not logged in
    Given User click the add to wishlist button
    When I not logged in
    Then I should see a login prompt "You must login or register to add items to your wishlist."

  @PD_008
  Scenario: Add product to wishlist
    Given I has logged in successfully
    When I click the add to wishlist button
    Then I should see a success message "Radiant Tee has been added to your Wish List. Click here to continue shopping."
    And I should see the product in the wishlist with correct details

  @PD_009
  Scenario: Add product to compare
    When I click the add to compare button
    Then I should see a success message "You added product Radiant Tee to the comparison list."

  @PD_010
  Scenario: View product reviews
    When I click on the reviews tab
    #Then I should see the product reviews
    And I should see the review rating
    And I should see the review comments
    And I should see the review date
    And I should see the review author

  @PD_011
  Scenario: User see other products you might like
    When I scroll down to the You might also like section
    Then I should see a list of similar products
    And I should see the product name, price, and image for each similar product

  @PD_012
  Scenario: Add a in stock product in product cart
    Given I is select product "Push It Messenger Bag" on gear page
    When I enter a quantity of "1"
    And I click the add to cart button
    Then I should see a success message "You added Push It Messenger Bag to your shopping cart."
    And I should see the product in the cart with correct details