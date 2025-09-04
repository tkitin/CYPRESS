Feature: Login Feature
    As a user
    I want to be able to log in
    So that I can access my account

    @LOGIN_001
    Scenario: Login Sucessfull
        Given User opens the login page
        When User enter the username "QTest1@gmail.com"
        And User enter the password "QTest1123"
        And User click on the signin button
        Then User will be loggin successful

    @LOGIN_002
    Scenario: Failed login due to incorrect username or password
        Given User opens the login page
        When User enter the username "quaa@gmail.com"
        And User enter the password "QTest1123"
        And User click on the signin button
        Then User will be see a failed message

    @LOGIN_003
    Scenario: Empty login
        Given User opens the login page
        And User click on the signin button
        Then User will be see a message required username and password

    @LOGIN_004
    Scenario: Password is empty
        Given User opens the login page
        When User enter the username "QTest1@gmail.com"
        And User enter the password ""
        And User click on the signin button
        Then User will be see a message required field

    @LOGIN_005
    Scenario: Username is empty
        Given User opens the login page
        When User enter the username ""
        And User enter the password "QTest1123"
        And User click on the signin button
        Then User will be see a message required field
        
    @LOGIN_006
    Scenario: Invalid email format
        Given User opens the login page
        When User enter the username "QTest1@gmail"
        And User enter the password "QTest1123"
        And User click on the signin button
        Then User will be see a message invalid email format
