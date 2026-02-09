import { LandingPage } from "@pages/LandingPage";
import { LoginPage } from "@pages/LoginPage";
import { test as base } from "@playwright/test";

type CustomFixtures = {
  loginPage: LoginPage;
  landingPage: LandingPage;
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },
});

export { expect } from "@playwright/test";
