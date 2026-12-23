import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect } from '@wdio/globals';
import { loginPage } from '../../pages/LoginPage.js';
import { inventoryPage } from '../../pages/InventoryPage.js';

Given('I am on the login page', async () => {
  await loginPage.open();
});

// Also matches the "And I log in as" line in checkout.feature.
When('I log in as {string}', async (user) => {
  await loginPage.login(user);
});

Then('I should see the product list', async () => {
  await expect(inventoryPage.title).toHaveText('Products');
});

Then('I should see the error {string}', async (message) => {
  await expect(loginPage.error).toHaveText(expect.stringContaining(message));
});
