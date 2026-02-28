import { type Page, expect, Locator } from "@playwright/test";

export class HomePage {
  readonly page: Page;

  //Locators
  readonly signInGoto: Locator;

  constructor(page: Page) {
    this.page = page;

    //Locators
    this.signInGoto = this.page.getByRole("link", { name: "Sign in" });
  }

  async goto() {
    this.page.goto("https://practicesoftwaretesting.com/");
  }
}
