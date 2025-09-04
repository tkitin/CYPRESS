Feature: Tab panel

  @TP_001
  Scenario: Verify the navigation of What's New tab on tab panel
   Given I visit the home page
   When I click the "What's New" tab
   Then I should be navigated to the "what-is-new" page 

  @TP_002
  Scenario: Verify the navigation of Women tab on tab panel
   Given I visit the home page
   When I click the "Women" tab
   Then I should be navigated to the "women" page 

  @TP_003
  Scenario: Verify the navigation of Men tab on tab panel
   Given I visit the home page
   When I click the "Men" tab
   Then I should be navigated to the "men" page 

  @TP_004
  Scenario: Verify the navigation of Gear tab on tab panel
   Given I visit the home page
   When I click the "Gear" tab
   Then I should be navigated to the "gear" page 

  @TP_005
  Scenario: Verify the navigation of Training tab on tab panel
   Given I visit the home page
   When I click the "Training" tab
   Then I should be navigated to the "training" page 

  @TP_006
  Scenario: Verify the navigation of Sale tab on tab panel
   Given I visit the home page
   When I click the "Sale" tab
   Then I should be navigated to the "sale" page 

  @TP_007
  Scenario: Verify the Women menu
   Given I visit the home page
   When I hover over the "Women" tab
   Then I should see the "Tops" and "Bottoms" categories

  @TP_009
  Scenario: Verify the Gear menu
   Given I visit the home page
   When I hover over the "Gear" tab
   Then I should see the "Bags","Fitness Equipment" and "Watches" categories

  @TP_010
  Scenario: Verify the Training menu
   Given I visit the home page
   When I hover over the "Training" tab
   Then I should see the "Video Download" category

  @TP_011
  Scenario: Verify the navigation of Bags from Gear menu
   Given I visit the home page
   When I hover over the "Gear" tab
   And I hover over the "Bags" tab
   And I click the "Bags" tab
   Then I should be navigated to the "gear/bags" page 

  @TP_012
  Scenario: Verify the navigation of Fitness Equipment from Gear menu
   Given I visit the home page
   When I hover over the "Gear" tab
   And I hover over the "Fitness Equipment" tab
   And I click the "Fitness Equipment" tab
   Then I should be navigated to the "gear/fitness-equipment" page 

  @TP_013
  Scenario: Verify the navigation of Watches from Gear menu
   Given I visit the home page
   When I hover over the "Gear" tab
   And I hover over the "Watches" tab
   And I click the "Watches" tab
   Then I should be navigated to the "gear/watches" page 

  @TP_014
  Scenario: Verify the navigation of Video Download from Training menu
   Given I visit the home page
   When I hover over the "Training" tab
   And I hover over the "Video Download" tab
   Then I click the "Video Download" tab
   Then I should be navigated to the "training/training-video" page 

  @TP_015
  Scenario: Verify the navigation of Tops from Women menu
   Given I visit the home page
   When I hover over the "Women" tab
   And I hover over the "Tops" tab
   Then I click the "Tops" tab
   Then I should be navigated to the "women/tops-women" page 

  @TP_016
  Scenario: Verify the navigation of Bottoms from Women menu
   Given I visit the home page
   When I hover over the "Women" tab
   And I hover over the "Bottoms" tab
   Then I click the "Bottoms" tab
   Then I should be navigated to the "women/bottoms-women" page

  @TP_017
  Scenario: Verify 14 items of "Bags" from Gear tab
    Given I visit the home page
    When I hover over the "Gear" tab
    And I hover over the "Bags" tab
    And I click the "Bags" tab
    Then I should see 14 total items from all pages

  @TP_018
  Scenario: Verify 11 items of "Fitness Equipment" from Gear tab
    Given I visit the home page
    When I hover over the "Gear" tab
    And I hover over the "Fitness Equipment" tab
    And I click the "Fitness Equipment" tab
    Then I should see 11 total items from all pages


  @TP_019
  Scenario: Verify 9 items of "Watches" from Gear tab
    Given I visit the home page
    When I hover over the "Gear" tab
    And I hover over the "Watches" tab
    And I click the "Watches" tab
    Then I should see 9 total items from all pages


  @TP_020
  Scenario: Verify 50 items of "Tops" from Women tab
    Given I visit the home page
    When I hover over the "Women" tab
    And I hover over the "Tops" tab
    And I click the "Tops" tab
    Then I should see 50 total items from all pages

  @TP_021
  Scenario: Verify 25 items of "Bottoms" from Women tab
    Given I visit the home page
    When I hover over the "Women" tab
    And I hover over the "Bottoms" tab
    And I click the "Bottoms" tab
    Then I should see 25 total items from all pages

  @TP_022
  Scenario: Verify 12 items of "Jackets" from "Tops" Women tab
    Given I visit the home page
    When I hover over the "Women" tab
    And I hover over the "Tops" tab
    And I hover over the "Jackets" tab
    And I click the "Jackets" tab
    Then I should see 12 total items from all pages

  @TP_023
  Scenario: Verify 12 items of "Tees" from "Tops" Women tab
    Given I visit the home page
    When I hover over the "Women" tab
    And I hover over the "Tops" tab
    And I hover over the "Jackets" tab
    And I hover over the "Tees" tab
    And I click the "Tees" tab
    Then I should see 12 total items from all pages

  @TP_024
  Scenario: Verify 12 items of "Hoodies & Sweatshirts" from "Tops" Women tab
  Given I visit the home page
  When I hover over the "Women" tab
  And I hover over the "Tops" tab
  And I hover over the "Jackets" tab
  And I hover over the "Hoodies & Sweatshirts" tab
  And I click the "Hoodies & Sweatshirts" tab
  Then I should see 12 total items from all pages

  @TP_025
  Scenario: Verify 14 items of "Bras & Tanks" from "Tops" Women tab
  Given I visit the home page
  When I hover over the "Women" tab
  And I hover over the "Tops" tab
  And I hover over the "Jackets" tab
  And I hover over the "Bras & Tanks" tab
  And I click the "Bras & Tanks" tab
  Then I should see 14 total items from all pages

  @TP_026
  Scenario: Verify 13 items of "Pants" from "Bottoms" Women tab
  Given I visit the home page
  When I hover over the "Women" tab
  And I hover over the "Bottoms" tab
  And I hover over the "Bottoms" tab
  And I click the "Pants" tab
  Then I should see 13 total items from all pages

  @TP_027
  Scenario: Verify 12 items of "Shorts" from "Bottoms" Women tab
  Given I visit the home page
  When I hover over the "Women" tab
  And I hover over the "Bottoms" tab
  And I hover over the "Pants" tab
  And I hover over the "Shorts" tab
  And I click the "Shorts" tab
  Then I should see 12 total items from all pages