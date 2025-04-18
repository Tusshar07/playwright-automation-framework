const { selectRadioByValue, doClick } = require('../utils/commonActions');
const { loadEnv } = require('../utils/envLoader');
const env = loadEnv(process.env.ENV);

class RadioPage {
  constructor(page) {
    this.page = page;
    this.radioGroup = page.locator('input[type="radio"][name="radioval"]');
    this.submitButton = page.locator('input[type="submit"]');
    this.resultText = page.locator('body');
  }

  async navigate() {
    await this.page.goto('https://testpages.herokuapp.com/styled/basic-html-form-test.html');
  }

//   async selectRadio(value) {
//     await selectRadioByValue(this.radioGroup, value);
//   }

  async selectRadio(groupName, value) {
    await selectRadioByValue(this.page, groupName, value);
  }

  async submitForm() {
    await doClick(this.submitButton);
  }

  async getResult() {
    return await this.resultText.textContent();
  }
}

module.exports = { RadioPage };
