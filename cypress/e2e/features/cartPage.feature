Feature: Cart Page
    As a user
    I want to manage my shopping cart
    So that I can view, update, and checkout my selected products

    @CP_001
    Scenario: Header links are displayed correctly on the cart page
        Given I have added products to my cart
            | productName | size | color  | quantity |
            | Radiant Tee | M    | Orange | 3        |
        When I navigate to the cart page
        Then I should see the "Sign In" and "Create an Account" link in the header

    @CP_002
    Scenario: Should be redirected to the login page when user clicks Sign In link on the cart page
        Given I have added products to my cart
            | productName | size | color  | quantity |
            | Radiant Tee | M    | Orange | 3        |
        When I navigate to the cart page
        Then I click the "Sign In" link
        And I should be redirected to the login page

    @CP_003
    Scenario: Should be redirected to the create account when user clicks Create an Account link on the cart page
        Given I have added products to my cart
            | productName | size | color  | quantity |
            | Radiant Tee | M    | Orange | 3        |
        When I navigate to the cart page
        Then I click the "Create an Account" link
        And I should be redirected to the create account customer page

    @CP_004
    Scenario: The logo image is displayed correctly on the cart page
        Given I have added products to my cart
            | productName | size | color  | quantity |
            | Radiant Tee | M    | Orange | 3        |
        When I navigate to the cart page
        Then I should see the logo image displayed

    @CP_005
    Scenario: Navigate to cart page when cart is empty
        Given I am on any page of the Magento store
        When I click on the cart icon in the header
        Then I should be redirected to the cart page
        And The cart page URL should be correct
        And The cart page title should contain "Shopping Cart"

    @CP_006
    Scenario: Navigate to the shopping cart page after successfully adding a product to the cart
        Given I have added products to my cart
            | productName | size | color  | quantity |
            | Radiant Tee | M    | Orange | 3        |
        When I navigate to the cart page
        Then I should see a list of products in my cart
        And Each product should display its name, price, quantity, and total price
        And The cart should display the subtotal and total amount

    @CP_007
    Scenario: Add Multiple products to cart
        Given I have added these products to my cart
            | productName       | size | color  | quantity |
            | Radiant Tee       | M    | Orange | 3        |
            | Breathe-Easy Tank | M    | Purple | 3        |
        When I view my shopping cart
        Then I should see 2 distinct products in the cart
        And Subtotal equals the total price of the product list in the shopping cart

    @CP_008
    Scenario: Update increase quantity of products in cart
        Given I have "Radiant Tee" in my cart with quantity 1
        When I change the quantity to 3
        And I click button Update shopping cart
        Then I should see the quantity feild show "3"
        And The subtotal updates accordingly

    @CP_009
    Scenario: Update decrease quantity of products in cart
        Given I have "Radiant Tee" in my cart with quantity 3
        When I change the quantity to 1
        And I click button Update shopping cart
        Then The quantity field show "1"
        And The line subtotal equals "$22.00"

    @CP_010
    Scenario: Enter quantity minimum validation
        Given I have "Radiant Tee" in my cart with quantity 1
        When I change the quantity to 0
        And I click button Update shopping cart
        Then The quantity field should not be less than 1
        And The error message "Please enter a number greater than 0 in this field." should be displayed

    @CP_011
    Scenario: Product remove updates cart
        Given I have "Radiant Tee" in my cart
        When I click "Remove Item" for this product
        Then The product disappears from the cart
        And The Cart page return empty And show message "You have no items in your shopping cart"

    @CP_012
    Scenario: Apply discount coupon code
        Given I have products in my cart
            | productName       | color | quantity |
            | Radiant Tee       | Blue  | 2        |
            | Breathe-Easy Tank | White | 1        |
        When I apply a coupon code "20poff"
        Then A 20% discount should be applied
        And The cart should display the updated total with the discount applied

    @CP_013
    Scenario: Apply invalid coupon code
        Given I have products in my cart
            | productName       | color | quantity |
            | Breathe-Easy Tank | White | 1        |
        When I apply an invalid coupon code "INVALIDCODE"
        Then The error message "The coupon code \"INVALIDCODE\" is not valid." should be invalid coupon code
        And The cart total should remain unchanged

    @CP_014
    Scenario: Apply shipping fee
        Given I have products in my cart
            | productName       | color | quantity |
            | Radiant Tee       | Blue  | 2        |
            | Breathe-Easy Tank | White | 1        |
        When I apply a shipping fee of "$0.00"
        Then I should see the shipping cost and total before adding shipping cost in cart
        And The total amount should reflect the added shipping cost
