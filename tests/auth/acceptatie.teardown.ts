import { test as teardown } from "@base";

teardown.use({ storageState: ".auth/jan.json" });

teardown("Uitloggen - Jan", async ({ homePage, landingPage }) => {
  console.log("Uitloggen als Jan op de acceptatieomgeving.");
  await landingPage.goto();
  await homePage.logOut();
});

teardown.use({ storageState: ".auth/piet.json" });
teardown("Uitloggen - Piet", async ({ homePage, landingPage }) => {
  console.log("Uitloggen als Piet op de acceptatieomgeving.");
  await landingPage.goto();
  await homePage.logOut();
});
