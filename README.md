# WebdriverIO + Cucumber demo

[![ci](https://github.com/nnadsuni/wdio-saucedemo/actions/workflows/ci.yml/badge.svg)](https://github.com/nnadsuni/wdio-saucedemo/actions/workflows/ci.yml)

UI tests for [Sauce Demo](https://www.saucedemo.com), a public practice shop.

## Run

Needs Node 20+ and Chrome.

```sh
npm ci
npm test              # headless
npm run test:headed
```

## What it covers

| Feature | Scenarios |
|---|---|
| Login | a standard user gets in, a locked out user is told why |
| Checkout | the item total matches the listed prices, sorting by price |

## Choices

- Gherkin says what, page objects say how, `Then` steps check the result.
- `data-test` selectors, so styling changes do not break tests.
- No `browser.pause()`: assertions retry until the page is ready.
- Money is compared in cents, so sums are exact.
- Every scenario starts from the login page and depends on no other.
