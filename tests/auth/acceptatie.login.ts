import { test as setup } from "../../base";

setup("Login als beheerder", async ({ loginPage, page }, use) => {
  await loginPage.goto();
  await loginPage.login("beheerder", "ins password");
  const adminFile = ".auth/beheerder.json";
  await page.context().storageState({ path: adminFile });
});

setup("Login als melder", async ({ loginPage, page }, use) => {
  await loginPage.goto();
  await loginPage.login("melder", "ins password");
  const melderFile = ".auth/melder.json";
  await page.context().storageState({ path: melderFile });
});
