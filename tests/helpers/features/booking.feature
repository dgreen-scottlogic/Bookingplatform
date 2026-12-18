Feature: Book a bowling rink
As a bowls player
I want to book a bowling rink slot at a club on the booking platform
So that the club owner can confirm that I can play during the booked slot at that bowling club

    Scenario Outline: Book slot on "<date>" as a club member

    Given the user is logged in as "<email>" with password "<password>"
    When the user navigates to the bookings page and submits a booking request on "<date>"
    Then a booking confirmation message is visible on the bookings page

    Examples:
    | email | password | date |
    | testingaccount@email.com | testing | 2026-12-17 |
    | testinggaccount@email.com | testingg | 2026-12-18 |