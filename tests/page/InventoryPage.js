const BasePage = require('./BasePage');

// Centralized selectors for the inventory page
const INVENTORY_SELECTORS = {
    title: '.title',
    item: '.inventory_item',
    username: '#user-name',
    password: '#password'
};

class InventoryPage extends BasePage {
    /**
     * InventoryPage constructor
     * @param {import('playwright').Page} page - Playwright page instance
     */
    constructor(page){
        super(page);
    }

    /**
     * Checks if the inventory title is visible
     * @returns {Promise<boolean>} true if visible, false otherwise
     */
    /**
     * Checks if the inventory title is visible
     * @returns {Promise<boolean>} true if visible, false otherwise
     */
    async isTitleVisible() {
    return await this.isVisible(INVENTORY_SELECTORS.title);
    }

    /**
     * Gets the inventory title text
     * @returns {Promise<string>} The inventory title text
     */
    async getTitleText() {
        return await this.page.textContent(INVENTORY_SELECTORS.title);
    }

    /**
     * Gets all inventory items
     * @returns {Promise<Array>} List of inventory item elements
     */
    async getItems() {
        return await this.page.$$(INVENTORY_SELECTORS.item);
    }

    /**
     * Fills the username input with the provided value
     * @param {string} username - The username to fill
     */
    async fillUserName(username){
        await this.page.fill(INVENTORY_SELECTORS.username, username);
    }

    async fillPassword(password){
        await this.page.fill(INVENTORY_SELECTORS.password, password);
    }
    // Example usage of userData in a test file:
    // const userData = require('../data/userData');
    // await inventoryPage.fillUserName(userData.validUser.username);
    
}

module.exports = InventoryPage;