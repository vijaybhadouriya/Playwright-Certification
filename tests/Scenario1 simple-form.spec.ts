import { test, expect } from '@playwright/test';

test('Verify TestMu AI Simple Form Demo', async ({ page }) => {

  // Step 1: Open website
  await page.goto('https://www.testmuai.com/selenium-playground/');

  // Step 2: Open Simple Form Demo
  await page.getByText('Simple Form Demo', { exact: true }).click();

  // Step 3: Enter message
  const message = 'Welcome to TestMu AI';

  await page.getByPlaceholder('Please enter your Message')
    .fill(message);

  // Step 4: Click Get Checked Value
  await page.getByRole('button', {
    name: 'Get Checked Value'
  }).click();

  // Step 5: Verify displayed output
  await expect(page.locator('#message'))
    .toHaveText(message);

  // Step 6: Print success
  console.log('Message displayed successfully!');

});