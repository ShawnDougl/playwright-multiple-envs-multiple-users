import { LandingPage } from "@pages/LandingPage";
import { LoginPage } from "@pages/LoginPage";
import { ElectronicsPage } from "@pages/ElectronicsPage";
import { test as base } from "@playwright/test";

type CustomFixtures = {
  loginPage: LoginPage;
  landingPage: LandingPage;
  electronicsPage: ElectronicsPage;
};

export const test = base.extend<CustomFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  landingPage: async ({ page }, use) => {
    await use(new LandingPage(page));
  },

  electronicsPage: async ({ page }, use) => {
    await use(new ElectronicsPage(page));
  },
});

export { expect } from "@playwright/test";
