/*import { test, expect } from '@playwright/test';

test('Open Gmail and select lalitha.chinta02@gmail.com account', async ({ page }) => {
  // Step 1: Navigate to Gmail URL
  await page.goto('https://mail.google.com');

  // Step 2: Wait for the page to load
  await page.waitForLoadState('networkidle');

  // Step 3: Check if we're on the Google account chooser / sign-in page
  const currentUrl = page.url();
  console.log('Current URL:', currentUrl);

  // Step 4: If redirected to accounts.google.com (account chooser or sign-in)
  if (currentUrl.includes('accounts.google.com')) {
    
    // --- Scenario A: Account chooser is shown (user already signed in with multiple accounts) ---
    const accountChooser = page.locator('text=lalitha.chinta02@gmail.com');

    if (await accountChooser.isVisible({ timeout: 5000 }).catch(() => false)) {
      console.log('Account chooser found. Clicking on lalitha.chinta02@gmail.com...');
      await accountChooser.click();
})

let rajitha=10;
let sravika=20;
rajitha=20;

//var rajitha=10;
//var rajitha=20;
//rajitha=20;*/

// let a=10;
// console.log(typeof(a));
