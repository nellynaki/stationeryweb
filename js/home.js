document.addEventListener("DOMContentLoaded", () => {
  const featured = document.getElementById("featured-grid");
  featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");

  const cats = document.getElementById("category-grid");
  cats.innerHTML = CATEGORIES.map((cat, i) => {
    const count = PRODUCTS.filter(p => p.category === cat).length;
    return `<a class="category" href="shop.html?category=${encodeURIComponent(cat)}" style="--h:${252 + i * 4}">
      <span class="category-name">${cat}</span>
      <span class="category-count">${count} ${count === 1 ? "item" : "items"}</span>
    </a>`;
  }).join("");
});
