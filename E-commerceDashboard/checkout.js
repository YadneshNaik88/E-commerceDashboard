/* ==========================================================================
   Fount & Co. — checkout page logic
   Requires products-data.js and cart.js to be loaded first.
   ========================================================================== */

function renderCheckoutSummary() {
  const cart = getCart();
  const listWrap = document.getElementById("checkoutItems");

  if (cart.length === 0) {
    document.getElementById("checkoutEmptyState").style.display = "block";
    document.getElementById("checkoutFilledState").style.display = "none";
    return;
  }

  document.getElementById("checkoutEmptyState").style.display = "none";
  document.getElementById("checkoutFilledState").style.display = "block";

  listWrap.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return "";
    return `
      <div class="checkout-item">
        <div class="checkout-item-thumb ${p.thumb}">${p.emoji}<span class="qty-chip">${item.qty}</span></div>
        <div class="checkout-item-info">
          <div class="checkout-item-title">${p.title}</div>
          <div class="checkout-item-cat">${p.category}</div>
        </div>
        <div class="checkout-item-price">$${(p.price * item.qty).toFixed(2)}</div>
      </div>`;
  }).join("");

  const subtotal = cartSubtotal();
  const shipping = subtotal >= 75 ? 0 : 6;
  const total = subtotal + shipping;

  document.getElementById("checkoutSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("checkoutShipping").textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  document.getElementById("checkoutTotal").textContent = `$${total.toFixed(2)}`;
}

function initCheckoutForm() {
  const form = document.getElementById("checkoutForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const cart = getCart();
    if (cart.length === 0) return;

    // Generate a mock order number
    const orderNumber = "FC-" + Math.floor(100000 + Math.random() * 900000);
    const nameInput = document.getElementById("fullName");
    const emailInput = document.getElementById("email");

    document.getElementById("confirmOrderNumber").textContent = orderNumber;
    document.getElementById("confirmName").textContent = nameInput.value;
    document.getElementById("confirmEmail").textContent = emailInput.value;

    clearCart();

    document.getElementById("checkoutFormSection").style.display = "none";
    document.getElementById("checkoutEmptyState").style.display = "none";
    document.getElementById("orderConfirmation").style.display = "block";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderCheckoutSummary();
  initCheckoutForm();
});
