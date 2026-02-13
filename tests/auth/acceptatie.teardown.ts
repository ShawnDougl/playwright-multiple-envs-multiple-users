import { test as teardown } from "@base";

teardown.use({ storageState: ".auth/melder.json" });

teardown(
  "Teardown - Verwijder opgeslagen authenticatiebestanden - melder",
  async ({ homePage }) => {
    await homePage.goto();
    await homePage.logOut();
  }
);

teardown.use({ storageState: ".auth/beheerder.json" });
teardown(
  "Teardown - Verwijder opgeslagen authenticatiebestanden - beheerder",
  async ({ homePage }) => {
    await homePage.goto();
    await homePage.logOut();
  }
);
