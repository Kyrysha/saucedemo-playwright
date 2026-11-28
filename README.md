# Saucedemo Playwright Tests

UI and API automation tests written with Playwright + TypeScript.

## What is covered
- UI: login (positive and negative), full checkout flow on saucedemo.com
- API: GET / POST / 404 checks against JSONPlaceholder
- Page Object Model for UI tests
- CI: GitHub Actions runs tests on every push

## Run locally
npm install
npx playwright install
npx playwright test