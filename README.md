# Saucedemo Playwright Tests

![Playwright Tests](https://github.com/Kyrysha/saucedemo-playwright/actions/workflows/playwright.yml/badge.svg)

UI and API test automation with Playwright and TypeScript.

## What is covered

**UI** ([saucedemo.com](https://www.saucedemo.com), 6 tests x 3 browsers)
- Full checkout flow: login, sort, add to cart, checkout, order confirmation
- Login with wrong password, empty credentials and a locked out user
- Remove item from cart
- Order total calculation

**API** ([JSONPlaceholder](https://jsonplaceholder.typicode.com), 4 tests)
- GET, POST and a negative 404 case
- Response status and field value checks

## Project structure

- `tests/*Page.ts` are Page Objects (login, inventory, cart, checkout)
- `tests/saucedemo-ui.spec.ts` holds UI scenarios
- `tests/api.spec.ts` holds API scenarios
- `playwright.config.ts` runs API tests once and UI tests in Chromium, Firefox and WebKit

## CI

GitHub Actions runs all 22 tests on every push. Credentials are passed through repository secrets.

## Run locally

```bash
npm install
npx playwright install
cp .env.example .env   # then fill in SAUCE_USER and SAUCE_PASSWORD
npx playwright test
```

Demo credentials are listed on the saucedemo.com login page.