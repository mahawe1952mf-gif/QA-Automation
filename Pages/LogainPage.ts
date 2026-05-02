import { Page, Locator } from "@playwright/test";
 
export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly testModeCard: Locator;
  readonly nationalIdInput: Locator;
  readonly submitButton: Locator;
 
  constructor(page: Page) {
    this.page = page;
 
    this.loginLink = page.getByRole('link', { name: 'تسجيل الدخول' });
    this.testModeCard = page.getByTestId('test-mode-login-card');
    this.nationalIdInput = page.getByRole('textbox', { name: 'رقم الهوية *' });
    this.submitButton = page.getByText('تسجيل الدخول (Test)');
  }
 
  async goto() {
    await this.page.goto("https://edugate-test.moe.gov.sa");
  }
 
  async clickLogin() {
    await this.loginLink.click();
  }
 
  async selectTestMode() {
    await this.testModeCard.click();
  }
 
  async fillNationalId(id: string) {
    await this.nationalIdInput.fill(id);
  }
 
  async submit() {
    await this.submitButton.click();
  }
 
  async login(id: string) {
    await this.clickLogin();
    await this.selectTestMode();
    await this.fillNationalId(id);
    await this.submit();
  }
 
  async waitForDashboard() {
    await this.page.waitForURL("**/dashboard", { timeout: 20000 });
  }
}