import { type Page, expect, Locator } from '@playwright/test';

export class SignInPage {
  readonly page: Page;

  readonly email: Locator;
  readonly password: Locator;
  readonly loginBtn: Locator;
  readonly registerYourAccount: Locator;

  constructor(page: Page) {
    this.page = page;

    this.email = this.page.getByPlaceholder('Your email');
    this.password = this.page.getByPlaceholder('Your password');
    this.loginBtn = this.page.getByRole('button', { name: 'Login' });
    this.registerYourAccount = this.page.getByRole('link', {
      name: 'Register your account',
    });
  }
}
