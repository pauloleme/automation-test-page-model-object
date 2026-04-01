# Playwright Page Object Model Study

## Project Overview
This project demonstrates the use of the Page Object Model (POM) pattern for end-to-end testing with Playwright. The goal is a maintainable, scalable, and readable test architecture, separating page interactions from test logic and centralizing helpers and configuration.

## Structure
```
project-root/
├── tests/
│   ├── config/              # Centralized configuration (e.g., BASE_URL)
│   │   └── config.js
│   ├── data/                # Test data (user credentials, etc.)
│   │   └── userData.js
│   ├── e2e/                 # Test specifications
│   │   ├── loginTest.spec.js
│   │   └── invesntoryTest.spec.js
│   ├── page/                # Page Object classes
│   │   ├── BasePage.js
│   │   ├── InventoryPage.js
│   │   └── LoginPage.js
│   └── utils/               # Utility/helper functions
│       ├── waitHelpers.js
│       └── assertHelpers.js
├── playwright.config.js     # Playwright configuration
├── package.json             # Project dependencies and scripts
└── README.md                # Project documentation
```

## Installation
1. Clone the repository:
	```sh
	git clone <repo-url>
	cd automation-test-page-model-object
	```
2. Install dependencies:
	```sh
	npm install
	```
3. Run tests:
	```sh
	npx playwright test
	```

## Requirements
- Node.js (v18 or higher recommended)
- npm
- Playwright (installed via npm)

## Project Concept
This project is a study of the Page Object Model (POM) applied to Playwright tests. The POM pattern helps to:
- Encapsulate page selectors and actions in dedicated classes
- Reuse code and reduce duplication
- Make tests easier to read and maintain
- Centralize configuration and helpers for consistency

## Final Architecture
- **Page Objects**: All selectors and page actions are encapsulated in classes under `tests/page/`. Each page (e.g., Login, Inventory) has its own class, with clear and consistent method names.
- **Test Data**: User credentials and other test data são centralizados em `tests/data/userData.js`.
- **Test Specs**: Test logic is separated from page details, using the Page Objects for all interactions.
- **Utils**: Utility functions for waits and assertions are in `tests/utils/`, e.g., `waitHelpers.js` and `assertHelpers.js`.
- **Config**: URLs and other settings are centralized in `tests/config/config.js`.
- **Documentation & Comments**: All Page Object methods are documented with JSDoc for clarity.

## Example: Using Helpers in a Test
```js
const { waitForText } = require('../utils/waitHelpers');
const { expectTextToMatch } = require('../utils/assertHelpers');

test('should wait for welcome message', async ({ page }) => {
  await waitForText(page, '.welcome', 'Hello');
  const text = await page.textContent('.welcome');
  expectTextToMatch(text, 'Hello');
});
```

## How to Extend
- Add new Page Objects in `tests/page/` for new pages.
- Add new test specs in `tests/e2e/`.
- Add or update test data in `tests/data/`.
- Add utility functions in `tests/utils/`.
- Update configuration in `tests/config/config.js`.

---

Feel free to use and adapt this structure for your own Playwright POM studies!