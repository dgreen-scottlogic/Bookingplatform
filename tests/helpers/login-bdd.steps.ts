import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
const { Given, When, Then } = createBdd();
import { expect } from '../helpers/test';
const userEmail = process.env.USER_EMAIL!
const userPassword = process.env.USER_PASSWORD!
const clubSlug = process.env.CLUB_SLUG!
Given("the user is on the login page and is an existing club member", async({ page }) => {
    const homePage = new HomePage(page);
    await homePage.goToLogIn();
    // await page.waitForLoadState('networkidle');
});
When("the user submits their login details", async({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(userEmail, userPassword, clubSlug);
});
Then("the user should see the bowls club page with a sign out button", async({ page }) => {
    await expect(page.getByRole('button', {name: 'Sign Out'})).toBeVisible();
});
