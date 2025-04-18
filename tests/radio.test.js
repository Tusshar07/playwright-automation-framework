const { test, expect } = require('@playwright/test')
const { RadioPage } = require('../pages/RadioPage')
const { handleTestFailure } = require('../utils/playwright-reporting')

test('@smoke Select radio button value and submit', async ({ page }, testInfo) => {
  const radioPage = new RadioPage(page);

  try {
    await radioPage.navigate()
    await page.waitForTimeout(2000) // remove this hard wait later on
    await radioPage.selectRadio('radioval', 'rd3') // options: rd1, rd2, rd3
    await radioPage.submitForm()
    await page.waitForTimeout(2000) // remove this hard wait later on

    const result = await radioPage.getResult()
    expect(result).toContain('rd3')
  } catch (err) {
    await handleTestFailure({ page, testInfo })
    throw err
  }
})
