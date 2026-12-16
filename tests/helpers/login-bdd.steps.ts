// import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { expect } from '../helpers/test';


import { Given, When, Then } from "@cucumber/cucumber";

const userEmail = process.env.USER_EMAIL!
const userPassword = process.env.USER_PASSWORD!
const clubSlug = process.env.CLUB_SLUG!


Given("the user is on the login page and is an existing club member", async function() {
    const homePage = new HomePage(this.page);
    await homePage.goToLogIn();
});

When("the user submits their login details", async function() {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(userEmail, userPassword, clubSlug);
});

Then("the user should see the bowls club page with a sign out button", async function() {
    await expect(this.page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
