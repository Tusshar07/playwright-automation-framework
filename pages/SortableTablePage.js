// pages/SortableTablePage.js
const { clickToSortColumn } = require('../utils/commonActions')

class SortableTablePage {
  constructor(page) {
    this.page = page
    this.columnHeader = page.locator('#table1 thead tr th').nth(0) // Last Name column
    this.tableRows = page.locator('#table1 tbody tr td:nth-child(1)') // Only Table 1 data
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/tables')
  }

  async sortByLastName(ascending) {
    await clickToSortColumn(this.columnHeader, ascending)
  }

  async getColumnData() {
    return await this.tableRows.allTextContents()
  }
}

module.exports = { SortableTablePage };
