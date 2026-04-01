// Wait helpers for Playwright tests

/**
 * Waits for an element containing specific text to appear
 * @param {import('playwright').Page} page - Playwright page instance
 * @param {string} selector - Selector for the element
 * @param {string} text - Text to wait for
 */
async function waitForText(page, selector, text) {
  await page.waitForFunction(
    (selector, text) => {
      const el = document.querySelector(selector);
      return el && el.textContent.includes(text);
    },
    selector, text
  );
}

module.exports = { waitForText };
