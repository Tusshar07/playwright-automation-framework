async function doClick(element) {
  await element.scrollIntoViewIfNeeded()
  await element.waitFor({ state: 'attached' })
  await element.click()
}

async function fillInput(element, text) {
  await element.scrollIntoViewIfNeeded()
  await element.waitFor({ state: 'visible' })
  await element.fill(text);
}

async function selectDropdownByValue(element, value) {
  await element.selectOption({ value: String(value) }) // Convert to string
}

async function selectDropdownByLabel(element, label) {
  await element.selectOption({ label: String(label) }) // Convert to string
}

async function checkCheckbox(element) {
  if (!(await element.isChecked())) {
    await element.check()
  }
}

async function uncheckCheckbox(element) {
  if (await element.isChecked()) {
    await element.uncheck()
  }
}

// we can use this later on as an overloading method if needed
// async function selectRadioByValue(element, value) {
//   await element.locator(`input[value="${value}"]`).check();
// }

async function selectRadioByValue(page, groupName, value) {
  const radioOption = page.locator(`input[type="radio"][name="${groupName}"][value="${value}"]`)
  await radioOption.scrollIntoViewIfNeeded()
  await radioOption.waitFor({ state: 'visible' })
  await radioOption.check()
}


async function isVisible(element) {
  return await element.isVisible()
}

async function isEnabled(element) {
  return await element.isEnabled()
}

async function uploadFile(element, filePath) {
  await element.setInputFiles(filePath)
}

async function clickToSortColumn(columnLocator, ascending) {
  await columnLocator.click()
  if (!ascending) {
    await columnLocator.click() // click again for descending
  }
}

module.exports = {
  doClick, fillInput, selectDropdownByValue, selectDropdownByLabel, selectRadioByValue,
  checkCheckbox, uncheckCheckbox, isVisible, isEnabled, uploadFile, clickToSortColumn
};
