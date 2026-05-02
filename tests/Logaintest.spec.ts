import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LogainPage";
 
test("Valid login with National ID", async ({ page }) => {
  const loginPage = new LoginPage(page);
 
  await loginPage.goto();
  await page.waitForTimeout(2000);
  await loginPage.login("1007402561");
  await loginPage.waitForDashboard();
 
  await expect(page).toHaveURL(/dashboard/);
});