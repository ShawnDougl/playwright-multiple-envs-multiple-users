import { test as setup } from "../../base";

setup("Login als Jan", async ({ loginPage, page }, use) => {
  console.log("Login als Jan op de onwikkelomgeving.");
  await loginPage.goto();
  await loginPage.login("jandoe@test.dev", "Welkom01");
  const janFile = ".auth/jan.json";
  await page.context().storageState({ path: janFile });
});

setup("Login als Piet", async ({ loginPage, page }, use) => {
  console.log("Login als Piet op de onwikkelomgeving.");
  await loginPage.goto();
  await loginPage.login("pietdoe@test.dev", "Welkom02");
  const pietFile = ".auth/piet.json";
  await page.context().storageState({ path: pietFile });
});
