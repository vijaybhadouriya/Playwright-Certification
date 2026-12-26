
import { test, expect } from '@playwright/test';

// TC01: Verify Checkbox Functionality
test('Scenario 5 - Verify Checkbox Selection', async ({ page }) => {

    // Step 1: Open Checkbox Demo
    await page.goto('https://www.testmuai.com/selenium-playground/checkbox-demo/');

    // Step 2: Locate first checkbox
    const checkbox = page.locator('input[type="checkbox"]').first();

    // Step 3: Verify checkbox is visible
    await expect(checkbox).toBeVisible();

    // Step 4: Select checkbox
    await checkbox.check();

    // Step 5: Verify checkbox is selected
    await expect(checkbox).toBeChecked();

    console.log('TC01: Checkbox selected successfully');

});

// TC02: Verify Radio Button Functionality
test('Scenario 5 - Verify Radio Button Selection', async ({ page }) => {

    // Step 1: Open Radio Button Demo
    await page.goto('https://www.testmuai.com/selenium-playground/radiobutton-demo/');

    // Step 2: Locate Male radio button
    const maleRadio = page.locator('input[name="optradio"][value="Male"]');

    // Step 3: Verify visibility
    await expect(maleRadio).toBeVisible();

    // Step 4: Select Male radio button
    await maleRadio.check();

    // Step 5: Verify selection
    await expect(maleRadio).toBeChecked();

    // Step 6: Click Get Value button
    await page.locator('#buttoncheck').click();

    // Step 7: Verify result
    await expect(page.locator('p.text-black.radiobutton'))
        .toHaveText("Radio button 'Male' is checked");

    console.log('TC02: Male radio button selected successfully');

});
