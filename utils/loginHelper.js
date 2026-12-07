const { expect } = require('@playwright/test');

// Reusable login function
async function login(
    page,
    username = 'standard_user',
    password = 'secret_sauce'
) {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]')
        .fill(username);

    await page.locator('[data-test="password"]')
        .fill(password);

    await page.locator('[data-test="login-button"]')
        .click();

    await expect(page).toHaveURL(/inventory\.html$/);
}

// Export the login function
module.exports = { login };