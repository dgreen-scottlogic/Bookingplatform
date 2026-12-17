import { LoginPage } from "../../pages/LoginPage";
import { HomePage } from "../../pages/HomePage";
import { expect } from '../test';


import { Given, When, Then } from "@cucumber/cucumber";

Given("the user is on the login page and is not an existing club member", async function() {
    const homePage = new HomePage(this.page);
    await homePage.goToLogIn();
});

When("the user submits their login details", async function() {
    const loginPage = new LoginPage(this.page);
    await loginPage.login('nonmember@email.com', 'nonmember', '/dashboard');
});

Then("the user should see the platform dashboard page with a sign out button", async function() {
    await expect(this.page).toHaveURL('/dashboard');
    await expect(this.page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
