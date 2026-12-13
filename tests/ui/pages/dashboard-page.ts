import { type Page, type Locator , expect } from '@playwright/test';
import messages from '../../utils/messages';

class DashboardPage {
  readonly page: Page;
  readonly DashboardButton: Locator;
  readonly messagePanel: Locator;
  readonly password: Locator;
  readonly userName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.DashboardButton = page.getByRole('button', { name: 'Sign In' });
    this.messagePanel = page.getByTestId('sign-in-error');
    this.password = page.getByTestId('password-input');
    this.userName = page.getByTestId('username-input');
  }

  async fillEmail(email: string) {
    await this.userName.fill(email);
  }

  async fillPassword(password: string) {
    await this.password.fill(password);
  }

  async doDashboard(email: string, password: string) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.DashboardButton.click();
  }

  async checkLoggedIn() {
    await expect(this.page).toHaveURL(/.*dashboard/);
    await expect(this.page).toHaveTitle(/Dashboard | QA Playground | QA Playground/);
  }

  async checkInvalidCredentials() {
    await expect(this.messagePanel).toHaveText(messages.Dashboard.invalid);
  }
}

export default DashboardPage;
