Feature: Bowling club platform login
As a registered user 
I want to log in to the bowling club platform
So that I can access bookings

    Scenario: Successful login with valid club member credentials
    Given the member is on the login page
    When the member submits their login details
    Then the member should see the bowls club page with a sign out button

    Scenario: Successful login with valid non-club member credentials
    Given the user is on the login page and is not an existing club member
    When the user submits their login details
    Then the user should see the platform dashboard page with a sign out button

    Scenario: Successful login with valid login details
    Given the user is on the login page
    When the user submits their email "<email>" and password "<password>"
    Then the user should be logged in and be on the page with the url "<expectedUrl>"

    Examples:
    | email | password | expectedUrl |
    | testingaccount@email.com | testing | /lakeview-bowls |
    | noclub@email.com | no | /dashboard |
    | admin@lakeview.club | club123 | /lakeview-bowls |
    | admin@wlbooking.com | admin123 | /dashboard |