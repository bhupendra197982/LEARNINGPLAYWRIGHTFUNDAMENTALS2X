import { test, expect } from "@playwright/test";

// Load saved session — already logged in
test.use({
    storageState: "./user-session.json"
});

test("go directly to dashboard — no login", async ({ page }) => {
    await page.goto("https://app.wingify.com/#/dashboard/get-started?accountId=1227004");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.waitForTimeout(3000);
});

test("go directly to settings — no login", async ({ page }) => {
    await page.goto("https://app.wingify.com/#/settings/accounts/general?accountId=1257953");
    await expect(page).toHaveURL(/general/);
    console.log("Settings loaded — still logged in ✅");
    await page.waitForTimeout(3000);
});