# 🚀 Playwright Test Automation Framework

This is a reusable base automation framework built using **Playwright** with **JavaScript**, following the **Page Object Model** design pattern.

- ✅ JavaScript (ES6)
- ✅ Page Object Model (POM)
- ✅ Custom utility actions
- ✅ Excel data-driven testing (via `xlsx`)
- ✅ HTML reporting

---

## 📁 Project Structure

```
├── pages/
│   └── *.page.js              # Page Object classes
├── tests/
│   └── *.test.js              # Test files
├── utils/
│   ├── commonActions.js       # Custom utility functions
│   └── excelUtils.js          # Excel data handling
├── test-data/
│   └── testData.xlsx          # Test data file
├── playwright.config.js       # Global config
├── package.json
└── README.md
```

---

## 🛠️ Setup Instructions

### Install Node.js

Make sure Node.js is installed on your machine. You can download and install it from:

👉 [https://nodejs.org/]

---

## 🚀 Getting Started

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd <repo-folder>
```

---

### 2️⃣ Install Dependencies

```bash
npm install
npx playwright install
```

---

### 3️⃣ Run All Test Cases

```bash
npx playwright test
```

Or with HTML report:

```bash
npx playwright test --reporter html
npx playwright show-report
```

---

### 4️⃣ Run a Specific Test File

```bash
npx playwright test tests/checkbox.test.js
```

---

## ✅ Supported Custom Actions

All reusable actions are inside `utils/commonActions.js`:

```js
async function selectDropdownByValue(element, value)
async function selectDropdownByLabel(element, label)
async function selectRadioByValue(element, value)
async function checkCheckbox(element)
async function uncheckCheckbox(element)
async function isVisible(element)
async function isEnabled(element)
async function uploadFile(element, filePath)
async function sortTableByColumnHeader(columnHeader, ascending = true)
```

---

## 📘 Excel Data Support

The framework uses `xlsx` library to read test data from Excel files.

- File: `test-data/testData.xlsx`
- Code: `utils/excelUtils.js`

Example usage:

```js
import { readExcelData } from '../utils/excelUtil';
const data = readExcelData('Sheet1')[0];
```

---

## 📄 Sample Test Cases

We’ve covered test cases for:

- ✅ Dropdown selection
- ✅ Radio buttons
- ✅ Check/Uncheck checkboxes
- ✅ Visibility & Enabled checks
- ✅ File Uploads
- ✅ Table Sorting
- ✅ Excel-driven dropdowns