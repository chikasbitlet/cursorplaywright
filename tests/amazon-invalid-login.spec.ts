import { test, expect } from '@playwright/test';

test('Amazon login with invalid email shows error message', async ({ page }) => {
  const signInUrl = new URL(
    '/ap/signin?openid.pape.max_auth_age=0&openid.return_to=https%3A%2F%2Fwww.amazon.in%2F%3Fref_%3Dnav_signin&openid.identity=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.assoc_handle=inflex&openid.mode=checkid_setup&openid.claimed_id=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0%2Fidentifier_select&openid.ns=http%3A%2F%2Fspecs.openid.net%2Fauth%2F2.0',
    process.env.BASE_URL,
  ).toString();
  await page.goto(signInUrl);

  await page.getByRole('textbox', { name: /mobile number or email/i }).fill('not-an-email');
  await page.getByRole('button', { name: /continue/i }).click();

  const errorMessage = page.getByRole('alert').filter({ hasText: /invalid email address/i }).first();
  await expect(errorMessage).toBeVisible();

  const errorText = (await errorMessage.innerText()).replace(/\s+/g, ' ').trim();
  console.log(`Amazon error message: ${errorText}`);

  await expect(errorMessage).toContainText(/Invalid email address/i);
});

