import { expect, type Page, type Response } from '@playwright/test';
import { BasePage } from './BasePage';
import type { RegistrationUser } from '../test-data/registration';

export class RegistrationPage extends BasePage {
  protected readonly path = '/auth/register';

  readonly firstName = this.page.getByRole('textbox', { name: 'First name', exact: true });
  readonly lastName = this.page.getByRole('textbox', { name: 'Last name', exact: true });
  readonly dateOfBirth = this.page.getByPlaceholder('YYYY-MM-DD');
  readonly country = this.page.getByRole('combobox', { name: 'Country', exact: true });
  readonly postalCode = this.page.getByRole('textbox', { name: 'Postal code', exact: true });
  readonly houseNumber = this.page.getByRole('textbox', { name: 'House number', exact: true });
  readonly street = this.page.getByRole('textbox', { name: 'Street', exact: true });
  readonly city = this.page.getByRole('textbox', { name: 'City', exact: true });
  readonly state = this.page.getByRole('textbox', { name: 'State', exact: true });
  readonly phone = this.page.getByRole('textbox', { name: 'Phone', exact: true });
  readonly email = this.page.getByRole('textbox', { name: 'Email address', exact: true });
  readonly password = this.page.getByRole('textbox', { name: 'Password', exact: true });
  readonly submitButton = this.page.getByRole('button', { name: 'Register', exact: true });

  readonly requiredErrors = {
    firstName: this.page.getByText('First name is required', { exact: true }),
    lastName: this.page.getByText('Last name is required', { exact: true }),
    dateOfBirth: this.page.getByText('Date of Birth is required', { exact: true }),
    country: this.page.getByText('Country is required', { exact: true }),
    postalCode: this.page.getByText('Postcode is required', { exact: true }),
    houseNumber: this.page.getByText('House number is required', { exact: true }),
    street: this.page.getByText('Street is required', { exact: true }),
    city: this.page.getByText('City is required', { exact: true }),
    state: this.page.getByText('State is required', { exact: true }),
    phone: this.page.getByText('Phone is required.', { exact: true }),
    email: this.page.getByText('Email is required', { exact: true }),
    password: this.page.getByText('Password is required', { exact: true }),
  };

  readonly leakedPasswordError = this.page.getByText(
    'The given password has appeared in a data leak. Please choose a different password.',
    { exact: true },
  );
  readonly duplicateEmailError = this.page.getByText(
    'A customer with this email address already exists.',
    { exact: true },
  );

  constructor(page: Page) {
    super(page);
  }

  async fillForm(user: RegistrationUser): Promise<Response> {
    await this.firstName.fill(user.firstName);
    await this.lastName.fill(user.lastName);
    await this.dateOfBirth.fill(user.dateOfBirth);
    await this.country.selectOption({ label: user.address.countryName });

    const postcodeLookup = this.page.waitForResponse(
      (response) =>
        response.url().includes('/postcode-lookup') &&
        response.request().method() === 'GET',
    );
    await this.postalCode.fill(user.address.postalCode);
    await this.houseNumber.fill(user.address.houseNumber);

    await this.phone.fill(user.phone);
    await this.email.fill(user.email);
    await this.password.fill(user.password);

    return postcodeLookup;
  }

  async expectAddressAutofilled(): Promise<void> {
    await expect(this.street).not.toHaveValue('');
    await expect(this.city).not.toHaveValue('');
    await expect(this.state).not.toHaveValue('');
  }

  async submit(): Promise<void> {
    await this.submitButton.click();
  }
}
