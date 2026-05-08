import {test} from "@playwright/test";
import LoginPage from "../pages/LoginPage";



test("test", async ({page}) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("s.badrinath.it_k6ycvkmjpoo7jy@gmail.com");
    await loginPage.fillPassword("Manju@012");

    const homePage = await loginPage.clickLoginButton();
    //await homePage.expectServiceTitleToBeVisible();
})