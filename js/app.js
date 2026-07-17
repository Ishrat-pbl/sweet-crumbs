/* ===============================
   Sweet Crumbs Bakery - App logic
   Handles: cart state, rendering,
   product listing, order flow.
   =============================== */

const CART_KEY = "sweetcrumbs_cart";
const DELIVERY_FEE = 6.5;
const FREE_DELIVERY_THRESHOLD = 60;
const TAX_RATE = 0.08;

/* ---------- Utilities ---------- */
const money = (n) => "$" + n.toFixed(2);

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

/* ---------- Cart state (localStorage) ---------- */
function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
}

function cartItemCount() {
  const cart = loadCart();
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartSubtotal() {
  const cart = loadCart();
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = getProduct(id);
    return sum + (p ? p.price * qty : 0);
  }, 0);
}

function addToCart(id, qty = 1) {
  const cart = loadCart();
  cart[id] = (cart[id] || 0) + qty;
  saveCart(cart);
  const p = getProduct(id);
  showToast(`${p ? p.name : "Item"} added to cart 🎂`);
}

function setQty(id, qty) {
  const cart = loadCart();
  if (qty <= 0) {
    delete cart[id];
  } else {
    cart[id] = qty;
  }
  saveCart(cart);
}

function removeFromCart(id) {
  const cart = loadCart();
  delete cart[id];
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartCount();
}

/* ---------- Cart count badge ---------- */
function updateCartCount() {
  const count = cartItemCount();
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "inline-block" : "none";
  });
}

/* ---------- Toast ---------- */
let toastTimer;
function showToast(message) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

/* ---------- Mobile nav ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => links.classList.toggle("open"));
  }
}

/* ---------- Product card markup ---------- */
function productCardHTML(p) {
  return `
    <article class="product-card" data-category="${p.category}">
      <div class="product-image">
        <img src="${p.image}" alt="${p.name}" loading="lazy"
             onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23fde5ec%22/><text x=%2250%25%22 y=%2250%25%22 font-size=%2224%22 fill=%22%23e5527d%22 text-anchor=%22middle%22>🍰 ${p.name}</text></svg>'">
        ${p.tag ? `<span class="product-tag">${p.tag}</span>` : ""}
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category}</span>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <div class="product-price">${money(p.price)}<br><small>${p.unit}</small></div>
          <button class="btn btn-primary btn-sm" onclick="addToCart('${p.id}')">Add to cart</button>
        </div>
      </div>
    </article>`;
}

/* ---------- Render products (with optional filtering) ---------- */
function renderProducts(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const list = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;
  container.innerHTML = list.map(productCardHTML).join("");
}

function initFilters() {
  const controls = document.getElementById("product-controls");
  if (!controls) return;
  controls.innerHTML = CATEGORIES.map(
    (c, i) =>
      `<button class="filter-btn ${i === 0 ? "active" : ""}" data-filter="${c.key}">${c.label}</button>`
  ).join("");

  controls.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    controls.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.display = show ? "flex" : "none";
    });
  });
}

/* ---------- Cart / order page ---------- */
function renderCart() {
  const itemsEl = document.getElementById("cart-items");
  const summaryEl = document.getElementById("cart-summary");
  if (!itemsEl || !summaryEl) return;

  const cart = loadCart();
  const ids = Object.keys(cart);

  if (ids.length === 0) {
    itemsEl.innerHTML = `
      <div class="empty-cart">
        <div class="icon">🛒</div>
        <h3>Your cart is empty</h3>
        <p>Looks like you haven't added any treats yet.</p>
        <a href="products.html" class="btn btn-primary" style="margin-top:16px;">Browse our menu</a>
      </div>`;
    summaryEl.style.display = "none";
    return;
  }

  summaryEl.style.display = "block";
  itemsEl.innerHTML = ids
    .map((id) => {
      const p = getProduct(id);
      if (!p) return "";
      const qty = cart[id];
      return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}"
             onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22140%22 height=%22140%22><rect width=%22100%25%22 height=%22100%25%22 fill=%22%23fde5ec%22/><text x=%2250%25%22 y=%2255%25%22 font-size=%2240%22 text-anchor=%22middle%22>🍰</text></svg>'">
        <div class="cart-item-info" style="grid-area:info;">
          <h4>${p.name}</h4>
          <span>${money(p.price)} · ${p.unit}</span>
        </div>
        <div class="qty-control" style="grid-area:qty;">
          <button class="qty-btn" onclick="changeQty('${id}', -1)">−</button>
          <span class="qty-num">${qty}</span>
          <button class="qty-btn" onclick="changeQty('${id}', 1)">+</button>
        </div>
        <div class="cart-item-price" style="grid-area:price;">${money(p.price * qty)}</div>
        <button class="remove-btn" title="Remove" onclick="removeItem('${id}')">🗑️</button>
      </div>`;
    })
    .join("");

  renderSummary();
}

function changeQty(id, delta) {
  const cart = loadCart();
  const newQty = (cart[id] || 0) + delta;
  setQty(id, newQty);
  renderCart();
}

function removeItem(id) {
  removeFromCart(id);
  renderCart();
}

function selectedDelivery() {
  const el = document.querySelector('input[name="delivery"]:checked');
  return el ? el.value : "delivery";
}

function selectedPayment() {
  const el = document.querySelector('input[name="payment"]:checked');
  return el ? el.value : "card";
}

function renderSummary() {
  const subtotal = cartSubtotal();
  const method = selectedDelivery();
  let delivery = 0;
  if (method === "delivery") {
    delivery = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }
  const tax = subtotal * TAX_RATE;
  const total = subtotal + delivery + tax;

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  set("sum-subtotal", money(subtotal));
  set("sum-tax", money(tax));
  set("sum-total", money(total));

  const deliveryEl = document.getElementById("sum-delivery");
  if (deliveryEl) {
    if (method === "pickup") {
      deliveryEl.textContent = "Free pickup";
    } else if (delivery === 0) {
      deliveryEl.textContent = "FREE 🎉";
    } else {
      deliveryEl.textContent = money(delivery);
    }
  }

  // highlight selected delivery option
  document.querySelectorAll(".delivery-option").forEach((opt) => {
    const input = opt.querySelector("input");
    opt.classList.toggle("selected", input && input.checked);
  });

  // free delivery hint
  const hint = document.getElementById("free-delivery-hint");
  if (hint) {
    if (method === "delivery" && subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD) {
      const remaining = FREE_DELIVERY_THRESHOLD - subtotal;
      hint.textContent = `Add ${money(remaining)} more for FREE delivery!`;
      hint.style.display = "block";
    } else {
      hint.style.display = "none";
    }
  }
}

function initOrderForm() {
  const form = document.getElementById("order-form");
  if (!form) return;

  // react to delivery option changes
  document.querySelectorAll('input[name="delivery"]').forEach((input) => {
    input.addEventListener("change", () => {
      renderSummary();
      toggleAddressField();
    });
  });
  toggleAddressField();

  // react to payment option changes
  document.querySelectorAll('input[name="payment"]').forEach((input) => {
    input.addEventListener("change", () => {
      togglePaymentFields();
    });
  });
  togglePaymentFields();

  // Pre-fill details + show sign-in banner based on auth state
  initAuthAwareCheckout();

  // format card number / expiry as the user types
  const cardNumber = document.getElementById("card-number");
  if (cardNumber) {
    cardNumber.addEventListener("input", () => {
      let digits = cardNumber.value.replace(/\D/g, "").slice(0, 16);
      cardNumber.value = digits.replace(/(.{4})/g, "$1 ").trim();
    });
  }
  const cardExpiry = document.getElementById("card-expiry");
  if (cardExpiry) {
    cardExpiry.addEventListener("input", () => {
      let digits = cardExpiry.value.replace(/\D/g, "").slice(0, 4);
      if (digits.length > 2) digits = digits.slice(0, 2) + "/" + digits.slice(2);
      cardExpiry.value = digits;
    });
  }
  const cardCvc = document.getElementById("card-cvc");
  if (cardCvc) {
    cardCvc.addEventListener("input", () => {
      cardCvc.value = cardCvc.value.replace(/\D/g, "").slice(0, 4);
    });
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cartItemCount() === 0) {
      showToast("Your cart is empty — add some treats first!");
      return;
    }

    const paymentMethod = selectedPayment();

    // Basic card validation for the "pay online" demo path
    if (paymentMethod === "card") {
      const cardName = document.getElementById("card-name").value.trim();
      const cardNumberVal = document.getElementById("card-number").value.replace(/\s/g, "");
      const cardExpiryVal = document.getElementById("card-expiry").value.trim();
      const cardCvcVal = document.getElementById("card-cvc").value.trim();

      if (!cardName || cardNumberVal.length < 15 || !/^\d{2}\/\d{2}$/.test(cardExpiryVal) || cardCvcVal.length < 3) {
        showToast("Please enter valid card details, or switch to Cash on Delivery.");
        return;
      }
    }

    const deliveryMethod = selectedDelivery();
    const cart = loadCart();
    const items = Object.entries(cart).map(([id, qty]) => {
      const p = getProduct(id);
      return { id, name: p ? p.name : id, price: p ? p.price : 0, qty };
    });
    const subtotal = cartSubtotal();
    const delivery = deliveryMethod === "delivery" ? (subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE) : 0;
    const tax = subtotal * TAX_RATE;
    const total = subtotal + delivery + tax;

    const ref = "SC-" + Math.floor(100000 + Math.random() * 900000);
    const email = document.getElementById("o-email").value;

    const order = {
      ref,
      email,
      name: document.getElementById("o-name").value,
      items,
      subtotal,
      delivery,
      tax,
      total,
      deliveryMethod,
      paymentMethod,
      placedAt: new Date().toISOString()
    };

    if (typeof saveOrder === "function") {
      saveOrder(order);
    }

    const titleEl = document.getElementById("order-modal-title");
    const textEl = document.getElementById("order-modal-text");
    const iconEl = document.getElementById("order-modal-icon");
    if (paymentMethod === "card") {
      if (iconEl) iconEl.textContent = "✅";
      if (titleEl) titleEl.textContent = "Payment Successful!";
      if (textEl) textEl.textContent = "Your card payment of " + money(total) + " was processed (demo) and your order is confirmed. We'll start baking right away!";
    } else {
      if (iconEl) iconEl.textContent = "🎉";
      if (titleEl) titleEl.textContent = "Order Confirmed!";
      if (textEl) textEl.textContent = "Thank you for your order. Please have " + money(total) + " ready for cash payment on " + (deliveryMethod === "pickup" ? "pickup" : "delivery") + ".";
    }

    document.getElementById("order-ref").textContent = ref;
    document.getElementById("order-modal").classList.add("show");
    clearCart();
    form.reset();
    renderCart();
    togglePaymentFields();
    toggleAddressField();
  });
}

function togglePaymentFields() {
  const method = selectedPayment();
  const cardFields = document.getElementById("card-fields");
  const placeBtn = document.getElementById("place-order-btn");
  document.querySelectorAll(".payment-option").forEach((opt) => {
    const input = opt.querySelector("input");
    opt.classList.toggle("selected", input && input.checked);
  });
  if (!cardFields) return;
  const cardInputs = cardFields.querySelectorAll("input");
  if (method === "card") {
    cardFields.style.display = "block";
    cardInputs.forEach((i) => (i.required = true));
    if (placeBtn) placeBtn.textContent = "Pay & Place Order";
  } else {
    cardFields.style.display = "none";
    cardInputs.forEach((i) => (i.required = false));
    if (placeBtn) placeBtn.textContent = "Place Order (Cash)";
  }
}

function initAuthAwareCheckout() {
  const note = document.getElementById("auth-required-note");
  const signinLink = document.getElementById("signin-link");
  const loggedIn = typeof isLoggedIn === "function" && isLoggedIn();

  if (signinLink) {
    signinLink.addEventListener("click", (e) => {
      e.preventDefault();
      window.location.href = typeof withRedirectParam === "function"
        ? withRedirectParam("signin.html", "order.html")
        : "signin.html";
    });
  }

  if (loggedIn) {
    if (note) note.style.display = "none";
    const user = getCurrentUser();
    if (user) {
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el && !el.value) el.value = val || "";
      };
      setVal("o-name", user.name);
      setVal("o-email", user.email);
      setVal("o-phone", user.phone);
      setVal("o-address", user.address);
      setVal("o-city", user.city);
      setVal("o-zip", user.zip);
    }
  } else if (note) {
    note.style.display = "flex";
  }
}

function toggleAddressField() {
  const method = selectedDelivery();
  const addressGroup = document.getElementById("address-group");
  if (!addressGroup) return;
  const inputs = addressGroup.querySelectorAll("input, textarea");
  if (method === "pickup") {
    addressGroup.style.display = "none";
    inputs.forEach((i) => (i.required = false));
  } else {
    addressGroup.style.display = "block";
    inputs.forEach((i) => (i.required = true));
  }
}

function closeModal() {
  const modal = document.getElementById("order-modal");
  if (modal) modal.classList.remove("show");
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    showToast("Thanks! We'll be in touch shortly 💌");
    form.reset();
  });
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  updateCartCount();
  renderProducts("featured-products", 6);
  renderProducts("all-products");
  initFilters();
  renderCart();
  initOrderForm();
  initContactForm();

  // set current year in footers
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
