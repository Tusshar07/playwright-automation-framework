const { test, expect } = require('@playwright/test');
const { DynamicControlsPage } = require('../pages/DynamicControlsPage');

test('Validate visibility and enablement using POM and custom actions', async ({ page }) => {
  const dynamicPage = new DynamicControlsPage(page);

  await dynamicPage.navigate();

  // Check visibility before and after removing checkbox
  let visible = await dynamicPage.checkVisibility();
  expect(visible).toBe(true);

  await page.waitForTimeout(2000) // remove this hard wait later on

  await dynamicPage.removeCheckbox();
  await page.waitForTimeout(2000) // remove this hard wait later on

  visible = await dynamicPage.checkVisibility();
  expect(visible).toBe(false);

  // Check if input becomes enabled after clicking enable button
  await dynamicPage.clickEnableButton();
  const isInputEnabled = await dynamicPage.checkInputEnabled();
  expect(isInputEnabled).toBe(true);
});
