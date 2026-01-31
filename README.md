# Playwright Automation – Swift Translator UI Tests

This repository contains automated end‑to‑end UI tests built with **Playwright** and **JavaScript**. The project is designed to validate core user flows and UI behavior reliably across modern browsers.

---

##  Tech Stack

* **Node.js** 
* **Playwright** 
* **JavaScript** 

---

##  Project Structure

```text
.
├── tests/                 # All Playwright test scripts
├── playwright.config.js   # Playwright configuration
├── playwright-report/     # HTML test execution reports
├── test-results/          # Screenshots, traces, and other artifacts
└── README.md              # Project documentation
```

---

##  Installation & Setup

### 1. Clone the repository

```
https://github.com/Mihan-M/playwright-automation-swifttranslator
```

### 2. Install dependencies

```
npm install
```

## 3. Running Tests

Run all Playwright tests using:

```
npx playwright test
```

You can also run tests in headed mode:

```
npx playwright test --headed

---

## Test Artifacts

* **Screenshots & traces** are stored in the `test-results/` directory
* **HTML reports** are generated in the `playwright-report/` directory

---

##  Prerequisites

* Node.js (v16 or later recommended)
* npm (comes with Node.js)

---

##  Notes

* Make sure browsers are installed before running tests:

```bash
npx playwright install

---

## Contributing

Contributions are welcome. Feel free to open issues or submit pull requests to improve test coverage or project structure.

---

## 📄 License

This project is open‑source and available under the MIT License.
