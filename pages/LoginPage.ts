import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  protected readonly path = '/auth/login';

  readonly email = this.page.getByPlaceholder('Your email');
  readonly password = this.page.getByPlaceholder('Your password');
  readonly submitButton = this.page.getByRole('button', { name: 'Login', exact: true });

  constructor(page: Page) {
    super(page);
  }

  async login(email: string, password: string): Promise<void> {
    await this.email.fill(email);
    await this.password.fill(password);
    await this.submitButton.click();
  }
}
