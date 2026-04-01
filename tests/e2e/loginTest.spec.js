const {test, expect} = require('@playwright/test');
const LoginPage = require('../page/LoginPage');
const { BASE_URL } = require('../config/config');
const InventoryPage = require('../page/InventoryPage');


const userData = require('../data/userData');

test.describe('Login Tests', () => {
    let loginPage;  

    test.beforeEach(async ({page}) => {
        loginPage = new LoginPage(page);
        await loginPage.goTo(BASE_URL);
    });

    test('should login with valid credentials', async () => {
        await loginPage.login(userData.validUser.username, userData.validUser.password);
        await loginPage.waitForLoad();
        const inventoryPage = new InventoryPage(loginPage.page);
        const isInventoryTitleVisible = await inventoryPage.isTitleVisible();
        expect(isInventoryTitleVisible).toBeTruthy();
    });

    test('should not login with locked out user', async () => {
        await loginPage.login(userData.lockedOutUser.username, userData.lockedOutUser.password);
        const isErrorMessageVisible = await loginPage.isErrorVisible();
        expect(isErrorMessageVisible).toBeTruthy();
    });
    
    test('should not login with problem user', async () => {
        await loginPage.login(userData.problemUser.username, userData.problemUser.password);
        const inventoryPage = new InventoryPage(loginPage.page);
        const isInventoryTitleVisible = await inventoryPage.isTitleVisible();
        expect(isInventoryTitleVisible).toBeTruthy();
    });

    test('should not login with performance glitch user', async () => {
        await loginPage.login(userData.performanceGlitchUser.username, userData.performanceGlitchUser.password);
        const inventoryPage = new InventoryPage(loginPage.page);
        const isInventoryTitleVisible = await inventoryPage.isTitleVisible();
        expect(isInventoryTitleVisible).toBeTruthy();
    });

});

