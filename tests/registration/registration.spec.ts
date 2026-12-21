import { expect, test } from '../../fixtures';
import {
  buildRegistrationUser,
  toRegistrationApiPayload,
} from '../../test-data/registration';

const registerApiUrl = 'https://api.practicesoftwaretesting.com/users/register';
const leakedPassword = 'Password123!';

test.describe('Registration @regression', () => {
  /* test(
    'REG-01 registers with valid details and signs in @smoke',
    { annotation: { type: 'story', description: 'US-101' } },
    async ({ accountPage, loginPage, page, registrationPage }) => {
      const user = buildRegistrationUser();

      await test.step('Register a new customer', async () => {
        await registrationPage.open();
        const postcodeResponse = await registrationPage.fillForm(user);
        expect(postcodeResponse.status()).toBe(200);
        await registrationPage.expectAddressAutofilled();

        const registerResponsePromise = page.waitForResponse(
          (response) =>
            response.url().endsWith('/users/register') &&
            response.request().method() === 'POST',
        );
        await registrationPage.submit();
        const registerResponse = await registerResponsePromise;
        expect(registerResponse.status()).toBe(201);
        await expect(page).toHaveURL(/\/auth\/login$/);
      });

      await test.step('Sign in with the new customer account', async () => {
        const loginResponsePromise = page.waitForResponse(
          (response) =>
            response.url().endsWith('/users/login') &&
            response.request().method() === 'POST',
        );
        await loginPage.login(user.email, user.password);
        const loginResponse = await loginResponsePromise;
        expect(loginResponse.status()).toBe(200);
        await expect(page).toHaveURL(/\/account$/);
        await expect(accountPage.heading).toBeVisible();
      });
    },
  ); */

  test(
    'REG-02 shows required errors when registration is submitted empty in @smoke',
    { annotation: { type: 'story', description: 'US-101' } },
    async ({ registrationPage }) => {
      await registrationPage.open();
      await registrationPage.submit();

      for (const error of Object.values(registrationPage.requiredErrors)) {
        await expect(error).toBeVisible();
      }
    },
  );

  test(
    'REG-03 rejects a password without a special symbol',
    { annotation: { type: 'story', description: 'US-101' } },
    async ({ page, registrationPage }) => {
      const user = buildRegistrationUser({ password: 'Password1' });

      await registrationPage.open();
      await registrationPage.fillForm(user);
      await registrationPage.expectAddressAutofilled();
      await registrationPage.submit();

      await expect(registrationPage.password).toHaveAttribute('aria-invalid', 'true');
      await expect(page).toHaveURL(/\/auth\/register$/);
    },
  );

  test(
    'REG-04 rejects a password reported in a data leak',
    { annotation: { type: 'story', description: 'US-101' } },
    async ({ page, registrationPage }) => {
      const user = buildRegistrationUser({ password: leakedPassword });

      await registrationPage.open();
      await registrationPage.fillForm(user);
      await registrationPage.expectAddressAutofilled();

      const registerResponsePromise = page.waitForResponse(
        (response) =>
          response.url().endsWith('/users/register') &&
          response.request().method() === 'POST',
      );
      await registrationPage.submit();
      const registerResponse = await registerResponsePromise;

      expect(registerResponse.status()).toBe(422);
      await expect(registrationPage.leakedPasswordError).toBeVisible();
      await expect(page).toHaveURL(/\/auth\/register$/);
    },
  );

  test(
    'REG-05 rejects an already-registered email',
    { annotation: { type: 'story', description: 'US-101' } },
    async ({ page, registrationPage, request }) => {
      const user = buildRegistrationUser();
      const setupResponse = await request.post(registerApiUrl, {
        data: toRegistrationApiPayload(user),
      });
      expect(setupResponse.status()).toBe(201);

      await registrationPage.open();
      const postcodeResponse = await registrationPage.fillForm(user);
      expect(postcodeResponse.status()).toBe(200);
      await registrationPage.expectAddressAutofilled();

      const registerResponsePromise = page.waitForResponse(
        (response) =>
          response.url().endsWith('/users/register') &&
          response.request().method() === 'POST',
      );
      await registrationPage.submit();
      const registerResponse = await registerResponsePromise;

      expect(registerResponse.status()).toBe(409);
      await expect(registrationPage.duplicateEmailError).toBeVisible();
      await expect(page).toHaveURL(/\/auth\/register$/);
    },
  );
});
