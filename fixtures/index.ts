import { test as base, expect } from '@playwright/test';
import { AccountPage } from '../pages/AccountPage';
import { LoginPage } from '../pages/LoginPage';
import { RegistrationPage } from '../pages/RegistrationPage';

type PageFixtures = {
  accountPage: AccountPage;
  finalScreenshot: void;
  loginPage: LoginPage;
  registrationPage: RegistrationPage;
};

export const test = base.extend<PageFixtures>({
  finalScreenshot: [
    async ({ page }, use, testInfo) => {
      await use();
      await testInfo.attach('Final screenshot', {
        body: await page.screenshot({ fullPage: true }),
        contentType: 'image/png',
      });
    },
    { auto: true },
  ],
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  registrationPage: async ({ page }, use) => {
    await use(new RegistrationPage(page));
  },
});

export { expect };
