import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/registerPage';
import { SignInPage } from '../pages/signInPage';
import { HomePage } from '../pages/homePage';

test('has title', async ({ page }) => {
  test.setTimeout(1800000);

  const registerPage = new RegisterPage(page);
  const signInPage = new SignInPage(page);
  const homePage = new HomePage(page);

  await homePage.goto();
  await homePage.signInGoto.click();
  await page.waitForTimeout(1000);

  await signInPage.registerYourAccount.click();
  await page.waitForTimeout(1000);

  await registerPage.firstName.fill('Vyshnavi V');
  await page.waitForTimeout(1000);

  await registerPage.lastName.fill('V');
  await page.waitForTimeout(1000);

  await registerPage.DOB.fill('2002-09-23');
  await page.waitForTimeout(1000);

  await registerPage.street.fill('Hagadur');
  await page.waitForTimeout(1000);

  await registerPage.postCode.fill('560066');
  await page.waitForTimeout(1000);

  await registerPage.city.fill('Whitefield');
  await page.waitForTimeout(1000);

  await registerPage.state.fill('karnataka');
  await page.waitForTimeout(1000);

  await registerPage.country.selectOption('India');
  await page.waitForTimeout(1000);

  await registerPage.phone.fill('9110818845');
  await page.waitForTimeout(1000);

  await registerPage.email.fill('test6@gmail.com');
  await page.waitForTimeout(1000);

  await registerPage.password.fill('teSSt#12345%');
  await page.waitForTimeout(1000);

  await registerPage.registerBtn.click();
  await page.waitForTimeout(6000);

  await signInPage.email.fill('test6@gmail.com');
  await page.waitForTimeout(3000);

  await signInPage.password.fill('teSSt#12345%');
  await page.waitForTimeout(1000);

  await signInPage.loginBtn.click();
  await page.waitForTimeout(3000);
});
