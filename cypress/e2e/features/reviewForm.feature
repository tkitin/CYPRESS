Feature: To check infomation when user sumbmit an review form

    @RF_001
  Scenario: To check infomation when user sumbmit a review form without logging in
    Given I visit the home page
    #When I hover over the "Women" tab
    #And I hover over the "Tops" tab
    #And I click the "Tops" tab
    When I hover the Women and I click the top tab
    And I click on a product item
    And I click the "Reviews" popup
    And I try to submit a review without logging in
    And I click the Submit Reviews button
    Then I should see an error message "You must be logged in"


  @RF_002
  Scenario: To check infomation when user logged in and sumbmit an review form without purchasing the product
    Given I visit the home page
    When I click the "Sign In" link
    And I input correct email and password
    And I click the "Sign In" button
    And I hover over the "Gear" tab
    And I hover over the "Bags" tab
    And I click the "Bags" tab
    And I click on a product item
    And I click the "Reviews" popup
    And I try to submit a review without purchasing the product
    And I click the Submit Reviews button
    Then I should see an error message "You have to buy this product before submitting a review."