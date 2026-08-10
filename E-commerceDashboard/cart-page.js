/* ==========================================================================
   Fount & Co. — cart page logic
   Requires products-data.js and cart.js to be loaded first.
   ========================================================================== */

const SHIPPING_THRESHOLD = 75;
const SHIPPING_COST = 6;

function renderCartPage() {
  const cart = getCart();
  const emptyState = document.getElementById("cartEmptyState");
  const filledState = document.getElementById("cartFilledState");
  const rowsWrap = document.getElementById("cartRows");

  if (cart.length === 0) {
    emptyState.style.display = "block";
    filledState.style.display = "none";
    return;
  }

  emptyState.style.display = "none";
  filledState.style.display = "block";

  rowsWrap.innerHTML = cart.map(item => {
    const p = getProductById(item.id);
    if (!p) return "";
    const lineTotal = (p.price * item.qty).toFixed(2);
    return `
      <div class="cart-row" data-row-id="${p.id}">
        <div class="cart-row-thumb ${p.thumb}">${p.emoji}</div>
        <div class="cart-row-info">
          <a href="product.html?id=${p.id}" class="cart-row-title">${p.title}</a>
          <div class="cart-row-cat">${p.category}</div>
          <button type="button" class="cart-row-remove" data-remove="${p.id}">Remove</button>
        </div>
        <div class="cart-row-qty">
          <div class="qty-stepper qty-stepper-sm">
            <button type="button" data-qty-minus="${p.id}" aria-label="Decrease quantity">−</button>
            <input type="number" min="1" value="${item.qty}" data-qty-input="${p.id}" aria-label="Quantity">
            <button type="button" data-qty-plus="${p.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <div class="cart-row-price">$${lineTotal}</div>
      </div>`;
  }).join("");

  const subtotal = cartSubtotal();
  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  document.getElementById("cartSubtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cartShipping").textContent = shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`;
  document.getElementById("cartTotal").textContent = `$${total.toFixed(2)}`;

  const remaining = SHIPPING_THRESHOLD - subtotal;
  const noteEl = document.getElementById("shippingNote");
  if (remaining > 0) {
    noteEl.textContent = `Add $${remaining.toFixed(2)} more for free shipping.`;
    noteEl.style.display = "block";
  } else {
    noteEl.style.display = "none";
  }

  // wire up remove buttons
  rowsWrap.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      removeFromCart(btn.getAttribute("data-remove"));
      renderCartPage();
    });
  });

  // wire up qty steppers
  rowsWrap.querySelectorAll("[data-qty-minus]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-qty-minus");
      const input = rowsWrap.querySelector(`[data-qty-input="${id}"]`);
      setQty(id, Math.max(1, Number(input.value) - 1));
      renderCartPage();
    });
  });
  rowsWrap.querySelectorAll("[data-qty-plus]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-qty-plus");
      const input = rowsWrap.querySelector(`[data-qty-input="${id}"]`);
      setQty(id, Number(input.value) + 1);
      renderCartPage();
    });
  });
  rowsWrap.querySelectorAll("[data-qty-input]").forEach(input => {
    input.addEventListener("change", () => {
      const id = input.getAttribute("data-qty-input");
      setQty(id, Math.max(1, Number(input.value)));
      renderCartPage();
    });
  });
}

document.addEventListener("DOMContentLoaded", renderCartPage);
