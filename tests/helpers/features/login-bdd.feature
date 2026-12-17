Feature: Bowling club platform login
As a registered user 
I want to log in to the bowling club platform
So that I can access bookings
    Scenario: Successful login with valid club member credentials
    Given the member is on the login page and is an existing club member
    When the member submits their login details
    Then the member should see the bowls club page with a sign out button
    
    Scenario: Successful login with valid non-club member credentials
    Given the user is on the login page and is not an existing club member
    When the user submits their login details
    Then the user should see the platform dashboard page with a sign out button

