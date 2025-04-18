const { test, expect } = require('@playwright/test')
const { DropdownPage } = require('../pages/DropdownPage')
const { readExcelData } = require('../utils/excelUtil')
const { handleTestFailure } = require('../utils/playwright-reporting')

test('Select values from dropdowns', async ({ page }, testInfo) => {
    const dropdownPage = new DropdownPage(page);

    try {
        await dropdownPage.navigate()

        await dropdownPage.selectFruitByValue('1'); // Select Apple (value="1")
        await page.waitForTimeout(2000) // remove this hard wait later on
        await dropdownPage.selectHeroByLabel('Iron Man'); // Select Iron Man by visible text
        await page.waitForTimeout(2000) // remove this hard wait later on

        const selectedFruit = await dropdownPage.fruitDropdown.inputValue()
        expect(selectedFruit).toBe('1')

        const selectedHeroes = await dropdownPage.superheroDropdown.evaluate(el => Array.from(el.selectedOptions).map(opt => opt.label))
        expect(selectedHeroes).toContain('Iron Man')

    } catch (err) {
        await handleTestFailure({ page, testInfo })
        throw err
    }
});

test('Select dropdowns using Excel data', async ({ page }, testInfo) => {
    const dropdownPage = new DropdownPage(page);
    const data = readExcelData('./testData/dropdownData.xlsx', 'Sheet1')[0]

    try {
        await dropdownPage.navigate()

        await dropdownPage.selectFruitByValue(data.fruitValue)
        await page.waitForTimeout(2000) // remove this hard wait later on
        await dropdownPage.selectHeroByLabel(data.heroLabel)
        await page.waitForTimeout(2000) // remove this hard wait later on

        const selectedFruit = await dropdownPage.fruitDropdown.inputValue()
        expect(selectedFruit).toBe(String(data.fruitValue))

        const selectedHeroes = await dropdownPage.superheroDropdown.evaluate(el =>
            Array.from(el.selectedOptions).map(opt => opt.label)
        );
        expect(selectedHeroes).toContain(data.heroLabel)

    } catch (err) {
        await handleTestFailure({ page, testInfo })
        throw err;
    }
});