/* ==========================================================================
   Fount & Co. — shared cart logic
   Cart is stored in localStorage as: [{ id, qty }, ...]
   Requires products-data.js to be loaded first on pages that need product info.
   ========================================================================== */

const CART_KEY = "fountco_cart";

function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateNavCartCount();
}

function addToCart(id, qty = 1) {
  const cart = getCart();
  const existing = cart.find(item => item.id === Number(id));
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: Number(id), qty });
  }
  saveCart(cart);
  showToast("Added to cart");
}

function removeFromCart(id) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== Number(id));
  saveCart(cart);
}

function setQty(id, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === Number(id));
  if (!item) return;
  if (qty < 1) {
    removeFromCart(id);
    return;
  }
  item.qty = qty;
  saveCart(cart);
}

function cartItemCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

function cartSubtotal() {
  if (typeof PRODUCTS === "undefined") return 0;
  return getCart().reduce((sum, item) => {
    const p = getProductById(item.id);
    return p ? sum + p.price * item.qty : sum;
  }, 0);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateNavCartCount();
}

/* Update the little cart count badge in the navbar, present on every page */
function updateNavCartCount() {
  const badges = document.querySelectorAll("[data-cart-count]");
  const count = cartItemCount();
  badges.forEach(b => { b.textContent = count; });
}

/* Tiny toast notification, no dependency on Bootstrap JS */
function showToast(message) {
  let toast = document.getElementById("mini-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "mini-toast";
    toast.className = "mini-toast";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

document.addEventListener("DOMContentLoaded", updateNavCartCount);
