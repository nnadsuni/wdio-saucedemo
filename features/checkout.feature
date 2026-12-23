Feature: Checkout

  Background:
    Given I am on the login page
    And I log in as "standard_user"

  Scenario: The item total matches what is in the cart
    When I add these products to the cart:
      | name                  |
      | Sauce Labs Backpack   |
      | Sauce Labs Bike Light |
    And I check out as "Test" "Buyer" with postal code "12345"
    Then the item total should equal the sum of the listed prices
    When I finish the order
    Then I should see the confirmation "Thank you for your order!"

  Scenario: Sorting by price puts the cheapest first
    When I sort the products by "Price (low to high)"
    Then the prices should be in ascending order
