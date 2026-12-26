
import { test, expect } from '@playwright/test';

test('Scenario 4 - Verify Country Dropdown Handling', async ({ page }) => {

  // Step 1: Open Input Form Submit page
  await page.goto('https://www.testmuai.com/selenium-playground/input-form-demo/');

  // Step 2: Wait for page to load
  await page.waitForLoadState('domcontentloaded');

  // Step 3: Locate country dropdown
  const countryDropdown = page.locator('select[name="country"]');

  // Step 4: Verify dropdown is visible
  await expect(countryDropdown).toBeVisible();

  // Step 5: Select United States
  await countryDropdown.selectOption({ label: 'United States' });

  // Step 6: Verify selected country
  await expect(
    countryDropdown.locator('option:checked')
  ).toHaveText('United States');

  // Step 7: Print selected country
  const selectedCountry = await countryDropdown.locator('option:checked').textContent();

  console.log('Selected Country:', selectedCountry);

  // Step 8: Print success message
  console.log('Scenario 4: Country dropdown selection verified successfully.');

});
