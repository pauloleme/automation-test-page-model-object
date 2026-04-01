const { BASE_URL } = require('../config/config');

class BasePage {
    /**
     * BasePage constructor
     * @param {import('playwright').Page} page - Playwright page instance
     */
    constructor(page) {
        this.page = page;
    }

    /**
     * Navigates to the given path
     * @param {string} [path='/'] - Path to navigate to
     */
    /**
     * Navigates to the given path, using BASE_URL as default
     * @param {string} [path=BASE_URL] - Path or URL to navigate to
     */
    async goTo(path = BASE_URL) {
        await this.page.goto(path);
    }

    /**
     * Waits for the page to finish loading
     */
    async waitForLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    /**
     * Checks if an element is visible
     * @param {string} selector - Selector for the element
     * @returns {Promise<boolean>} true if visible, false otherwise
     */
    async isVisible(selector) {
        return await this.page.isVisible(selector);
    }
}

module.exports = BasePage;