import { toPrice } from './price.js';

class InventoryPage {
  get title() { return $('[data-test="title"]'); }
  get sort() { return $('[data-test="product-sort-container"]'); }
  get cartLink() { return $('[data-test="shopping-cart-link"]'); }
  get cartBadge() { return $('[data-test="shopping-cart-badge"]'); }
  get priceLabels() { return $$('[data-test="inventory-item-price"]'); }

  // Sauce Demo derives the button id from the product name.
  async add(name) {
    const slug = name.toLowerCase().replaceAll(' ', '-');
    await $(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async prices() {
    return this.priceLabels.map(async (label) => toPrice(await label.getText()));
  }
}

export const inventoryPage = new InventoryPage();
