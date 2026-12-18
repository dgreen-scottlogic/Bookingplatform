import { LoginPage } from "../../pages/LoginPage";
import { HomePage } from "../../pages/HomePage";
import { expect } from '../test';


import { Given, When, Then } from "@cucumber/cucumber";

const userEmail = process.env.USER_EMAIL!
const userPassword = process.env.USER_PASSWORD!


Given("the user is on the login page", async function() {
    const homePage = new HomePage(this.page);
    await homePage.goToLogIn();
});

When("the user submits their email {string} and password {string}", async function(email: string, password: string) {
    const loginPage = new LoginPage(this.page);
    await loginPage.login(email, password);
});

Then("the user should be logged in and be on the page with the url {string}", async function(expectedUrl: string) {
    await expect(this.page).toHaveURL(expectedUrl);
    // await expect(this.page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
