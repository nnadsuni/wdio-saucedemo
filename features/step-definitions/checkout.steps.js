import { When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { inventoryPage } from '../../pages/InventoryPage.js';
import { checkoutPage } from '../../pages/CheckoutPage.js';

const sum = (prices) => prices.reduce((total, price) => total + price, 0);

When('I add these products to the cart:', async (table) => {
  const products = table.hashes();
  for (const { name } of products) {
    await inventoryPage.add(name);
  }
  await expect(inventoryPage.cartBadge).toHaveText(String(products.length));
  await inventoryPage.cartLink.click();
});

When('I check out as {string} {string} with postal code {string}', async (first, last, postalCode) => {
  await checkoutPage.fillBuyer(first, last, postalCode);
});

Then('the item total should equal the sum of the listed prices', async () => {
  await expect(checkoutPage.itemTotal).toBeDisplayed();
  const prices = await checkoutPage.prices();
  expect(prices.length).toBeGreaterThan(0);
  expect(await checkoutPage.total()).toBe(sum(prices));
});

When('I finish the order', async () => {
  await checkoutPage.finish.click();
});

Then('I should see the confirmation {string}', async (message) => {
  await expect(checkoutPage.confirmation).toHaveText(message);
});

When('I sort the products by {string}', async (option) => {
  await inventoryPage.sort.selectByVisibleText(option);
});

Then('the prices should be in ascending order', async () => {
  const prices = await inventoryPage.prices();
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
});
