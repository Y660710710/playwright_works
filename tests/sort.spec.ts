import { expect, test } from '@playwright/test';

test('sort products', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').click();
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').click();
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    const firstProductPrice = page.locator('.inventory_item_price').first();
    await expect(firstProductPrice).toHaveText('$7.99');

});