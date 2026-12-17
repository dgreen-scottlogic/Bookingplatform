import { createBdd } from "playwright-bdd";
import { expect, test } from "../test";

const { Given, When, Then } = createBdd(test);

Given("the user is on the login page and is not an existing club member", async({ homePage }) => {
    await homePage.goToLogIn();
});
When("the user submits their login details", async({ loginPage }) => {
    await loginPage.login('nonmember@email.com', 'nonmember', '/dashboard');
});
Then("the user should see the platform dashboard page with a sign out button", async({ page }) => {
    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
