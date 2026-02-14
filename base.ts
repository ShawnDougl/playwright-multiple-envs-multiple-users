import { test as base } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { LandingPage } from "./pages/LandingPage";
import { PageInstanceCreator } from "./helper/pageInstanceCreator";

type MyFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  landingPage: LandingPage;
  pageInsCreate: PageInstanceCreator;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },
  landingPage: async ({ page }, use) => {
    const landingPage = new LandingPage(page);
    await use(landingPage);
  },
  pageInsCreate: async ({ page, browser }, use) => {
    const pageInsCreate = new PageInstanceCreator(page, browser);
    await use(pageInsCreate);
  },
});

export { expect, Locator, Page, request } from "@playwright/test";
