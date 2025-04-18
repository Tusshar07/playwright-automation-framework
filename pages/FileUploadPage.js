const path = require('path')
const { uploadFile } = require('../utils/commonActions')

class FileUploadPage {
  constructor(page) {
    this.page = page;
    this.chooseFileInput = page.locator('#file-upload')
    this.uploadBtn = page.locator('#file-submit')
    this.uploadedFileText = page.locator('#uploaded-files')
  }

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/upload')
  }

  async uploadTestFile(fileName) {
    const filePath = path.resolve(__dirname, `../testData/${fileName}`)
    await uploadFile(this.chooseFileInput, filePath)
    await this.uploadBtn.click()
  }

  async getUploadedFileName() {
    return await this.uploadedFileText.textContent()
  }
}

module.exports = { FileUploadPage };
