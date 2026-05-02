import { Page, Locator } from "@playwright/test";
 
export class StudyLeavePage {
  readonly page: Page;
  readonly myLeavesLink: Locator;
  readonly requestLeaveButton: Locator;
  readonly leaveTypeDropdown: Locator;
  readonly studyLeaveOption: Locator;
 
  constructor(page: Page) {
    this.page = page;
 
    this.myLeavesLink = page.locator('a').filter({ hasText: 'إجازاتي' });
    this.requestLeaveButton = page.locator('button').filter({ hasText: 'تقديم إجازة' });
    this.leaveTypeDropdown = page.getByRole('combobox', { name: 'حدد النوع' });
    this.studyLeaveOption = page.getByRole('option', { name: 'إجازة دراسية' });
  }
 
  async goToMyLeaves() {
    await this.myLeavesLink.click();
  }
 
  async clickRequestLeave() {
    await this.requestLeaveButton.click();
  }
 
  async openLeaveTypeDropdown() {
    await this.leaveTypeDropdown.click();
  }
 
  async selectStudyLeave() {
    await this.studyLeaveOption.click();
  }
 
 
  async selectDate(label: string) {
    await this.page.getByRole('button', { name: label }).click();
  }
 
 
  async isDateDisabled(label: string) {
    return await this.page.getByRole('button', { name: label }).isDisabled();
  }
 
 
  async trySelectDate(label: string) {
    await this.page.getByRole('button', { name: label }).click();
  }
}