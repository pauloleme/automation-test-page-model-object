const BasePage = require("./BasePage");

// Centralized selectors for the login page
const LOGIN_SELECTORS = {
   username: '#user-name',
   password: '#password',
   button: '#login-button',
   error: '[data-test="error-button"]'
};

class LoginPage extends BasePage {
   /**
    * LoginPage constructor
    * @param {import('playwright').Page} page - Playwright page instance
    */
   constructor(page) {
      super(page);
   }

   /**
    * Logs in with the provided username and password
    * @param {string} username - The username to use
    * @param {string} password - The password to use
    */
   async login(username, password) {
      await this.page.fill(LOGIN_SELECTORS.username, username);
      await this.page.fill(LOGIN_SELECTORS.password, password);
      await this.page.click(LOGIN_SELECTORS.button);
   }

   /**
    * Checks if the login button is visible
    * @returns {Promise<boolean>} true if visible, false otherwise
    */
   async isButtonVisible() {
      return await this.isVisible(LOGIN_SELECTORS.button);
   }

   /**
    * Checks if the error message is visible
    * @returns {Promise<boolean>} true if visible, false otherwise
    */
   async isErrorVisible() {
      return await this.isVisible(LOGIN_SELECTORS.error);
   }
}

module.exports = LoginPage;