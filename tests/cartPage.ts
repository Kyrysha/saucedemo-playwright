import { Page } from '@playwright/test';

export class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }

  async removeItem(productId: string) {
    await this.page.locator(`[data-test="remove-${productId}"]`).click();
  }

  cartItems() {
    return this.page.locator('.cart_item');
  }
}