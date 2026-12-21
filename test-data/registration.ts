import { uniqueEmail, validPassword } from '../utils/unique';

export interface RegistrationAddress {
  countryName: string;
  countryCode: string;
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
}

export interface RegistrationUser {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  phone: string;
  email: string;
  password: string;
  address: RegistrationAddress;
}

export interface RegistrationApiPayload {
  first_name: string;
  last_name: string;
  dob: string;
  phone: string;
  email: string;
  password: string;
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postal_code: string;
  };
}

export function buildRegistrationUser(
  overrides: Partial<RegistrationUser> = {},
): RegistrationUser {
  const defaults: RegistrationUser = {
    firstName: 'Test',
    lastName: 'Customer',
    dateOfBirth: '1990-01-01',
    phone: '2025550147',
    email: uniqueEmail('registration'),
    password: validPassword(),
    address: {
      countryName: 'United States of America (the)',
      countryCode: 'US',
      postalCode: '10001',
      houseNumber: '1',
      street: 'Sporer Views',
      city: 'Gianniburgh',
      state: 'New Hampshire',
    },
  };

  return {
    ...defaults,
    ...overrides,
    address: { ...defaults.address, ...overrides.address },
  };
}

export function toRegistrationApiPayload(user: RegistrationUser): RegistrationApiPayload {
  return {
    first_name: user.firstName,
    last_name: user.lastName,
    dob: user.dateOfBirth,
    phone: user.phone,
    email: user.email,
    password: user.password,
    address: {
      street: user.address.street,
      city: user.address.city,
      state: user.address.state,
      country: user.address.countryCode,
      postal_code: user.address.postalCode,
    },
  };
}
