import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  protected readonly path = '/account';

  readonly heading = this.page.getByRole('heading', { name: 'My account', exact: true });

  constructor(page: Page) {
    super(page);
  }
}
