const { test, expect } = require('@playwright/test')
const fs = require('fs')
const path = require('path')
const { FileUploadPage } = require('../pages/FileUploadPage')

// Ensure sample test file exists in testData folder
const testFileName = 'sample.txt'
const testFilePath = path.resolve(__dirname, `../testData/${testFileName}`)
if (!fs.existsSync(testFilePath)) {
    fs.writeFileSync(testFilePath, 'This is a test file.');
}

test('Upload a file using custom uploadFile utility', async ({ page }) => {
    const uploadPage = new FileUploadPage(page)

    await uploadPage.navigate()
    await page.waitForTimeout(2000) // remove this hard wait later on
    await uploadPage.uploadTestFile(testFileName)

    await page.waitForTimeout(2000) // remove this hard wait later on
    const uploadedFile = await uploadPage.getUploadedFileName();
    expect(uploadedFile.trim()).toBe(testFileName);

})
