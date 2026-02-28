import { type Page, expect, Locator } from '@playwright/test';

export class RegisterPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly DOB: Locator;
  readonly street: Locator;
  readonly postCode: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly country: Locator;
  readonly phone: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly registerBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = this.page.getByPlaceholder('First name *');
    this.lastName = this.page.getByPlaceholder('Your last name *');
    this.DOB = this.page.getByPlaceholder('YYYY-MM-DD');
    this.street = this.page.getByPlaceholder('Your Street *');
    this.postCode = this.page.getByPlaceholder('Your Postcode *');
    this.city = this.page.getByPlaceholder('Your City *');
    this.state = this.page.getByPlaceholder('Your State *');
    this.country = this.page.locator('#country');
    this.phone = page.getByPlaceholder('Your phone *');
    this.email = this.page.getByPlaceholder('Your email *');
    this.password = this.page.getByPlaceholder('Your password');
    this.registerBtn = this.page.getByRole('button', { name: 'Register' });
  }
}
