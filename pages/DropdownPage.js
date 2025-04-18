const { selectDropdownByValue, selectDropdownByLabel } = require('../utils/commonActions')

class DropdownPage {
    constructor(page) {
        this.page = page;
        this.fruitDropdown = page.locator('#fruits')
        this.superheroDropdown = page.locator('#superheros')
    }

    async navigate() {
        await this.page.goto('https://letcode.in/dropdowns')
    }

    async selectFruitByValue(value) {
        await selectDropdownByValue(this.fruitDropdown, value)
    }

    async selectHeroByLabel(label) {
        await selectDropdownByLabel(this.superheroDropdown, label)
    }
}

module.exports = { DropdownPage };