import { expect, test } from "@base";

test.describe("Login test - melder", () => {
  test.use({ storageState: ".auth/melder.json" });
  test("Check 'Ingelogd als ...' voor melder", async ({ homePage, page }) => {
    await homePage.goto();
    await expect(page.getByRole("link", { name: /Ingelogd als/ })).toHaveText(
      "Ingelogd als melder@mail.nl"
    );
    await expect(
      page.getByRole("img", { name: "Onderzoeksmeldingen Afbeelding" })
    ).toBeVisible();
  });
});
test.describe("Login test - beheerder", () => {
  test.use({ storageState: ".auth/beheerder.json" });
  test("Check 'Ingelogd als ...' voor beheerder", async ({
    homePage,
    page,
  }) => {
    await homePage.goto();
    await expect(page.getByRole("link", { name: /Ingelogd als/ })).toHaveText(
      "Ingelogd als beheerder@mail.nl"
    );
    await expect(
      page.getByRole("img", { name: "Onderzoeksmeldingen Afbeelding" })
    ).toBeVisible();
  });
});

test("Interactie met beheerder en melder", async ({ browser }) => {
  const beheerderContext = await browser.newContext({
    storageState: ".auth/beheerder.json",
  });
  const beheerderPage = await beheerderContext.newPage();
  await beheerderPage.goto("/");
  await expect(
    beheerderPage.getByRole("link", { name: /Ingelogd als/ })
  ).toHaveText("Ingelogd als beheerder@mail.nl");

  const melderContext = await browser.newContext({
    storageState: ".auth/melder.json",
  });
  const melderPage = await melderContext.newPage();
  await melderPage.goto("/");
  await expect(
    melderPage.getByRole("link", { name: /Ingelogd als/ })
  ).toHaveText("Ingelogd als melder@mail.nl");
});
