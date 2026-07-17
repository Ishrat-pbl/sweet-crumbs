# 🎂 Sweet Crumbs Bakery

A responsive static website for a cake shop, built with plain **HTML, CSS, and JavaScript** — no frameworks or build step required.

## Features

- **Home** — hero, highlights, and featured bestsellers
- **Menu** (`products.html`) — 12 products across cakes, cupcakes, pastries and custom orders, with category filters and pricing
- **About** (`about.html`) — company story, stats and values
- **Location** (`contact.html`) — address, opening hours, map embed and a contact form
- **Cart & Checkout** (`order.html`) — online ordering with:
  - Add-to-cart with a live cart badge (persists via `localStorage`)
  - Delivery vs. store pickup selection
  - Live order summary: subtotal, delivery fee, 8% tax, total
  - Free delivery on orders over $60
  - Order confirmation with a generated reference number

## Project structure

```
.
├── index.html        # Home
├── products.html     # Menu + pricing
├── about.html        # Company details
├── contact.html      # Location & contact
├── order.html        # Cart + checkout
├── css/
│   └── styles.css    # All styling
└── js/
    ├── products.js   # Product catalogue data
    └── app.js        # Cart, filtering & checkout logic
```

## Running it

No server needed — just open `index.html` in any modern browser.

To edit products or prices, update the `PRODUCTS` array in `js/products.js`.

> Note: the checkout is a front-end demo — no payment is processed and orders are not sent anywhere.
