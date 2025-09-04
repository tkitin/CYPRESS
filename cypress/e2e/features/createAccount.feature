Feature: Create Account
  As a user
  I want to create an account
  So that I can access the application

  @CA_001
  Scenario: Create new account succesfully
    Given User opens the create account page
    When User fill in the form with valid details:
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnJoeCAT@gmail.com | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should be redirected to the account page Then User should see a success message: "Thank you for registering with Main Website Store."
  
  @CA_002
  Scenario: Create an account with empty fields
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email | password | confirmPassword |
      |           |          |       |          |                 |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_003
  Scenario: Create an account with empty firtname
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email               | password |confirmPassword |
      |           | Doe      | JohnTToe1@gmail.com | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_004
  Scenario: Create an account with empty lastname
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email               | password |confirmPassword |
      | Doe         |       | JohnTToe1@gmail.com | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_005
  Scenario: Create an account with empty email
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email               | password |confirmPassword |
      | Doe       | Doe      |  | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_006
  Scenario: Create an account with empty password
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com |  |      |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_007
  Scenario: Create an account with empty confirm password
    Given User opens the create account page
    When User fill in the form with empty fields
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com | 1234@Doe |      |
    Then User submit the form
    And User should see a required field message: "This is a required field."
  
  @CA_008
Scenario: Create an account with invalid email
    Given User opens the create account page
    When User fill in the form with invalid email
      | firstName | lastName | email     | password |confirmPassword |
      | John      | Doe      | JohnTToe1 | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should see an invalid email message: "Please enter a valid email address (Ex: johndoe@domain.com)."
  
  @CA_009
  Scenario: Create an account with confirmpassword mismatch
    Given User opens the create account page
    When User fill in the form with confirmpassword mismatch
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com | 1234@Doe |1234@Do        |
    Then User submit the form
    And User should see a confirm password mismatch message "Please enter the same value again."
  
  @CA_010
  Scenario: Create an account with password less than 8 characters
    Given User opens the create account page
    When User fill in the form with password less than 8 characters
      | firstName | lastName | email              | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com | 1234 |1234@Do        |
    Then User submit the form
    And User should see a password length message: "Minimum length of this field must be equal or greater than 8 symbols. Leading and trailing spaces will be ignored."
  
  @CA_011
  Scenario: Create an account with password correct length but wrong format
    Given User opens the create account page
    When User fill in the form with password correct length but wrong format
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com | 12345678 |1234@Do        |
    Then User submit the form
    And User should see a password format message: "Minimum of different classes of characters in password is 3. Classes of characters: Lower Case, Upper Case, Digits, Special Characters."
  
  @CA_012
  Scenario: Create an account are already have and account with the same email
    Given User opens the create account page
    When User fill in the form with already registered email
      | firstName | lastName | email               | password |confirmPassword |
      | John      | Doe      | JohnTToe1@gmail.com | 1234@Doe |1234@Doe        |
    Then User submit the form
    And User should see an already registered email message: "There is already an account with this email address."