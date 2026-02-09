import { LandingPage } from "@pages/LandingPage";
import { expect, test } from "@playwright/test";

let landingPage: LandingPage;

test("Base URL Test", async ({ page }) => {
  const landingPage = new LandingPage(page);
  await landingPage.goToBaseUrl();
});
