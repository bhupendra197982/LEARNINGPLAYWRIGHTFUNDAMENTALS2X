import { test, expect } from "@playwright/test";
import speakeasy from "speakeasy";
import nodemailer from "nodemailer";

// Email configuration
const EMAIL_USER = "trailblazerbhupendra@gmail.com";
const EMAIL_PASSWORD = "zotk xbvz gaqx gxqp";
const EMAIL_RECIPIENT = "bhupandraverma@gmail.com";

// Create email transporter
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: EMAIL_USER,
        pass: EMAIL_PASSWORD
    }
});

// Function to send email notification
async function sendEmailNotification(totpCode: string, timestamp: string) {
    try {
        const mailOptions = {
            from: EMAIL_USER,
            to: EMAIL_RECIPIENT,
            subject: "✅ IIFL Token Generated Successfully",
            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f5f5f5;">
                    <div style="background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                        <h2 style="color: #28a745;">✅ IIFL Token Generated Successfully!</h2>
                        
                        <div style="background-color: #e8f5e9; padding: 15px; border-left: 4px solid #28a745; margin: 20px 0;">
                            <p><strong>📅 Timestamp:</strong> ${timestamp}</p>
                            <p><strong>🔐 TOTP Code Used:</strong> <code style="background-color: #f0f0f0; padding: 5px 10px; border-radius: 4px;">${totpCode}</code></p>
                            <p><strong>✔️ Status:</strong> Login Authorized</p>
                            <p><strong>🌐 Platform:</strong> IIFL Capital Broker</p>
                        </div>
                        
                        <div style="background-color: #fff3cd; padding: 15px; border-left: 4px solid #ffc107; margin: 20px 0;">
                            <p style="margin: 0; color: #856404;">
                                <strong>⚠️ Note:</strong> This is an automated notification. If you didn't perform this login, please change your password immediately.
                            </p>
                        </div>
                        
                        <div style="color: #666; font-size: 12px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
                            <p>This is an automated email from your Playwright test automation. Please do not reply to this email.</p>
                        </div>
                    </div>
                </div>
            `
        };
        
        await transporter.sendMail(mailOptions);
        console.log("✅ Email notification sent successfully to:", EMAIL_RECIPIENT);
        return true;
    } catch (error: any) {
        console.error("❌ Error sending email notification:", error.message);
        throw error;
    }
}

test("login test to IIFL broker", async ({ page }) => {
    // 'page' is automatically created for you
    // Playwright already launched a browser, created a context, and opened this page

    await page.goto("https://iiflcapital.broker.tradetron.tech/auth/2901162");
    await page.fill("#user", "67589274");
    await page.fill("#pass", "Annalect@26");
    await page.getByRole('button', { name: 'Login' }).click();
    
    // Generate TOTP code from secret key
    const IIFL_TOTP_SECRET = "CDIBDOJBJJAOGQBGUEEYTCKJCVRIQBHS";
    const totpCode = speakeasy.totp({
        secret: IIFL_TOTP_SECRET,
        encoding: "base32"
    }).toString();
    for (let i = 0; i < totpCode.length; i++) {
        const digit = totpCode[i];
        const inputField = page.locator('[data-test="single-input"]').nth(i);
        await inputField.fill(digit);
        await inputField.type(digit); // Some implementations may require type as well
    }
    
    await page.getByRole('button', { name: 'Verify' }).click();
    await page.waitForLoadState('networkidle');
    
    await page.getByRole('button', { name: 'Authorize' }).click();
    await page.waitForLoadState('networkidle');
    
    await page.getByText('Token generated successfully.');
    
    // Get current date and time
    const now = new Date();
    const timestamp = now.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    
    // Send email notification
    console.log("📧 Sending email notification...");
    await sendEmailNotification(totpCode, timestamp);
    console.log("✔️ Email notification sent successfully!");
    
    await page.pause();
});