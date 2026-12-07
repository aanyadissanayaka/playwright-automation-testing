
const { test, expect } = require('@playwright/test');
const { login } = require('../utils/loginHelper');

test.describe('SauceDemo - Product Functionality', () => {

    test.beforeEach(async ({ page }) => {
        await login(page);
        await expect(page).toHaveURL(/inventory\.html/);
        await expect(
            page.locator('[data-test="inventory-list"]')
        ).toBeVisible();
    });


    // AT-012: Verify product inventory is displayed
    test('AT-012 - Verify product inventory is displayed', async ({ page }) => {

        const products = page.locator('[data-test="inventory-item"]');

        await expect(products).toHaveCount(6);

        for (const product of await products.all()) {

            await expect(
                product.locator('[data-test="inventory-item-name"]')
            ).not.toBeEmpty();

            await expect(
                product.locator('[data-test="inventory-item-price"]')
            ).toHaveText(/^\$\d+\.\d{2}$/);
        }
    });


    // AT-013: Sort products by name (A to Z)
    test('AT-013 - Sort products by name A to Z', async ({ page }) => {

        const sort = page.locator('[data-test="product-sort-container"]');
        const names = page.locator('[data-test="inventory-item-name"]');

        const originalNames = await names.allTextContents();
        const expectedNames = [...originalNames].sort();

        await sort.selectOption('az');

        await expect(sort).toHaveValue('az');
        await expect(names).toHaveText(expectedNames);
    });


    // AT-014: Sort products by name (Z to A)
    test('AT-014 - Sort products by name Z to A', async ({ page }) => {

        const sort = page.locator('[data-test="product-sort-container"]');
        const names = page.locator('[data-test="inventory-item-name"]');

        const originalNames = await names.allTextContents();
        const expectedNames = [...originalNames].sort().reverse();

        await sort.selectOption('za');

        await expect(sort).toHaveValue('za');
        await expect(names).toHaveText(expectedNames);
    });


    // AT-015: Sort products by price (Low to High)
    test('AT-015 - Sort products by price Low to High', async ({ page }) => {

        const sort = page.locator('[data-test="product-sort-container"]');
        const prices = page.locator('[data-test="inventory-item-price"]');

        const originalPrices = await prices.allTextContents();

        const expectedPrices = [...originalPrices].sort(
            (a, b) => Number(a.replace('$', '')) -
                      Number(b.replace('$', ''))
        );

        await sort.selectOption('lohi');

        await expect(sort).toHaveValue('lohi');
        await expect(prices).toHaveText(expectedPrices);
    });


    // AT-016: Sort products by price (High to Low)
    test('AT-016 - Sort products by price High to Low', async ({ page }) => {

        const sort = page.locator('[data-test="product-sort-container"]');
        const prices = page.locator('[data-test="inventory-item-price"]');

        const originalPrices = await prices.allTextContents();

        const expectedPrices = [...originalPrices].sort(
            (a, b) => Number(b.replace('$', '')) -
                      Number(a.replace('$', ''))
        );

        await sort.selectOption('hilo');

        await expect(sort).toHaveValue('hilo');
        await expect(prices).toHaveText(expectedPrices);
    });

});
