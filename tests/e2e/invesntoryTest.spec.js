const {test, expect} = require('@playwright/test');
const InventoryPage = require('../page/InventoryPage');
const LoginPage = require('../page/LoginPage');
const userData = require('../data/userData');
const { BASE_URL } = require('../config/config');

test.describe('Inventory Tests', () => {
    let inventoryPage;
        let loginPage;  


    test.beforeEach(async ({page}) => {
        inventoryPage = new InventoryPage(page);
        await inventoryPage.goTo(BASE_URL);
        loginPage = new LoginPage(page);
        await loginPage.goTo(BASE_URL);
    });

    test('should display inventory title', async () => {
        await loginPage.login(userData.validUser.username, userData.validUser.password);
        await loginPage.waitForLoad();
        const isInventoryTitleVisible = await inventoryPage.isTitleVisible();
        expect(isInventoryTitleVisible).toBeTruthy();
    });

    test('should have correct inventory title text', async () => {
        await loginPage.login(userData.validUser.username, userData.validUser.password);
        await loginPage.waitForLoad();
       const inventoryTitleText = await inventoryPage.getTitleText();
expect(inventoryTitleText).toBe('Products');
    });

    test('should display inventory items', async () => {
        await loginPage.login(userData.validUser.username, userData.validUser.password);
        await loginPage.waitForLoad();
        const inventoryItems = await inventoryPage.getTitleText();
        expect(inventoryItems.length).toBeGreaterThan(0);
    });
});

