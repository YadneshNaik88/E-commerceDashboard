/* ==========================================================================
   Fount & Co. — homepage shop logic
   Requires products-data.js and cart.js to be loaded first.
   ========================================================================== */

const PAGE_SIZE = 6;
const LOAD_MORE_STEP = 3;

let state = {
  category: "All",
  materials: new Set(),
  maxPrice: 200,
  search: "",
  sort: "featured",
  visibleCount: PAGE_SIZE
};

const wishlist = new Set();

function matchesFilters(p) {
  if (state.category !== "All" && p.category !== state.category) return false;
  if (state.materials.size > 0 && !state.materials.has(p.material)) return false;
  if (p.price > state.maxPrice) return false;
  if (state.search && !p.title.toLowerCase().includes(state.search.toLowerCase())) return false;
  return true;
}

function sortProducts(list) {
  const sorted = [...list];
  if (state.sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  else if (state.sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  else if (state.sort === "newest") sorted.sort((a, b) => b.id - a.id);
  return sorted;
}

function productCardHTML(p) {
  const heart = wishlist.has(p.id) ? "♥" : "♡";
  const heartClass = wishlist.has(p.id) ? "wish-btn active" : "wish-btn";
  const priceHTML = p.oldPrice
    ? `<span class="old-price">$${p.oldPrice}</span>$${p.price}`
    : `$${p.price}`;

  return `
    <div class="col-md-6 col-xl-4">
      <div class="product-card">
        <a href="product.html?id=${p.id}" class="product-thumb ${p.thumb}" aria-label="View ${p.title}">
          <span class="badge-tag">${p.badge}</span>
          <button type="button" class="${heartClass}" data-wish="${p.id}" aria-label="Save to wishlist">${heart}</button>
          <span>${p.emoji}</span>
        </a>
        <div class="product-body">
          <div class="product-cat">${p.category}</div>
          <a href="product.html?id=${p.id}" class="product-title-link">
            <div class="product-title">${p.title}</div>
          </a>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">${priceHTML}</span>
            <button type="button" class="add-btn" data-add="${p.id}">Add to cart</button>
          </div>
        </div>
      </div>
    </div>`;
}

function render() {
  const grid = document.getElementById("productGrid");
  const filtered = sortProducts(PRODUCTS.filter(matchesFilters));
  const visible = filtered.slice(0, state.visibleCount);

  grid.innerHTML = visible.length
    ? visible.map(productCardHTML).join("")
    : `<div class="col-12"><p class="text-muted py-5 text-center">No products match those filters.</p></div>`;

  document.getElementById("resultCount").textContent =
    `Showing ${visible.length} of ${filtered.length} products`;

  const loadMoreBtn = document.getElementById("loadMoreBtn");
  loadMoreBtn.style.display = state.visibleCount >= filtered.length ? "none" : "inline-flex";

  // wire up add-to-cart buttons
  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      addToCart(btn.getAttribute("data-add"), 1);
    });
  });

  // wire up wishlist buttons
  grid.querySelectorAll("[data-wish]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const id = Number(btn.getAttribute("data-wish"));
      if (wishlist.has(id)) wishlist.delete(id); else wishlist.add(id);
      render();
    });
  });
}

function initCategoryFilters() {
  document.querySelectorAll("[data-category]").forEach(li => {
    li.addEventListener("click", () => {
      document.querySelectorAll("[data-category]").forEach(x => x.classList.remove("active-filter"));
      li.classList.add("active-filter");
      state.category = li.getAttribute("data-category");
      state.visibleCount = PAGE_SIZE;
      render();
    });
  });
}

function initMaterialFilters() {
  document.querySelectorAll("[data-material]").forEach(cb => {
    cb.addEventListener("change", () => {
      const val = cb.getAttribute("data-material");
      if (cb.checked) state.materials.add(val); else state.materials.delete(val);
      state.visibleCount = PAGE_SIZE;
      render();
    });
  });
}

function initPriceFilter() {
  const range = document.getElementById("priceRange");
  const label = document.getElementById("priceRangeLabel");
  range.addEventListener("input", () => {
    state.maxPrice = Number(range.value);
    label.textContent = `$${range.value}`;
    state.visibleCount = PAGE_SIZE;
    render();
  });
}

function initSearch() {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  input.addEventListener("input", () => {
    state.search = input.value.trim();
    state.visibleCount = PAGE_SIZE;
    render();
  });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.search = input.value.trim();
    state.visibleCount = PAGE_SIZE;
    render();
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
}

function initSort() {
  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    render();
  });
}

function initLoadMore() {
  document.getElementById("loadMoreBtn").addEventListener("click", () => {
    state.visibleCount += LOAD_MORE_STEP;
    render();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initCategoryFilters();
  initMaterialFilters();
  initPriceFilter();
  initSearch();
  initSort();
  initLoadMore();
  render();
});
