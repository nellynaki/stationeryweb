const PRODUCTS = [
  { id: 1, name: "Softcover Dot Grid Notebook", category: "Paper goods", price: 50, salePrice: 40, hue: 24, featured: true, description: "120gsm bleed-proof paper, A5 size, 160 pages.", image: "images/s.jpg" },
  { id: 2, name: "Original Gel Pen Set", category: "Writing tools", price: 30, hue: 140, featured: false, description: "Set of 5, 0.5mm fine point, quick-drying ink.", image: "images/gel.jpg" },
  { id: 3, name: "Weekly Desk Planner", category: "Planning", price: 200, hue: 32, featured: true, description: "Undated 52-week layout, thick cardboard backing.", image: "images/w.jpg" },
  { id: 4, name: "Sticky Note & Tab Set", category: "Desk accessories", price: 26, hue: 210, featured: false, description: "Set of 5 pastel colors, strong adhesive, 500 sheets total.", image: "images/sticky.jpg" },
  { id: 5, name: "2 Door Cabinet", category: "Office supplies", price: 250, salePrice: 220, hue: 10, featured: true, description: "2-door storage cabinet for office supplies.", image: "images/2d.jpeg" },
  { id: 6, name: "A3 Comb Binding Machine", category: "Office supplies", price: 350, hue: 45, featured: false, description: "Efficient machine for binding A3 documents.", image: "images/b.jpeg" },
  { id: 7, name: "Original HP Printer Toner", category: "Printing tools", price: 1000, hue: 38, featured: false, description: "Original HP printer toner for reliable performance.",image: "images/t.jpeg" },
  { id: 8, name: "Fine Liner Pen Set(Black)", category: "Writing tools", price: 45, salePrice: 35, hue: 330, featured: true, description: "Set of 4 archival-quality ink pens, 0.3mm tips for precise writing.", image: "images/fine.jpg" },
  { id: 9, name: "Minimalist Metal Pen Cup", category: "Desk accessories", price: 67, hue: 190, featured: false, description: "Matte finish, heavy base, perfect for organizing pens and rulers.", image: "images/metal.jpeg" },
  { id: 11, name: "Fine A4 Copier Paper", category: "Paper goods", price: 370, salePrice: 330, hue: 90, featured: false, description: "80gsm(Box of 5 Reams/2,500 Sheets)", image: "images/a4.jpeg" },
  { id: 12, name: "PVC Covers", category: "Printing tools", price: 50, hue: 16, featured: false, description: "Universal covers for protecting documents.", image: "images/pvc.jpg" },
  { id: 13, name: "Drawer File Cabinet", category: "Office supplies", price: 180, hue: 50, featured: true, description: "Low-profile cabinet with adjustable shelves.", image: "images/q.jpeg" },
  { id: 14, name: "Pastel Highlighter Set", category: "Highlighters", price: 23, salePrice: 18, hue: 110, featured: false, description: "Set of 5 soft colors, quick-dry, no bleed through.", image: "images/high.jpeg" },
  {id: 15, name: "Diary & Journal", category: "Productivity", price: 55, hue: 200, featured: false, description: "Personal journal for daily reflections.", image: "images/diary.jpeg" },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// Free shipping starts at this total (same as the "Free shipping" strip on the home page)
const FREE_SHIPPING_MIN = 200;

function formatPrice(n) {
  return "GHS " + n.toFixed(2);
}

// The price the customer really pays: the sale price if there is one
function currentPrice(p) {
  return p.salePrice ?? p.price;
}

// Shows "GHS 40.00" and, when on sale, the old price crossed out
function priceHTML(p) {
  if (p.salePrice == null) return `<span class="price">${formatPrice(p.price)}</span>`;
  return `<span class="price"><span class="price-now">${formatPrice(p.salePrice)}</span> <s class="price-old">${formatPrice(p.price)}</s></span>`;
}

function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }
  return `<div class="placeholder" style="--h:${248 + (p.id * 5) % 32}" aria-hidden="true">${p.name.charAt(0)}</div>`;
}

function productCard(p) {
  const link = `product.html?id=${p.id}`;
  return `
<article class="card">
  <a class="card-media" href="${link}" aria-label="View ${p.name}">
    ${productMedia(p)}
    ${p.salePrice != null ? '<span class="sale-tag">Sale</span>' : ''}
  </a>
  <div class="card-body">
    <p class="card-cat">${p.category}</p>
    <h3 class="card-title"><a href="${link}">${p.name}</a></h3>
    <p class="card-desc">${p.description}</p>
    <div class="card-foot">
      ${priceHTML(p)}
      <button class="btn btn-small" data-add="${p.id}">Add to cart</button>
    </div>
  </div>
</article>`;
}
