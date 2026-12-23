import { toPrice } from './price.js';

class CheckoutPage {
  get checkout() { return $('[data-test="checkout"]'); }
  get firstName() { return $('[data-test="firstName"]'); }
  get lastName() { return $('[data-test="lastName"]'); }
  get postalCode() { return $('[data-test="postalCode"]'); }
  get next() { return $('[data-test="continue"]'); }
  get finish() { return $('[data-test="finish"]'); }
  get itemTotal() { return $('[data-test="subtotal-label"]'); }
  get priceLabels() { return $$('[data-test="inventory-item-price"]'); }
  get confirmation() { return $('[data-test="complete-header"]'); }

  async fillBuyer(first, last, postalCode) {
    await this.checkout.click();
    await this.firstName.setValue(first);
    await this.lastName.setValue(last);
    await this.postalCode.setValue(postalCode);
    await this.next.click();
  }

  async prices() {
    return this.priceLabels.map(async (label) => toPrice(await label.getText()));
  }

  async total() {
    return toPrice(await this.itemTotal.getText());
  }
}

export const checkoutPage = new CheckoutPage();
