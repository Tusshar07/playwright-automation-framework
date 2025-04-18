
const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')
const { readExcelData } = require('../utils/excelUtil')
const { handleTestFailure } = require('../utils/playwright-reporting')

test('Login using Excel data', async ({ page }) => {
    const loginPage = new LoginPage(page)
    const data = readExcelData('./testData/loginData.xlsx', 'Sheet1')[0]

    try {
        await loginPage.navigate()
        await loginPage.login(data.username, data.password)
        await page.waitForTimeout(2000) // remove this hard wait later on

        const message = await loginPage.isLoginSuccessful()
        expect(message).toContain('Logged In Successfully')
    } catch (err) {
        await handleTestFailure({ page, testInfo })
        throw err // Re-throw to fail test
    }
});
