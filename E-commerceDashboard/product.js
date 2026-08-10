/* ==========================================================================
   Fount & Co. — product detail page logic
   Requires products-data.js and cart.js to be loaded first.
   ========================================================================== */

function getIdFromURL() {
  const params = new URLSearchParams(window.location.search);
  return Number(params.get("id"));
}

function renderRelated(product) {
  const wrap = document.getElementById("relatedGrid");
  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
  if (related.length === 0) {
    wrap.closest(".related-section").style.display = "none";
    return;
  }
  wrap.innerHTML = related.map(p => `
    <div class="col-md-4">
      <a href="product.html?id=${p.id}" class="product-card d-block">
        <div class="product-thumb ${p.thumb}">
          <span class="badge-tag">${p.badge}</span>
          <span>${p.emoji}</span>
        </div>
        <div class="product-body">
          <div class="product-cat">${p.category}</div>
          <div class="product-title">${p.title}</div>
          <div class="product-footer">
            <span class="product-price">$${p.price}</span>
          </div>
        </div>
      </a>
    </div>
  `).join("");
}

function renderProduct() {
  const id = getIdFromURL();
  const product = getProductById(id);
  const notFound = document.getElementById("notFoundState");
  const detail = document.getElementById("productDetail");

  if (!product) {
    notFound.style.display = "block";
    detail.style.display = "none";
    return;
  }

  notFound.style.display = "none";
  detail.style.display = "block";

  document.title = `${product.title} — Fount & Co.`;
  document.getElementById("crumbCategory").textContent = product.category;
  document.getElementById("crumbCategory").href = `index.html#shop`;
  document.getElementById("crumbTitle").textContent = product.title;

  document.getElementById("pdThumb").className = `pd-thumb ${product.thumb}`;
  document.getElementById("pdEmoji").textContent = product.emoji;
  document.getElementById("pdBadge").textContent = product.badge;
  document.getElementById("pdCategory").textContent = product.category;
  document.getElementById("pdTitle").textContent = product.title;
  document.getElementById("pdLongDesc").textContent = product.longDesc;

  const priceEl = document.getElementById("pdPrice");
  priceEl.innerHTML = product.oldPrice
    ? `<span class="old-price">$${product.oldPrice}</span>$${product.price}`
    : `$${product.price}`;

  const specsEl = document.getElementById("pdSpecs");
  specsEl.innerHTML = product.specs.map(s => `<li>${s}</li>`).join("");

  document.getElementById("pdMaterial").textContent = product.material;

  const qtyInput = document.getElementById("pdQty");
  const addBtn = document.getElementById("pdAddBtn");

  document.getElementById("qtyMinus").addEventListener("click", () => {
    qtyInput.value = Math.max(1, Number(qtyInput.value) - 1);
  });
  document.getElementById("qtyPlus").addEventListener("click", () => {
    qtyInput.value = Number(qtyInput.value) + 1;
  });

  addBtn.addEventListener("click", () => {
    addToCart(product.id, Math.max(1, Number(qtyInput.value)));
  });

  renderRelated(product);
}

document.addEventListener("DOMContentLoaded", renderProduct);
