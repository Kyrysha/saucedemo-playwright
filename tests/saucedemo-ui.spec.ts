import { test, expect} from "@playwright/test";
import { LoginPage } from './loginPage';
import { InventoryPage } from './inventoryPage';
import { CartPage } from './cartPage';
import { CheckoutPage } from './checkoutPage';

test.describe("Saucedemo login and checkout", () => {
 test('full checkout flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  await inventoryPage.sortBy('za');
  await inventoryPage.addToCart('sauce-labs-onesie');
  await inventoryPage.addToCart('test.allthethings()-t-shirt-(red)');
  await expect(inventoryPage.cartBadge()).toHaveText('2');

  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo('Test', 'Testing', '000');
  await checkoutPage.clickContinue();
  await checkoutPage.finish();
  await expect(checkoutPage.completeHeader()).toHaveText('Thank you for your order!');
});
  test('login with wrong password shows error', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(process.env.SAUCE_USER!, 'wrong_password');
  await expect(loginPage.errorMessage()).toBeVisible();
  await expect(loginPage.errorMessage()).toContainText('Username and password do not match');
});

  test('login with no credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.clickLoginButton();
  await expect(loginPage.errorMessage()).toContainText('Username is required');
});
test('locked out user cannot log in', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login('locked_out_user', process.env.SAUCE_PASSWORD!);
  await expect(loginPage.errorMessage()).toContainText('locked out');
});
test('remove item from cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);

  await loginPage.goto();
  await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);
  await inventoryPage.addToCart('sauce-labs-onesie');
  await inventoryPage.openCart();
  await expect(cartPage.cartItems()).toHaveCount(1);
  await cartPage.removeItem('sauce-labs-onesie');
  await expect(cartPage.cartItems()).toHaveCount(0);
});
test('order total is calculated correctly', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(process.env.SAUCE_USER!, process.env.SAUCE_PASSWORD!);
  await inventoryPage.addToCart('sauce-labs-onesie');
  await inventoryPage.addToCart('test.allthethings()-t-shirt-(red)');
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillInfo('Test', 'Testing', '000');
  await checkoutPage.clickContinue();
  await expect(page.locator('[data-test="subtotal-label"]')).toContainText('Item total: $23.98');
});
});
