import { test, expect } from "@playwright/test";
import { LoginPage } from "../Pages/LogainPage";
import { StudyLeavePage } from "../Pages/PageVacation";
 
test.describe("Study Leave Tests", () => {
 
 
  test("Verify Study Leave option in dropdown", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const pageVacation = new StudyLeavePage(page);
 
    await loginPage.goto();
    await loginPage.login("1007402561");
    await loginPage.waitForDashboard();
 
    await pageVacation.goToMyLeaves();
    await pageVacation.clickRequestLeave();
    await pageVacation.openLeaveTypeDropdown();
 
    await expect(pageVacation.studyLeaveOption).toBeVisible();
  });
 
 
  test("End date cannot be earlier than start date", async ({ page }) => {
    const loginPage = new LoginPage(page);
    const studyLeavePage = new StudyLeavePage(page);
 
    await loginPage.goto();
    await loginPage.login("1007402561");
    await loginPage.waitForDashboard();
 
    await studyLeavePage.goToMyLeaves();
    await studyLeavePage.clickRequestLeave();
 
    await studyLeavePage.openLeaveTypeDropdown();
    await studyLeavePage.selectStudyLeave();
 
 
    const startDate = "الأربعاء، 22 أبريل";
    await studyLeavePage.selectDate(startDate);
 
 
    const invalidEndDate = "الاثنين، 20 أبريل";
 
    const isDisabled = await studyLeavePage.isDateDisabled(invalidEndDate);
    expect(isDisabled).toBeTruthy();
 
    await studyLeavePage.trySelectDate(invalidEndDate);
 
    const selectedState = await page
      .getByRole('button', { name: invalidEndDate })
      .getAttribute("aria-selected");
 
    expect(selectedState).not.toBe("true");
  });
 
});