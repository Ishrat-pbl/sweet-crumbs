/* ===============================
   Sweet Crumbs Bakery - Auth
   Client-side demo authentication.

   IMPORTANT: This is a front-end only demo.
   There is no server, so accounts and
   passwords are stored in this browser's
   localStorage only. Never reuse a real
   password here.
   =============================== */

const AUTH_USERS_KEY = "sweetcrumbs_users";
const AUTH_SESSION_KEY = "sweetcrumbs_session";
const ORDERS_KEY = "sweetcrumbs_orders";

/* ---------- Password hashing (demo-grade only) ---------- */
function simpleHash(str) {
  let h1 = 0;
  for (let i = 0; i < str.length; i++) h1 = (h1 * 31 + str.charCodeAt(i)) | 0;
  let h2 = 0;
  for (let i = str.length - 1; i >= 0; i--) h2 = (h2 * 131 + str.charCodeAt(i)) | 0;
  return "sh_" + (h1 >>> 0).toString(16) + (h2 >>> 0).toString(16) + str.length.toString(16);
}

async function hashPassword(password) {
  if (window.crypto && window.crypto.subtle && window.isSecureContext) {
    try {
      const enc = new TextEncoder().encode(password);
      const buf = await window.crypto.subtle.digest("SHA-256", enc);
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch (e) {
      /* fall through to simple hash */
    }
  }
  return simpleHash(password);
}

/* ---------- User storage ---------- */
function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveUsers(users) {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
}

function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}

/* ---------- Session ---------- */
function setSession(email) {
  localStorage.setItem(AUTH_SESSION_KEY, email);
}

function clearSession() {
  localStorage.removeItem(AUTH_SESSION_KEY);
}

function getSessionEmail() {
  return localStorage.getItem(AUTH_SESSION_KEY);
}

function isLoggedIn() {
  const email = getSessionEmail();
  if (!email) return false;
  const users = loadUsers();
  return !!users[email];
}

function getCurrentUser() {
  const email = getSessionEmail();
  if (!email) return null;
  const users = loadUsers();
  const user = users[email];
  if (!user) return null;
  const { passwordHash, ...safe } = user;
  return safe;
}

/* ---------- Sign up / sign in / sign out ---------- */
async function authSignUp({ name, email, phone, password }) {
  const cleanEmail = normalizeEmail(email);
  if (!name || !cleanEmail || !password) {
    return { ok: false, message: "Please fill in all required fields." };
  }
  if (password.length < 6) {
    return { ok: false, message: "Password must be at least 6 characters." };
  }
  const users = loadUsers();
  if (users[cleanEmail]) {
    return { ok: false, message: "An account with this email already exists. Try signing in instead." };
  }
  const passwordHash = await hashPassword(password);
  users[cleanEmail] = {
    name: name.trim(),
    email: cleanEmail,
    phone: (phone || "").trim(),
    passwordHash,
    address: "",
    city: "",
    zip: "",
    createdAt: new Date().toISOString()
  };
  saveUsers(users);
  setSession(cleanEmail);
  return { ok: true, message: "Account created! Welcome, " + name.trim() + "." };
}

async function authSignIn({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  const users = loadUsers();
  const user = users[cleanEmail];
  if (!user) {
    return { ok: false, message: "No account found with that email. Try signing up." };
  }
  const passwordHash = await hashPassword(password || "");
  if (passwordHash !== user.passwordHash) {
    return { ok: false, message: "Incorrect password. Please try again." };
  }
  setSession(cleanEmail);
  return { ok: true, message: "Welcome back, " + user.name + "!" };
}

function authSignOut() {
  clearSession();
}

function updateUserProfile(email, updates) {
  const cleanEmail = normalizeEmail(email);
  const users = loadUsers();
  if (!users[cleanEmail]) return false;
  users[cleanEmail] = { ...users[cleanEmail], ...updates };
  saveUsers(users);
  return true;
}

/* ---------- Orders ---------- */
function loadOrders() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function saveOrder(order) {
  const orders = loadOrders();
  orders.unshift(order);
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function getOrdersForUser(email) {
  const cleanEmail = normalizeEmail(email);
  return loadOrders().filter((o) => normalizeEmail(o.email) === cleanEmail);
}

/* ---------- Nav rendering ---------- */
function updateAuthNav() {
  document.querySelectorAll("#auth-nav-item").forEach((el) => {
    const user = getCurrentUser();
    if (user) {
      const firstName = user.name.split(" ")[0];
      el.innerHTML = `<a href="account.html">👤 Hi, ${escapeHtml(firstName)}</a>`;
    } else {
      el.innerHTML = `<a href="signin.html">👤 Sign In</a>`;
    }
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

/* ---------- Redirect helpers ---------- */
function getRedirectTarget(fallback) {
  const params = new URLSearchParams(window.location.search);
  return params.get("redirect") || fallback || "index.html";
}

function withRedirectParam(url, redirect) {
  if (!redirect) return url;
  const sep = url.includes("?") ? "&" : "?";
  return url + sep + "redirect=" + encodeURIComponent(redirect);
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  updateAuthNav();
});
