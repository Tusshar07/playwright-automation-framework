const { checkCheckbox, uncheckCheckbox } = require('../utils/commonActions');

class CheckboxPage {
  constructor(page) {
    this.page = page;
    this.firstCheckbox = page.locator('form#checkboxes input[type="checkbox"]').nth(0);
    this.secondCheckbox = page.locator('form#checkboxes input[type="checkbox"]').nth(1);
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/checkboxes');
  }

  async checkFirstCheckbox() {
    await checkCheckbox(this.firstCheckbox);
  }

  async uncheckSecondCheckbox() {
    await uncheckCheckbox(this.secondCheckbox);
  }

  async isFirstChecked() {
    return await this.firstCheckbox.isChecked();
  }

  async isSecondChecked() {
    return await this.secondCheckbox.isChecked();
  }
}

module.exports = { CheckboxPage };
