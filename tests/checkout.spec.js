
const { test, expect } = require('@playwright/test');
const { login } = require('../utils/loginHelper');

test.describe('SauceDemo - Checkout Functionality', () => {

    // Prepare the cart before each test
    test.beforeEach(async ({ page }) => {

        await login(page);

        await expect(page).toHaveURL(/inventory\.html/);

        await page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        ).click();

        await page.locator(
            '[data-test="shopping-cart-link"]'
        ).click();

        await expect(page).toHaveURL(/cart\.html/);

        await expect(
            page.locator('[data-test="cart-list"]')
        ).toBeVisible();

        await page.locator('[data-test="checkout"]').click();

        await expect(page).toHaveURL(/checkout-step-one\.html/);

        await expect(
            page.locator('[data-test="firstName"]')
        ).toBeVisible();
    });


    // AT-017: Complete checkout with valid information
    test('AT-017 - Complete checkout with valid information', async ({ page }) => {

        await page.locator('[data-test="firstName"]').fill('Test');

        await page.locator('[data-test="lastName"]').fill('User');

        await page.locator('[data-test="postalCode"]').fill('11500');

        await page.locator('[data-test="continue"]').click();

        await expect(page).toHaveURL(/checkout-step-two\.html/);

        const cart = page.locator('[data-test="cart-list"]');

        await expect(cart).toBeVisible();

        await expect(
            cart.locator('[data-test="inventory-item-name"]')
        ).toHaveText('Sauce Labs Backpack');

        await page.locator('[data-test="finish"]').click();

        await expect(page).toHaveURL(/checkout-complete\.html/);

        await expect(
            page.locator('[data-test="complete-header"]')
        ).toHaveText('Thank you for your order!');

        await expect(
            page.locator('[data-test="shopping-cart-badge"]')
        ).toHaveCount(0);
    });


    // AT-018: Checkout with missing first name
    test('AT-018 - Checkout with missing first name', async ({ page }) => {

        await page.locator('[data-test="lastName"]').fill('User');

        await page.locator('[data-test="postalCode"]').fill('11500');

        await page.locator('[data-test="continue"]').click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText('Error: First Name is required');

        await expect(page).toHaveURL(/checkout-step-one\.html/);
    });


    // AT-019: Checkout with missing last name
    test('AT-019 - Checkout with missing last name', async ({ page }) => {

        await page.locator('[data-test="firstName"]').fill('Test');

        await page.locator('[data-test="postalCode"]').fill('11500');

        await page.locator('[data-test="continue"]').click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText('Error: Last Name is required');

        await expect(page).toHaveURL(/checkout-step-one\.html/);
    });


    // AT-020: Checkout with missing postal code
    test('AT-020 - Checkout with missing postal code', async ({ page }) => {

        await page.locator('[data-test="firstName"]').fill('Test');

        await page.locator('[data-test="lastName"]').fill('User');

        await page.locator('[data-test="continue"]').click();

        await expect(
            page.locator('[data-test="error"]')
        ).toHaveText('Error: Postal Code is required');

        await expect(page).toHaveURL(/checkout-step-one\.html/);
    });


    // AT-021: Cancel checkout
    test('AT-021 - Cancel checkout', async ({ page }) => {

        await page.locator('[data-test="cancel"]').click();

        await expect(page).toHaveURL(/cart\.html/);

        const cart = page.locator('[data-test="cart-list"]');

        await expect(cart).toBeVisible();

        await expect(
            cart.locator('[data-test="inventory-item-name"]')
        ).toHaveText('Sauce Labs Backpack');

        await expect(
            page.locator('[data-test="shopping-cart-badge"]')
        ).toHaveText('1');
    });

});
