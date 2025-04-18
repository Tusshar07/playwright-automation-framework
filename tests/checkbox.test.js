const { test, expect } = require('@playwright/test');
const { CheckboxPage } = require('../pages/CheckboxPage');

test('Check and uncheck checkboxes using POM and custom actions', async ({ page }) => {
  const checkboxPage = new CheckboxPage(page);

  await checkboxPage.navigate();

  await page.waitForTimeout(5000) // remove this hard wait later on
  await checkboxPage.checkFirstCheckbox();

  await checkboxPage.uncheckSecondCheckbox();
  await page.waitForTimeout(5000) // remove this hard wait later on

  expect(await checkboxPage.isFirstChecked()).toBe(true);
  expect(await checkboxPage.isSecondChecked()).toBe(false);
});
