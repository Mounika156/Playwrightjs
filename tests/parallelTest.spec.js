const { test, expect } = require('@playwright/test');

//parallel tests
test.describe.configure({ mode: 'parallel' });

//TEST CASE 1 
test('Login validation', async ({ page }) => {

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.locator('#username').fill('rahulshetty');
  await page.locator("[type='password']").fill('learning');
  await page.locator('#signInBtn').click();

  await expect(page.locator("[style*='block']")).toContainText('Incorrect');
});

//TEST CASE 2 
test('UI Controls validation', async ({ page }) => {

  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');

  await page.locator('select.form-control').selectOption('consult');
  await page.locator('.radiotextsty').last().click();
  await page.locator('#okayBtn').click();

  await expect(page.locator('.radiotextsty').last()).toBeChecked();
});
