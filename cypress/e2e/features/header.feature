Feature: Header
  
  @HP_001
  Scenario: Header links are displayed correctly
    Given I visit the home page
    Then I should see the "Sign In" and "Create an Account" link in the header
    #And I should see the "Create an Account" link in the header
  
  @HP_002
  Scenario: Should be redirected to the login page when user clicks Sign In link
    Given I visit the home page
    When I click the "Sign In" link
    Then I should be redirected to the login page
  
  @HP_003
  Scenario: Should be redirected to the create account when user clicks Create an Account link 
    Given I visit the home page
    When I click the "Create an Account" link
    Then I should be redirected to the create account customer page
  
  @HP_004
  Scenario: The logo image is displayed correctly
    Given I visit the home page
    Then I should see the logo image displayed 