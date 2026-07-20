import { test, expect } from '@playwright/test';

test('Verify that signup page with the incorrect email gives error message', async ({ page }) => {
  await page.goto('https://vwo.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage');
  
  let inputBox = page.locator("#page-v1-step1-email");
  await inputBox.fill("abcdft");

  await page.locator("#page-free-trial-step1-gdpr-consent-checkbox").click();
  await page.locator('[data-qa="page-su-submit"]').click();

  let errorMessage = page.locator("//div[contains(@class,'invalid-reason')]").first().click;
  await expect(errorMessage).toContain('The email address you entered is incorrect.');
});