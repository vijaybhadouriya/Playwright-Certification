
import { test, expect } from '@playwright/test';

test('Scenario 2 - Verify sum of two input fields', async ({ page }) => {

  // Step 1: Open website
  await page.goto(
    'https://www.testmuai.com/selenium-playground/simple-form-demo/'
  );

  // Step 2: Wait for page scripts to finish
  await page.waitForFunction(() => document.readyState === 'complete');

  // Step 3: Define test data
  const num1 = 10;
  const num2 = 20;
  const expectedSum = '30';

  // Step 4: Enter first number
  await page.locator('#sum1').fill(String(num1));

  // Step 5: Enter second number
  await page.locator('#sum2').fill(String(num2));

  // Step 6: Locate Get Sum button
  const sumButton = page.getByRole('button', {
    name: /Get Sum|Get values/i
  });

  // Step 7: Click button
  await sumButton.click();

  // Step 8: Verify calculated result
  const result = page.locator('#addmessage');

  await expect(result).toHaveText(expectedSum, {
    timeout: 10000
  });

  // Step 9: Print result
  console.log('First Number:', num1);
  console.log('Second Number:', num2);
  console.log('Expected Result:', expectedSum);
  console.log('Actual Result:', await result.textContent());

});
