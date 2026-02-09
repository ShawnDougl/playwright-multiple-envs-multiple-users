import * as context from "@helpers/context";
import { test } from "../helpers/base";
import { LoginPage } from "../pages/LoginPage";

test("Login as both users and verify that they are logged in correctly", async ({
  browser,
}) => {
  await Promise.all([
    test.step("Jan Doe session", async () => {
      const JanDoe = {
        email: "jandoe@test.dev",
        password: "Welkom01",
      };

      const { context: janDoeContext, page: janDoePage } =
        await context.loginAsUser(browser, JanDoe.email, JanDoe.password);

      const janDoeLoginPage = new LoginPage(janDoePage);
      await janDoeLoginPage.verifyLoginSuccess(JanDoe.email);
      await janDoeContext.close(); // 🧼 Clean up after Jan Doe
    }),

    test.step("Piet Doe session", async () => {
      const PietDoe = {
        email: "pietdoe@test.dev",
        password: "Welkom02",
      };
      const { context: pietDoeContext, page: pietDoePage } =
        await context.loginAsUser(browser, PietDoe.email, PietDoe.password);

      const pietDoeLoginPage = new LoginPage(pietDoePage);
      await pietDoeLoginPage.verifyLoginSuccess(PietDoe.email);
      await pietDoeContext.close(); // 🧼 Clean up after Piet Doe
    }),
  ]);
});
