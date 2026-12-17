Feature: Login on bowls application

    Scenario: Login as bowls club member
    Given the user is on the login page and is an existing club member
    When the user submits their login details
    Then the user should see the bowls club page with a sign out button