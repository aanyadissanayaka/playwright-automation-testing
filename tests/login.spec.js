const { test, expect } = require('@playwright/test');

const BASE_URL = 'https://www.saucedemo.com/';

test.describe('SauceDemo - Login Functionality', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
    });

    // AT-001: Successful login
    test('AT-001 - Login with valid credentials', async ({ page }) => {

        await page.locator('[data-test="username"]')
            .fill('standard_user');

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(page).toHaveURL(/inventory\.html$/);

        await expect(
            page.locator('[data-test="title"]')
        ).toHaveText('Products');
    });


    // AT-002: Invalid login
    test('AT-002 - Login with invalid credentials', async ({ page }) => {

        await page.locator('[data-test="username"]')
            .fill('wrong_user');

        await page.locator('[data-test="password"]')
            .fill('wrong_password');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText(
            'Epic sadface: Username and password do not match any user in this service'
        );

        await expect(page).toHaveURL(BASE_URL);
    });


    // AT-004: Empty username
    test('AT-004 - Login with empty username', async ({ page }) => {

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText('Epic sadface: Username is required');

        await expect(page).toHaveURL(BASE_URL);
    });


    // AT-005: Empty password
    test('AT-005 - Login with empty password', async ({ page }) => {

        await page.locator('[data-test="username"]')
            .fill('standard_user');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText('Epic sadface: Password is required');

        await expect(page).toHaveURL(BASE_URL);
    });


    // AT-006: Locked-out user
    test('AT-006 - Login with locked-out user', async ({ page }) => {

        await page.locator('[data-test="username"]')
            .fill('locked_out_user');

        await page.locator('[data-test="password"]')
            .fill('secret_sauce');

        await page.locator('[data-test="login-button"]')
            .click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText(
            'Epic sadface: Sorry, this user has been locked out.'
        );

        await expect(page).toHaveURL(BASE_URL);
    });


    // AT-008: Unauthorized access
    test('AT-008 - Access inventory without login', async ({ page }) => {

        await page.goto(`${BASE_URL}inventory.html`);

        await expect(page).toHaveURL(BASE_URL);

        await expect(
            page.locator('[data-test="error"]')
        ).toContainText(
            "You can only access '/inventory.html' when you are logged in."
        );
    });

});