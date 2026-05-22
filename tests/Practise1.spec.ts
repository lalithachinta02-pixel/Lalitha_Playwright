import test from "@playwright/test";

 test('Login to email', async function ({page}) {
//launch url
await page.goto('https://accounts.google.com/')
await page.waitForTimeout(2000)
await page.getByLabel('Email or Phone').click( )
await page.fill('input[type="email"]', 'lalitha.chinta02@gmail.com');
await page.click('#identifierNext');
  // Wait for password field to appear
  await page.waitForSelector('input[type="password"]', { state: 'visible' });

  // Enter password
  await page.fill('input[type="password"]', 'Whitee@02');
  await page.click('#passwordNext');

  // Wait to observe result
  await page.waitForTimeout(8000);

//await page.getByLabel('#IdentifierId').fill("vvamsi389")
//  await page.fill('#Email', 'vvamsi389@gmail.com');    
//await page.fill('#identifierId="vvamsi389@gmail.com"')


    // await page.getByLabel('Gmail - Email from Google',{exact:true}).click()
     //Select from the list of accounts available
// const accountChooser = page.locator('text=vvamsi389@gmail.com');
//  if (await accountChooser.isVisible({ timeout: 5000 }).catch(() => false)) {
// console.log('Account chooser found. Clicking on vvamsi389@gmail.com...');
// await accountChooser.click();

// await page.getByText('lalitha.chinta02@gmail.com').click();
//  })

// import test from "@playwright/test";

// test('Login to email', async ({ page }) => {
//     await page.goto('https://accounts.google.com/');
//     await page.waitForLoadState('networkidle');

//     const account = page.locator('text=lalitha.chinta02@gmail.com');

//     await account.waitFor({ state: 'visible' });
//     await account.click();
});