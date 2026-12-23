Feature: Login

  Scenario: A standard user reaches the product list
    Given I am on the login page
    When I log in as "standard_user"
    Then I should see the product list

  Scenario: A locked out user is told why
    Given I am on the login page
    When I log in as "locked_out_user"
    Then I should see the error "Sorry, this user has been locked out."
