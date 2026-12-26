import { test, expect } from '@playwright/test';

const URL = 'https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/';

// ==================================================
// TC01 - Handle Simple Alert
// ==================================================

test('TC01 - Handle Simple Alert', async ({ page }) => {

    await page.goto(URL);

    const alertButton = page.getByRole('button', {
        name: 'Click Me',
        exact: true
    }).nth(0);

    let alertMessage = '';
    let alertType = '';

    page.once('dialog', async (dialog) => {

        alertType = dialog.type();
        alertMessage = dialog.message();

        await dialog.accept();

    });

    await alertButton.click();

    expect(alertType).toBe('alert');
    expect(alertMessage).toBe('I am an alert box!');

    console.log('TC01 PASSED: Simple Alert accepted');

});


// ==================================================
// TC02 - Handle Confirmation Alert
// ==================================================

test('TC02 - Handle Confirmation Alert', async ({ page }) => {

    await page.goto(URL);

    const confirmButton = page.getByRole('button', {
        name: 'Click Me',
        exact: true
    }).nth(1);

    let alertMessage = '';
    let alertType = '';

    page.once('dialog', async (dialog) => {

        alertType = dialog.type();
        alertMessage = dialog.message();

        await dialog.accept();

    });

    await confirmButton.click();

    expect(alertType).toBe('confirm');
    expect(alertMessage).toBe('Press a button!');

    await expect(page.locator('#confirm-demo')).toContainText('OK');

    console.log('TC02 PASSED: Confirmation Alert accepted');

});


// ==================================================
// TC03 - Handle Prompt Alert
// ==================================================

test('TC03 - Handle Prompt Alert', async ({ page }) => {

    await page.goto(URL);

    const promptButton = page.getByRole('button', {
        name: 'Click Me',
        exact: true
    }).nth(2);

    let alertMessage = '';
    let alertType = '';

    page.once('dialog', async (dialog) => {

        alertType = dialog.type();
        alertMessage = dialog.message();

        await dialog.accept('Vijay');

    });

    await promptButton.click();

    expect(alertType).toBe('prompt');
    expect(alertMessage.length).toBeGreaterThan(0);

    console.log('TC03 PASSED: Prompt Alert accepted');

});