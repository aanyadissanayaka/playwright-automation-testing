
const { test, expect } = require('@playwright/test');
const { login } = require('../utils/loginHelper');

test.describe('SauceDemo - Shopping Cart Functionality', () => {

    // Login before each test
    test.beforeEach(async ({ page }) => {
        await login(page);
    });


    // AT-003: Add a product to the cart
    test('AT-003 - Add a product to the cart', async ({ page }) => {

        await page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        ).click();

        await expect(
            page.locator('[data-test="shopping-cart-badge"]')
        ).toHaveText('1');

        await expect(
            page.locator('[data-test="remove-sauce-labs-backpack"]')
        ).toBeVisible();
    });


    // AT-009: Remove a product from the cart
    test('AT-009 - Remove a product from the cart', async ({ page }) => {

        await page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        ).click();

        await page.locator(
            '[data-test="shopping-cart-link"]'
        ).click();

        await expect(page).toHaveURL(/cart\.html/);

        const cart = page.locator('[data-test="cart-list"]');

        await expect(cart).toBeVisible();

        await cart.locator(
            '[data-test="remove-sauce-labs-backpack"]'
        ).click();

        await expect(
            page.locator('[data-test="shopping-cart-badge"]')
        ).toHaveCount(0);

        await expect(
            cart.locator('[data-test="inventory-item"]')
        ).toHaveCount(0);
    });


    // AT-010: Add multiple products
    test('AT-010 - Add multiple products to the cart', async ({ page }) => {

        await page.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        ).click();

        await page.locator(
            '[data-test="add-to-cart-sauce-labs-bike-light"]'
        ).click();

        await expect(
            page.locator('[data-test="shopping-cart-badge"]')
        ).toHaveText('2');

        await page.locator(
            '[data-test="shopping-cart-link"]'
        ).click();

        await expect(page).toHaveURL(/cart\.html/);

        const cart = page.locator('[data-test="cart-list"]');

        await expect(cart).toBeVisible();

        await expect(
            cart.locator('[data-test="inventory-item"]')
        ).toHaveCount(2);
    });


    // AT-011: Verify product details in the cart
    test('AT-011 - Verify product details in the cart', async ({ page }) => {

        const product = page.locator(
            '[data-test="inventory-item"]'
        ).filter({ hasText: 'Sauce Labs Backpack' });

        const productName = await product.locator(
            '[data-test="inventory-item-name"]'
        ).innerText();

        const productPrice = await product.locator(
            '[data-test="inventory-item-price"]'
        ).innerText();

        const productDescription = await product.locator(
            '[data-test="inventory-item-desc"]'
        ).innerText();

        await product.locator(
            '[data-test="add-to-cart-sauce-labs-backpack"]'
        ).click();

        await page.locator(
            '[data-test="shopping-cart-link"]'
        ).click();

        await expect(page).toHaveURL(/cart\.html/);

        const cart = page.locator('[data-test="cart-list"]');

        await expect(cart).toBeVisible();

        const cartItem = cart.locator(
            '[data-test="inventory-item"]'
        );

        await expect(cartItem).toHaveCount(1);

        await expect(
            cartItem.locator('[data-test="inventory-item-name"]')
        ).toHaveText(productName);

        await expect(
            cartItem.locator('[data-test="inventory-item-price"]')
        ).toHaveText(productPrice);

        await expect(
            cartItem.locator('[data-test="inventory-item-desc"]')
        ).toHaveText(productDescription);

        await expect(
            cartItem.locator('[data-test="item-quantity"]')
        ).toHaveText('1');
    });

});
