// https://app.vwo.com/#/login

import { test, expect } from '@playwright/test';

test('VWO Login Test', async ({ page }) => {
  await page.goto('https://app.vwo.com/#/login');

  // Add your login steps here
  //<input type="email" 
  // class="text-input W(100%)" 
  // name="username" vwo-html-translate-attr="placeholder" 
  // vwo-html-translate-placeholder="login:enterEmailID" 
  // id="login-username" data-qa="hocewoqisi" placeholder="Enter email ID">

  let userNameField = page.locator('#login-username');
  let passwordField = page.locator('#login-password');
  let loginButton = page.locator('#js-login-btn');

  // now playwright has a built-in method to fill the input field and click the button
    await userNameField.fill('test@admin.in');
    await passwordField.fill('Test@123');
    await loginButton.click();
    console.log('Login button clicked');

    

    let notificationBoxMessage = page.locator('#js-notification-box-msg');
    await expect(notificationBoxMessage).toHaveText('Your email, password, IP address or location did not match');
});



    