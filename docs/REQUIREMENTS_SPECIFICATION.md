# Software Requirements Specification (SRS)
## Sweet Crumbs Bakery — Online Ordering Website

| | |
|---|---|
| **Document version** | 1.0 |
| **Date** | July 17, 2026 |
| **Project type** | Client-side static website (HTML, CSS, JavaScript) |
| **Status** | Implemented (demo/prototype grade) |

---

## 1. Introduction

### 1.1 Purpose
This document specifies the functional and non-functional requirements for the **Sweet Crumbs Bakery** website — a static, front-end-only web application that allows customers to browse a cake shop's products, learn about the business, find its location, create an account, and place online orders with a choice of delivery or pickup and online or cash payment.

It is intended for:
- Developers maintaining or extending the codebase
- Reviewers/stakeholders evaluating scope and completeness
- Anyone planning a future backend/payment integration

### 1.2 Scope
The system is a **multi-page static website** with no server-side component. All product, account, cart, and order data is generated at runtime and persisted only in the visiting browser's `localStorage`. The site covers:

- Marketing pages (Home, About, Location/Contact)
- Product catalogue and browsing (Menu)
- Shopping cart
- Checkout with delivery/pickup selection and payment method selection
- Customer accounts (sign up, sign in, profile, order history)

Out of scope: real payment processing, server-side order storage, inventory management, admin/back-office tooling, email/SMS notifications, and multi-device data sync.

### 1.3 Definitions
| Term | Meaning |
|---|---|
| **Guest checkout** | Placing an order without a signed-in account |
| **Demo payment** | A card form that validates input but never contacts a real payment processor |
| **Session** | The signed-in state, tracked via `localStorage`, valid only in the current browser |
| **SKU / Product** | An item in the catalogue (cake, cupcake, pastry, or custom order) |

### 1.4 Intended Audience
Small bakery business owners who need a lightweight online storefront without hosting a backend, and developers who may later extend it with a real backend and payment gateway.

---

## 2. Overall Description

### 2.1 Product Perspective
The site is self-contained and deployable as static files to any web host or CDN (e.g. GitHub Pages, Netlify, S3). It has no build step, no server, and no external service dependencies other than:
- Google Fonts (Playfair Display, Poppins) — loaded via CDN
- Unsplash-hosted product/hero images — loaded via CDN, with inline SVG/emoji fallbacks if unavailable
- An embedded Google Maps iframe on the Location page

### 2.2 User Classes
| User class | Description |
|---|---|
| **Guest visitor** | Browses the site, can add to cart and place an order without an account |
| **Registered customer** | Has created an account; benefits from pre-filled checkout details and order history |
| **Bakery owner/operator (future)** | Not currently supported — no admin interface exists today |

### 2.3 Operating Environment
- Any modern desktop or mobile web browser with JavaScript and `localStorage` enabled
- No installation, runtime, or server required
- Responsive layout targets viewports from ~360px (mobile) to desktop widths

### 2.4 Design and Implementation Constraints
- Plain HTML/CSS/JavaScript only — no frameworks, bundlers, or package manager
- All state (products catalogue aside) lives in browser `localStorage`; there is no backend API
- Card payment fields are collected and validated in the browser only; **no data is transmitted, stored server-side, or charged**
- Password hashing is performed client-side (SHA-256 via Web Crypto API where available, with a non-cryptographic fallback hash) — this is explicitly **not** production-grade authentication security

### 2.5 Assumptions and Dependencies
- Users are assumed to accept that account/order data does not persist across browsers or devices, and is lost if browser storage is cleared
- The business's real address, phone number, hours, and product data are placeholders and must be updated before real-world use
- Internet access is assumed for loading fonts, images, and the map embed (the site remains usable without it via fallbacks, minus the map)

---

## 3. Functional Requirements

Requirements are grouped by feature area and given unique IDs for traceability. Each is marked with its implementation status.

### 3.1 Site Navigation & Layout — `FR-NAV`

| ID | Requirement | Status |
|---|---|---|
| FR-NAV-01 | The system shall provide a persistent header with links to Home, Menu, About, Location, Sign In/Account, and Cart on every page. | ✅ Implemented |
| FR-NAV-02 | The system shall display a live item-count badge on the Cart nav link, updated whenever the cart changes. | ✅ Implemented |
| FR-NAV-03 | The system shall collapse navigation into a toggle-controlled mobile menu below a defined breakpoint. | ✅ Implemented |
| FR-NAV-04 | The system shall provide a footer on every page with business contact details, quick links, and social links. | ✅ Implemented |

### 3.2 Home Page — `FR-HOME`

| ID | Requirement | Status |
|---|---|---|
| FR-HOME-01 | The system shall display a hero section with a headline, description, and calls-to-action to the Menu and About pages. | ✅ Implemented |
| FR-HOME-02 | The system shall display a features/highlights strip (e.g. freshness, delivery, custom designs, quality ingredients). | ✅ Implemented |
| FR-HOME-03 | The system shall display a curated set of featured/bestseller products pulled from the catalogue. | ✅ Implemented |
| FR-HOME-04 | The system shall display a call-to-action banner directing users to start an order. | ✅ Implemented |

### 3.3 Product Catalogue & Menu — `FR-PROD`

| ID | Requirement | Status |
|---|---|---|
| FR-PROD-01 | The system shall maintain a catalogue of products, each with an id, name, category, price, unit/serving description, tag, description, and image. | ✅ Implemented (`js/products.js`) |
| FR-PROD-02 | The system shall display the full catalogue on the Menu page as a responsive grid of product cards. | ✅ Implemented |
| FR-PROD-03 | The system shall allow filtering the catalogue by category (All, Cakes, Cupcakes, Pastries, Custom). | ✅ Implemented |
| FR-PROD-04 | Each product card shall display its name, category, description, unit price, and an "Add to cart" action. | ✅ Implemented |
| FR-PROD-05 | The system shall display a fallback image (emoji/SVG) if a product's remote image fails to load. | ✅ Implemented |

### 3.4 Shopping Cart — `FR-CART`

| ID | Requirement | Status |
|---|---|---|
| FR-CART-01 | The system shall allow adding a product to the cart from the Home or Menu page. | ✅ Implemented |
| FR-CART-02 | The system shall persist cart contents in `localStorage` so they survive page navigation and browser refresh. | ✅ Implemented |
| FR-CART-03 | The system shall display all cart line items with image, name, unit price, quantity controls, and line total. | ✅ Implemented |
| FR-CART-04 | The system shall allow incrementing, decrementing, and removing individual cart line items. | ✅ Implemented |
| FR-CART-05 | The system shall display an empty-cart state with a link back to the Menu when the cart has no items. | ✅ Implemented |
| FR-CART-06 | The system shall show a toast notification confirming an item was added to the cart. | ✅ Implemented |

### 3.5 Order Summary & Delivery — `FR-ORD`

| ID | Requirement | Status |
|---|---|---|
| FR-ORD-01 | The system shall calculate and display a live order summary: subtotal, delivery fee, tax, and total. | ✅ Implemented |
| FR-ORD-02 | The system shall apply an 8% tax rate to the subtotal. | ✅ Implemented |
| FR-ORD-03 | The system shall let the customer choose between **Delivery** and **Store Pickup**. | ✅ Implemented |
| FR-ORD-04 | The system shall charge a flat delivery fee ($6.50) for delivery orders under a $60 subtotal, and waive it (free delivery) at or above $60. | ✅ Implemented |
| FR-ORD-05 | The system shall display a "spend $X more for free delivery" hint when applicable. | ✅ Implemented |
| FR-ORD-06 | The system shall collect the customer's name, phone, email, preferred date, and special instructions at checkout. | ✅ Implemented |
| FR-ORD-07 | The system shall collect and require a delivery address (street, city, ZIP) when Delivery is selected, and hide/waive it for Pickup. | ✅ Implemented |

### 3.6 Customer Accounts — `FR-AUTH`

| ID | Requirement | Status |
|---|---|---|
| FR-AUTH-01 | The system shall allow a new user to create an account with name, email, phone (optional), and password. | ✅ Implemented (`signup.html`) |
| FR-AUTH-02 | The system shall reject sign-up if the email is already registered. | ✅ Implemented |
| FR-AUTH-03 | The system shall require passwords to be at least 6 characters and require confirmation entry to match. | ✅ Implemented |
| FR-AUTH-04 | The system shall allow a registered user to sign in with email and password. | ✅ Implemented (`signin.html`) |
| FR-AUTH-05 | The system shall reject sign-in for unknown emails or incorrect passwords with a clear error message. | ✅ Implemented |
| FR-AUTH-06 | The system shall maintain a signed-in session that persists across pages until the user signs out. | ✅ Implemented |
| FR-AUTH-07 | The system shall reflect sign-in state in the navigation bar (e.g. "Sign In" vs. "Hi, `<FirstName>`"). | ✅ Implemented |
| FR-AUTH-08 | The system shall provide an account page showing the user's name, email, and a "Sign Out" action. | ✅ Implemented (`account.html`) |
| FR-AUTH-09 | The system shall redirect unauthenticated users away from the account page to the sign-in page, preserving the intended destination for post-login redirect. | ✅ Implemented |
| FR-AUTH-10 | The system shall redirect already-authenticated users away from the sign-in/sign-up pages. | ✅ Implemented |
| FR-AUTH-11 | The system shall hash passwords before storing them, rather than storing plain text. | ✅ Implemented (client-side hash; see §6 Security Considerations) |

### 3.7 Checkout & Payment — `FR-PAY`

| ID | Requirement | Status |
|---|---|---|
| FR-PAY-01 | The system shall allow the customer to choose a payment method: **Pay Online (card)** or **Cash on Delivery/Pickup**. | ✅ Implemented |
| FR-PAY-02 | When "Pay Online" is selected, the system shall display and require card fields: name on card, card number, expiry, CVC, and billing ZIP. | ✅ Implemented |
| FR-PAY-03 | The system shall auto-format the card number (grouped in 4s) and expiry (`MM/YY`) as the user types, and restrict CVC to numeric input. | ✅ Implemented |
| FR-PAY-04 | The system shall validate that card fields are present and well-formed before allowing the order to be placed. | ✅ Implemented |
| FR-PAY-05 | When "Cash on Delivery/Pickup" is selected, the system shall hide and not require the card fields. | ✅ Implemented |
| FR-PAY-06 | The system shall display a security/demo disclosure near the card form stating no real payment is processed or stored. | ✅ Implemented |
| FR-PAY-07 | Upon successful order placement, the system shall generate a unique order reference (format `SC-######`) and display a confirmation modal. | ✅ Implemented |
| FR-PAY-08 | The confirmation modal shall present a payment-specific message ("Payment Successful!" for card, order total due for cash). | ✅ Implemented |
| FR-PAY-09 | If a signed-in user places an order, the system shall save the order (items, totals, delivery method, payment method, timestamp) to that user's order history. | ✅ Implemented |
| FR-PAY-10 | The system shall allow guest checkout (placing an order without being signed in), while displaying a banner inviting the guest to sign in. | ✅ Implemented |
| FR-PAY-11 | For signed-in users, the system shall pre-fill checkout fields (name, email, phone, address) from the saved profile. | ✅ Implemented |
| FR-PAY-12 | Upon successful order placement, the system shall clear the cart and reset the checkout form. | ✅ Implemented |

### 3.8 Order History — `FR-HIST`

| ID | Requirement | Status |
|---|---|---|
| FR-HIST-01 | The system shall list all past orders for the signed-in user on the account page, most recent first. | ✅ Implemented |
| FR-HIST-02 | Each order history entry shall show the order reference, item summary, date, delivery method, payment/fulfillment status, and total. | ✅ Implemented |
| FR-HIST-03 | The system shall display an empty state with a link to the Menu when a user has no past orders. | ✅ Implemented |

### 3.9 Company Information & Location — `FR-INFO`

| ID | Requirement | Status |
|---|---|---|
| FR-INFO-01 | The system shall provide an About page describing the company's story, values, and key statistics. | ✅ Implemented |
| FR-INFO-02 | The system shall provide a Location/Contact page listing address, phone, email, delivery area, and opening hours. | ✅ Implemented |
| FR-INFO-03 | The Location page shall include an embedded map. | ✅ Implemented |
| FR-INFO-04 | The Location page shall include a contact form (name, email, subject, message) that confirms submission via a toast notification. | ✅ Implemented (client-side only; no message is actually transmitted — see §7) |

---

## 4. Data Requirements

### 4.1 Product entity
| Field | Type | Description |
|---|---|---|
| `id` | string | Unique product identifier |
| `name` | string | Display name |
| `category` | string | One of: `cakes`, `cupcakes`, `pastries`, `custom` |
| `price` | number | Unit price in USD |
| `unit` | string | Serving/packaging description |
| `tag` | string | Optional badge (e.g. "Bestseller") |
| `desc` | string | Short marketing description |
| `image` | string (URL) | Product photo |

### 4.2 User account entity
| Field | Type | Description |
|---|---|---|
| `name` | string | Full name |
| `email` | string | Unique identifier / login |
| `phone` | string | Contact number (optional) |
| `passwordHash` | string | Client-side hashed password |
| `address`, `city`, `zip` | string | Saved delivery details |
| `createdAt` | ISO datetime | Account creation timestamp |

### 4.3 Order entity
| Field | Type | Description |
|---|---|---|
| `ref` | string | Generated order reference (`SC-######`) |
| `email`, `name` | string | Purchaser details |
| `items` | array | `{ id, name, price, qty }` per line item |
| `subtotal`, `delivery`, `tax`, `total` | number | Computed monetary values |
| `deliveryMethod` | string | `delivery` or `pickup` |
| `paymentMethod` | string | `card` or `cash` |
| `placedAt` | ISO datetime | Order timestamp |

### 4.4 Persistence
All entities are persisted client-side using browser `localStorage` under the following keys: `sweetcrumbs_cart`, `sweetcrumbs_users`, `sweetcrumbs_session`, `sweetcrumbs_orders`. There is no server-side database in the current implementation.

---

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Usability | The site shall be usable on both desktop and mobile viewports via responsive layout breakpoints (900px, 640px). |
| NFR-02 | Performance | Pages shall load without a build step or server round-trip beyond static asset/font/image retrieval. |
| NFR-03 | Portability | The site shall run by opening HTML files directly, or from any static file host, with no server-side runtime. |
| NFR-04 | Resilience | Product and hero images shall degrade gracefully to an inline SVG/emoji placeholder if the network image fails to load. |
| NFR-05 | Accessibility | Interactive controls (buttons, form fields) shall have visible labels or `aria-label` attributes where text is not present (e.g. nav toggle, password visibility toggle). |
| NFR-06 | Maintainability | Product data shall be centralized in a single file (`js/products.js`) so catalogue changes do not require editing markup. |
| NFR-07 | Browser compatibility | The site shall function in current versions of major browsers (Chrome, Firefox, Safari, Edge) supporting ES6 JavaScript and `localStorage`. |
| NFR-08 | Data durability (explicit limitation) | Since data is stored only in `localStorage`, the site does **not** guarantee data durability across devices, browsers, or after storage is cleared. This is a known and accepted limitation of the current architecture. |

---

## 6. Security Considerations

This project is a **front-end demo** and must not be treated as production-secure. Known limitations:

1. **No server-side authentication.** Sign-up/sign-in logic runs entirely in the browser; there is no server to enforce access control, rate-limit login attempts, or protect against tampering.
2. **Password hashing is demo-grade.** SHA-256 (via Web Crypto API) is used without salting, and a weak fallback hash is used in non-secure contexts. This does not meet modern password storage standards (e.g. bcrypt/argon2 with per-user salt).
3. **No transport security guarantees beyond the hosting environment.** As a static site, HTTPS depends entirely on how/where it is deployed.
4. **Payment data is not transmitted or stored, by design** — but this also means **no real payment is ever collected**; the card form is a UI simulation only.
5. **Client-side data is user-controlled.** Any user can inspect or modify `localStorage`, including their own order history or account records — this is acceptable for a demo but unacceptable for a real financial system.

**Recommendation for production use:** replace `js/auth.js` with calls to a real authentication backend (e.g. OAuth provider or a server with salted+hashed password storage), and integrate a PCI-compliant payment processor (e.g. Stripe Checkout/Payment Element) rather than collecting raw card numbers in-browser.

---

## 7. Known Limitations & Assumptions

- Contact form submissions are **not** actually sent to any email or backend — the page simply confirms with a toast message.
- Company details (address, phone, email, hours) throughout the site are **placeholder data** and must be replaced with the real business's information before launch.
- There is no admin/back-office capability to manage products, view all orders across users, or update inventory.
- The map embed and product images depend on third-party services (Google Maps, Unsplash) being reachable; the site does not bundle these assets locally.
- No automated test suite is included in this project (not requested in scope).

---

## 8. Traceability Summary

| Feature area | Requirement IDs | Primary files |
|---|---|---|
| Navigation & layout | FR-NAV-01 – 04 | `index.html`, `products.html`, `about.html`, `contact.html`, `order.html`, `signin.html`, `signup.html`, `account.html`, `css/styles.css` |
| Home page | FR-HOME-01 – 04 | `index.html` |
| Catalogue & menu | FR-PROD-01 – 05 | `products.html`, `js/products.js`, `js/app.js` |
| Cart | FR-CART-01 – 06 | `order.html`, `js/app.js` |
| Order summary & delivery | FR-ORD-01 – 07 | `order.html`, `js/app.js` |
| Accounts | FR-AUTH-01 – 11 | `signup.html`, `signin.html`, `account.html`, `js/auth.js` |
| Checkout & payment | FR-PAY-01 – 12 | `order.html`, `js/app.js`, `js/auth.js` |
| Order history | FR-HIST-01 – 03 | `account.html`, `js/auth.js` |
| Company info & location | FR-INFO-01 – 04 | `about.html`, `contact.html` |

---

## 9. Future Enhancements (Not in Current Scope)

1. Real backend with a database for products, accounts, and orders (multi-device persistence)
2. Real payment gateway integration (e.g. Stripe, PayPal) replacing the demo card form
3. Email/SMS order confirmations and delivery status updates
4. Admin dashboard for managing products, prices, and viewing/fulfilling orders
5. Password reset / "forgot password" flow
6. Real-time delivery tracking and estimated time windows
7. Product reviews and ratings

---

*This specification reflects the system as implemented at the time of writing and should be updated alongside future feature changes.*
