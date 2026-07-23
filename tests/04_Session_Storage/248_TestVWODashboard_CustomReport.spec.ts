import { test, expect } from "@playwright/test";

// Load saved session — already logged in
test.use({
    storageState: "./user-session.json"
});

test("go directly to dashboard — no login", async ({ page }) => {
    // Step 1: Verify session is loaded
    await test.step('✅ Session Loaded - Ready to navigate without login', async () => {
        console.log("🔐 Session file loaded from user-session.json");
    });

    // Step 2: Navigate to dashboard
    await test.step('📍 Navigate to VWO Dashboard', async () => {
        console.log("🌐 Navigating to: https://app.wingify.com/#/dashboard/get-started?accountId=1257953");
        await page.goto("https://app.wingify.com/#/dashboard/get-started?accountId=1257953");
        console.log("✅ Navigation completed");
    });

    // Step 3: Verify dashboard loaded
    await test.step('🔍 Verify Dashboard URL Pattern', async () => {
        const currentUrl = page.url();
        console.log(`📄 Current URL: ${currentUrl}`);
        await expect(page).toHaveURL(/dashboard/);
        console.log("✅ Dashboard URL verified");
    });

    // Step 4: Confirm no login redirect
    await test.step('🚫 Confirm No Login Redirect', async () => {
        if (!page.url().includes("dashboard")) {
            throw new Error("❌ Unexpected redirect detected");
        }
        console.log("✅ No login redirect - Session is valid");
    });

    // Step 5: Success message
    await test.step('✅ Dashboard Access Success', async () => {
        console.log("Dashboard loaded — no login needed ✅");
    });

    await page.waitForTimeout(3000);
});

test("go directly to settings — no login", async ({ page }) => {
    
    // Step 1: Verify session is loaded
    await test.step('✅ Session Loaded - Ready to navigate without login', async () => {
        console.log("🔐 Session file loaded from user-session.json");
    });

    // Step 2: Navigate to settings
    await test.step('📍 Navigate to VWO Settings', async () => {
        console.log("🌐 Navigating to: https://app.wingify.com/#/settings/accounts/general?accountId=1257953");
        await page.goto("https://app.wingify.com/#/settings/accounts/general?accountId=1257953");
        console.log("✅ Navigation completed");
    });

    // Step 3: Verify settings page loaded
    await test.step('🔍 Verify Settings URL Pattern', async () => {
        const currentUrl = page.url();
        console.log(`📄 Current URL: ${currentUrl}`);
        await expect(page).toHaveURL(/settings/);
        console.log("✅ Settings URL verified");
    });

    // Step 4: Confirm no login redirect
    await test.step('🚫 Confirm No Login Redirect', async () => {
        if (!page.url().includes("settings")) {
            throw new Error("❌ Unexpected redirect detected");
        }
        console.log("✅ No login redirect - Session is valid");
    });

    // Step 5: Success message
    await test.step('✅ Settings Access Success', async () => {
        console.log("Settings loaded — still logged in ✅");
    });

    await page.waitForTimeout(3000);
});