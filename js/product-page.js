// product.html?id=3  ->  shows product number 3, read with URLSearchParams
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("product-detail");
  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = PRODUCTS.find(item => item.id === id);

  if (!p) {
    document.title = "Product not found — Vecmorr Stationery";
    root.innerHTML = `
      <div class="product-missing">
        <h1>We could not find that product</h1>
        <p class="lead">It may have been removed. Browse the shop to see what is in stock.</p>
        <a href="shop.html" class="btn">Back to shop</a>
      </div>`;
    return;
  }

  document.title = `${p.name} — Vecmorr Stationery`;
  const saving = p.salePrice != null ? p.price - p.salePrice : 0;

  root.innerHTML = `
    <a class="back-link link" href="shop.html?category=${encodeURIComponent(p.category)}">Back to ${p.category}</a>
    <div class="product">
      <div class="product-media">
        ${productMedia(p)}
        ${p.salePrice != null ? '<span class="sale-tag">Sale</span>' : ''}
      </div>
      <div class="product-info">
        <p class="card-cat">${p.category}</p>
        <h1>${p.name}</h1>
        <div class="product-price">${priceHTML(p)}</div>
        ${saving ? `<p class="product-save">You save ${formatPrice(saving)}</p>` : ""}
        <p class="lead">${p.description}</p>
        <div class="hero-actions">
          <button class="btn" data-add="${p.id}">Add to cart</button>
          <a href="shop.html" class="btn btn-ghost">Keep shopping</a>
        </div>
        <p class="product-note">Free shipping on orders over ${formatPrice(FREE_SHIPPING_MIN)}. 30-day returns.</p>
      </div>
    </div>`;

  // More products from the same category
  const related = PRODUCTS.filter(item => item.category === p.category && item.id !== p.id).slice(0, 4);
  if (related.length) {
    document.getElementById("related-grid").innerHTML = related.map(productCard).join("");
    document.getElementById("related-section").hidden = false;
  }
});
