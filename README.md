# 🎂 Sweet Crumbs Bakery

A responsive static website for a cake shop, built with plain **HTML, CSS, and JavaScript** — no frameworks or build step required.

📋 See [docs/REQUIREMENTS_SPECIFICATION.md](docs/REQUIREMENTS_SPECIFICATION.md) for the full requirements specification (functional requirements, data model, non-functional requirements, and known limitations).

## Features

- **Home** — hero, highlights, and featured bestsellers
- **Menu** (`products.html`) — 12 products across cakes, cupcakes, pastries and custom orders, with category filters and pricing
- **About** (`about.html`) — company story, stats and values
- **Location** (`contact.html`) — address, opening hours, map embed and a contact form
- **Accounts** — sign up (`signup.html`), sign in (`signin.html`), and a profile/order-history page (`account.html`)
- **Cart & Checkout** (`order.html`) — online ordering with:
  - Add-to-cart with a live cart badge (persists via `localStorage`)
  - Delivery vs. store pickup selection
  - Live order summary: subtotal, delivery fee, 8% tax, total
  - Free delivery on orders over $60
  - **Online payment (demo)** — pay by card or choose Cash on Delivery/Pickup
  - Signed-in users get their details pre-filled and every order is saved to their account's order history
  - Order confirmation with a generated reference number

## Accounts & payment (important notes)

This is a **front-end only demo** — there is no backend server or database.

- Accounts, sessions, and orders are stored **only in the current browser** via `localStorage` (see `js/auth.js`).
- Passwords are hashed client-side (SHA-256 where available) before being stored, but this is **not** a substitute for real authentication — never reuse a real password here.
- The "Pay Online" card form does **not** process any real payment. No card data is sent anywhere or persisted — it exists only to demonstrate the checkout flow. Choosing "Cash on Delivery/Pickup" skips the card form entirely.
- To wire this up to a real backend, you'd replace `js/auth.js` with real API calls and integrate a payment processor (e.g. Stripe Checkout) in `order.html` / `js/app.js`.

## Project structure

```
.
├── index.html        # Home
├── products.html     # Menu + pricing
├── about.html        # Company details
├── contact.html      # Location & contact
├── signup.html        # Create account
├── signin.html        # Sign in
├── account.html        # Profile + order history
├── order.html         # Cart + checkout (delivery/pickup + online payment)
├── css/
│   └── styles.css    # All styling
└── js/
    ├── products.js   # Product catalogue data
    ├── auth.js       # Demo sign up / sign in / session / order history
    └── app.js        # Cart, filtering & checkout logic
```

## Running it

No server needed — just open `index.html` in any modern browser.

To edit products or prices, update the `PRODUCTS` array in `js/products.js`.

> Note: the checkout is a front-end demo — no real payment is processed and orders are not sent anywhere off your device.
