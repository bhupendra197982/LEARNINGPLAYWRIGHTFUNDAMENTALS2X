# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 04_Session_Storage\247_SessionStorage.spec.ts >> Save VWO Session
- Location: tests\04_Session_Storage\247_SessionStorage.spec.ts:54:5

# Error details

```
TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
=========================== logs ===========================
waiting for navigation until "load"
============================================================
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main "Application main content" [ref=e3]:
    - generic [ref=e7]:
      - generic [ref=e10]:
        - img "Wingify" [ref=e12]
        - paragraph [ref=e13]: Sign in to Wingify platform
        - generic [ref=e14]:
          - img [ref=e16]
          - generic [ref=e19]: Your email, password, IP address or location did not match
        - list [ref=e22]:
          - listitem [ref=e23]:
            - generic [ref=e24] [cursor=pointer]: Email address
            - textbox "Email address" [ref=e26]:
              - /placeholder: Enter email ID
              - text: yopg73@singleuseemail.site
          - listitem [ref=e27]:
            - generic [ref=e28] [cursor=pointer]: Password
            - generic [ref=e29]:
              - textbox "Password" [ref=e30]:
                - /placeholder: Enter password
              - button "Toggle password visibility" [ref=e31] [cursor=pointer]:
                - img [ref=e32]
          - listitem [ref=e34]:
            - button "Forgot Password?" [ref=e35] [cursor=pointer]
          - listitem [ref=e36]:
            - generic [ref=e38] [cursor=pointer]:
              - generic [ref=e39]: Remember me
              - img [ref=e41]
          - listitem [ref=e43]:
            - button "Sign in" [active] [ref=e44] [cursor=pointer]:
              - generic [ref=e45]: Sign in
          - listitem [ref=e46]:
            - heading "Or" [level=6] [ref=e48]
          - listitem [ref=e50]:
            - button "Sign in with Google" [ref=e52] [cursor=pointer]:
              - generic [ref=e53]:
                - img [ref=e54]
                - generic [ref=e56]: Sign in with Google
          - listitem [ref=e58]:
            - button "Sign in using SSO" [ref=e59] [cursor=pointer]:
              - img [ref=e60]
              - generic [ref=e62]: Sign in using SSO
          - listitem [ref=e63]:
            - button "Sign in with Passkey" [ref=e64] [cursor=pointer]:
              - img [ref=e65]
              - generic [ref=e67]: Sign in with Passkey
          - listitem [ref=e68]:
            - text: Don't have an account?
            - link "Start a free trial" [ref=e69] [cursor=pointer]:
              - /url: https://vwo.com/free-trial/?utm_medium=website&utm_source=login-page&utm_campaign=mof_eg_loginpage
          - listitem [ref=e70]:
            - text: By continuing, you agree to Wingify's
            - link "Privacy policy" [ref=e71] [cursor=pointer]:
              - /url: https://wingify.com/privacy-policy/?utm_medium=app&utm_source=login-page&utm_campaign=legal_privacy_login
            - text: "&"
            - link "Terms" [ref=e72] [cursor=pointer]:
              - /url: https://wingify.com/terms/?utm_medium=website&utm_source=login-page&utm_campaign=legal_terms_login
            - text: .
      - generic [ref=e77]:
        - generic [ref=e78]:
          - img "Wingify abtasty logo" [ref=e79]
          - img [ref=e80]
          - img "Wingify abtasty logo" [ref=e82]
        - heading "Welcome to Wingify!" [level=1] [ref=e83]
        - heading "app.vwo.com has transitioned to app.wingify.com" [level=2] [ref=e84]
        - heading "Your plans, features, and data remain unchanged." [level=2] [ref=e85]
        - link "Learn More" [ref=e86] [cursor=pointer]:
          - /url: https://vwo.com/product-updates/vwo-wingify-aligning-our-domain/
          - generic [ref=e87]: Learn More
          - img [ref=e88]
  - img [ref=e90]:
    - generic: "'"
    - generic:
      - img
  - img [ref=e91]
  - img [ref=e92]
  - img [ref=e93]
  - img [ref=e94]
  - img [ref=e95]
  - img [ref=e96]
  - img [ref=e97]
  - img [ref=e98]
  - img [ref=e99]
  - img [ref=e100]
  - img [ref=e101]
  - img [ref=e102]
  - img [ref=e103]
  - img [ref=e104]
  - img [ref=e105]
  - img [ref=e106]
  - img [ref=e107]
```

# Test source

```ts
  1  | import { chromium } from "playwright";
  2  | import dotenv from "dotenv";
  3  | import { test } from "@playwright/test";
  4  | 
  5  | // Credentials live in .env (gitignored) — never hardcode them in a public repo.
  6  | // Copy .env.example -> .env and fill in your own VWO login before running this.
  7  | dotenv.config();
  8  | 
  9  | const VWO_USER = process.env.VWO_USER;
  10 | const VWO_PASS = process.env.VWO_PASS;
  11 | 
  12 | async function saveAdminSession() {
  13 | 
  14 | 
  15 | 
  16 | }
  17 | 
  18 | async function saveSession() {
  19 | 
  20 |     if (!VWO_USER || !VWO_PASS) {
  21 |         throw new Error("Missing VWO_USER / VWO_PASS. Copy .env.example to .env and fill them in.");
  22 |     }
  23 | 
  24 |     let browser = await chromium.launch({ headless: false });
  25 |     let context = await browser.newContext();
  26 |     let page = await context.newPage();
  27 | 
  28 |     await page.goto("https://app.wingify.com/#/login");
  29 |     await page.waitForTimeout(2000);
  30 | 
  31 |     await page.fill("#login-username", VWO_USER);
  32 |     await page.fill("#login-password", VWO_PASS);
  33 |     await page.waitForTimeout(1500);
  34 | 
  35 |     await page.click("#js-login-btn");
  36 | 
  37 |     // Wait for login to actually complete before snapshotting storage —
  38 |     // otherwise the auth cookie isn't set yet and the saved state is empty.
> 39 |     await page.waitForURL(/#\/(dashboard|home)/, { timeout: 15000 });
     |                ^ TimeoutError: page.waitForURL: Timeout 15000ms exceeded.
  40 |     await page.waitForTimeout(3000);
  41 | 
  42 |     await context.storageState({ path: "./user-session.json" });
  43 |     console.log("Session saved to user-session.json ✅");
  44 | 
  45 |     await page.waitForTimeout(2000);
  46 |     await browser.close();
  47 | 
  48 | }
  49 | 
  50 | test("Save Admin Session", async () => {
  51 |   await saveAdminSession();
  52 | });
  53 | 
  54 | test("Save VWO Session", async () => {
  55 |   await saveSession();
  56 | });
```