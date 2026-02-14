import { test as setup } from "../../base";

setup("Login als Jan", async ({ loginPage, page }, use) => {
  console.log("Inloggen als Jan op de acceptatieomgeving.");
  await loginPage.goto();
  await loginPage.login("jandoe@test.dev", "Welkom01");
  await setup.step("Sla inlog staat voor Jan op", async () => {
    const janFile = ".auth/jan.json";
    await page.context().storageState({ path: janFile });
  });
});

setup("Login als Piet", async ({ loginPage, page }, use) => {
  console.log("Inloggen als Piet op de acceptatieomgeving.");
  await loginPage.goto();
  await loginPage.login("pietdoe@test.dev", "Welkom02");
  await setup.step("Sla inlog staat voor Piet op", async () => {
    const pietFile = ".auth/piet.json";
    await page.context().storageState({ path: pietFile });
  });
});
