
import { test, expect } from '@playwright/test';

test('Scenario 3 - Verify mandatory field validation', async ({ page }) => {

  // Step 1: Open website
  await page.goto('https://www.testmuai.com/selenium-playground/');

  // Step 2: Open Simple Form Demo
  await page.getByText('Simple Form Demo', { exact: true }).click();

  // Step 3: Wait for page to load
  await page.waitForLoadState('domcontentloaded');

  // Step 4: Verify message input field is visible
  const messageInput = page.getByPlaceholder('Please enter your Message');
  await expect(messageInput).toBeVisible();

  // Step 5: Verify input field is empty
  await expect(messageInput).toHaveValue('');

  // Step 6: Verify first number field is visible
  const firstNumber = page.getByPlaceholder('Please enter first value');
  await expect(firstNumber).toBeVisible();

  // Step 7: Verify second number field is visible
  const secondNumber = page.getByPlaceholder('Please enter second value');
  await expect(secondNumber).toBeVisible();

  // Step 8: Verify both number fields are empty
  await expect(firstNumber).toHaveValue('');
  await expect(secondNumber).toHaveValue('');

  // Step 9: Print success message
  console.log('Scenario 3: All mandatory input fields are visible and empty.');

});
