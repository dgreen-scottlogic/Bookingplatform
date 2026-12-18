import { ClubUserBookingPage } from "../../pages/ClubUserBookingPage";
import { HomePage } from "../../pages/HomePage";
import { LoginPage } from "../../pages/LoginPage";
import { expect } from '../test';

import { Given, When, Then } from "@cucumber/cucumber";
import { bookingConfMsg } from "../ConfirmationMessages";

Given("the user is logged in as {string} with password {string}", async function(email: string, password: string) {
    const homePage = new HomePage(this.page);
    const loginPage = new LoginPage(this.page);
    await homePage.goToLogIn();
    await loginPage.login(email, password);
    await this.page.waitForURL((url: URL) => !url.pathname.startsWith('/auth/login'));
});

When("the user navigates to the bookings page and submits a booking request on {string}", async function(date: string) {
    const clubUserBookingPage = new ClubUserBookingPage(this.page);
    await clubUserBookingPage.goto();
    await clubUserBookingPage.chooseBookingDate(date);
    await clubUserBookingPage.pickFirstAvailableSlot();
});

Then("a booking confirmation message is visible on the bookings page", async function() {
    await this.page.waitForLoadState('networkidle');
    await expect(this.page.getByText(bookingConfMsg)).toBeVisible();
});
