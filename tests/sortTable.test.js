const { test, expect } = require('@playwright/test')
const { SortableTablePage } = require('../pages/SortableTablePage')

test('Sort table by last name ascending', async ({ page }) => {
    const sortableTablePage = new SortableTablePage(page)
    await sortableTablePage.navigate()

    await sortableTablePage.sortByLastName(true)

    await page.waitForTimeout(5000) // remove this hard wait later on
    const data = await sortableTablePage.getColumnData()
    const sorted = [...data].sort((a, b) => a.localeCompare(b))

    expect(data).toEqual(sorted)
});

test('Sort table by last name descending', async ({ page }) => {
    const sortableTablePage = new SortableTablePage(page)
    await sortableTablePage.navigate()

    await sortableTablePage.sortByLastName(false)

    await page.waitForTimeout(5000) // remove this hard wait later on
    const data = await sortableTablePage.getColumnData()
    const sorted = [...data].sort((a, b) => b.localeCompare(a))

    expect(data).toEqual(sorted)
});
