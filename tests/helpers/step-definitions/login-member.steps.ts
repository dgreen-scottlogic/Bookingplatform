import { createBdd } from "playwright-bdd";
import { expect, test } from "../test";

const { Given, When, Then } = createBdd(test);

const userEmail = process.env.USER_EMAIL!
const userPassword = process.env.USER_PASSWORD!
const clubSlug = process.env.CLUB_SLUG!


Given("the member is on the login page and is an existing club member", async({ homePage }) => {
    await homePage.goToLogIn();
});

When("the member submits their login details", async({ loginPage }) => {
    await loginPage.login(userEmail, userPassword, clubSlug);
});

Then("the member should see the bowls club page with a sign out button", async({ page }) => {
    await expect(page).toHaveURL('/lakeview-bowls');
    await expect(page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
