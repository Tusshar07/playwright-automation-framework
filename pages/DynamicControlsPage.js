const { isVisible, isEnabled } = require('../utils/commonActions');

class DynamicControlsPage {
  constructor(page) {
    this.page = page;
    this.checkbox = page.locator('#checkbox');
    this.removeButton = page.locator('button:text("Remove")');
    this.addButton = page.locator('button:text("Add")');
    this.inputField = page.locator('input[type="text"]');
    this.enableButton = page.locator('button:text("Enable")');
    this.disableButton = page.locator('button:text("Disable")');
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/dynamic_controls');
  }

  async removeCheckbox() {
    await this.removeButton.click();
    await this.page.waitForSelector('#message');
  }

  async addCheckbox() {
    await this.addButton.click();
    await this.page.waitForSelector('#checkbox');
  }

  async clickEnableButton() {
    await this.enableButton.click();
    await this.page.waitForSelector('#message');
  }

  async checkVisibility() {
    return await isVisible(this.checkbox);
  }

  async checkInputEnabled() {
    return await isEnabled(this.inputField);
  }
}

module.exports = { DynamicControlsPage };
