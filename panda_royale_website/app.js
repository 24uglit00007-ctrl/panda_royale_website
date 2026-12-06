// Product Catalog using the uploaded Panda Royale assets
const PRODUCTS = [
  {
    id: 1,
    name: "Royal Panda Mystery Box",
    category: "Gift Boxes",
    price: 49.99,
    tag: "Best Seller",
    isNew: false,
    isBestSeller: true,
    image: "assets/collections_banner.jpg",
    desc: "Curated luxury black & gold keepsake box filled with 5 surprise Panda Royale treasures."
  },
  {
    id: 2,
    name: "Bamboo Breeze Stationery Suite",
    category: "Stationery",
    price: 24.99,
    tag: "New Arrival",
    isNew: true,
    isBestSeller: false,
    image: "assets/stationery_set.jpg",
    desc: "Complete pastel green bamboo pouch set with panda pens, mini stapler, clips, and correction tape."
  },
  {
    id: 3,
    name: "Street-Crown Skate Panda Tee",
    category: "Apparel",
    price: 34.99,
    tag: "Best Seller",
    isNew: false,
    isBestSeller: true,
    image: "assets/apparel_collection.jpg",
    desc: "100% organic heavyweight cotton tee featuring our cool skater panda graphic in vibrant street art tones."
  },
  {
    id: 4,
    name: "Dreamy Starlight Spiral Planners (2026)",
    category: "Stationery",
    price: 18.99,
    tag: "New Arrival",
    isNew: true,
    isBestSeller: false,
    image: "assets/notebooks_collection.jpg",
    desc: "Gold wire-bound luxury hardcover journals in pastel pink, lavender, sky blue, and peach."
  },
  {
    id: 5,
    name: "Good Vibes Only Royal Hoodie",
    category: "Apparel",
    price: 54.99,
    tag: "New Arrival",
    isNew: true,
    isBestSeller: true,
    image: "assets/apparel_collection.jpg",
    desc: "Ultra-plush fleece pullover hoodie with retro sunset panda artwork and gold-tipped drawstrings."
  },
  {
    id: 6,
    name: "Build-Your-Own Royal Plush Kit",
    category: "Plush & Charms",
    price: 39.99,
    tag: "Best Seller",
    isNew: false,
    isBestSeller: true,
    image: "assets/collections_banner.jpg",
    desc: "Includes a signature crowned panda plush, miniature denim outfit, bowties, and adoption certificate."
  },
  {
    id: 7,
    name: "Warm Glow Panda Night Lamp",
    category: "Home Essentials",
    price: 29.99,
    tag: "New Arrival",
    isNew: true,
    isBestSeller: false,
    image: "assets/collections_banner.jpg",
    desc: "Soft-touch silicone ambient bedside lamp that casts a warm golden glow across your room."
  },
  {
    id: 8,
    name: "Royal Crown Ceramic Mug Duo",
    category: "Home Essentials",
    price: 26.50,
    tag: "Limited Edition",
    isNew: false,
    isBestSeller: false,
    image: "assets/collections_banner.jpg",
    desc: "Hand-glazed porcelain mugs adorned with 24k gold-look crown accents and adorable panda illustrations."
  }
];

let cart = JSON.parse(localStorage.getItem("panda_royale_cart")) || [
  { id: 1, name: "Royal Panda Mystery Box", price: 49.99, qty: 1, image: "assets/collections_banner.jpg" }
];

let discountRate = 0;
let selectedPayment = "Credit / Debit Card";
let userAccount = JSON.parse(localStorage.getItem("panda_royale_user")) || {
  name: "Aarav Sharma",
  email: "aarav.royale@example.com",
  tier: "Gold Crown Member",
  points: 450
};

let orderHistory = JSON.parse(localStorage.getItem("panda_royale_orders")) || [
  { id: "#PR-8841", date: "Nov 22, 2026", items: "Royal Panda Mystery Box (x1)", total: "$49.99", status: "Delivered" }
];

// Navigation Router
function navigateTo(pageId) {
  document.querySelectorAll(".page-view").forEach(view => view.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll("nav a").forEach(link => {
    link.classList.toggle("active", link.dataset.page === pageId);
  });

  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (pageId === "cart") renderCart();
  if (pageId === "checkout") renderCheckoutSummary();
  if (pageId === "account") renderAccount();
}

function toggleMobileMenu() {
  document.getElementById("mainNav").classList.toggle("open");
}

// Toast Alert
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
}

// Product Card HTML Generator
function createProductCard(p) {
  return `
    <div class="product-card">
      <div class="product-img-wrap">
        <span class="badge-tag">${p.tag}</span>
        <img src="${p.image}" alt="${p.name}" />
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <h3 class="product-title">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-footer">
          <span class="price">$${p.price.toFixed(2)}</span>
          <button class="add-btn" onclick="addToCart(${p.id})">+ Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

// Render Homepage & Shop Grids
function initCatalog() {
  const newArrivalsEl = document.getElementById("home-new-arrivals");
  const bestSellersHomeEl = document.getElementById("home-best-sellers");
  const allProductsEl = document.getElementById("shop-all-products");
  const bestSellersPageEl = document.getElementById("bestsellers-grid");

  if (newArrivalsEl) {
    newArrivalsEl.innerHTML = PRODUCTS.filter(p => p.isNew).slice(0, 4).map(createProductCard).join("");
  }
  if (bestSellersHomeEl) {
    bestSellersHomeEl.innerHTML = PRODUCTS.filter(p => p.isBestSeller).slice(0, 4).map(createProductCard).join("");
  }
  if (allProductsEl) {
    allProductsEl.innerHTML = PRODUCTS.map(createProductCard).join("");
  }
  if (bestSellersPageEl) {
    bestSellersPageEl.innerHTML = PRODUCTS.filter(p => p.isBestSeller).map(createProductCard).join("");
  }
}

function filterShop(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("btn-primary"));
  if (btn) btn.classList.add("btn-primary");
  const list = category === "All" ? PRODUCTS : PRODUCTS.filter(p => p.category === category);
  document.getElementById("shop-all-products").innerHTML = list.map(createProductCard).join("");
}

// Cart Management
function saveCart() {
  localStorage.setItem("panda_royale_cart", JSON.stringify(cart));
  updateCartBadge();
}

function updateCartBadge() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("nav-cart-count").textContent = count;
}

function addToCart(productId) {
  const prod = PRODUCTS.find(p => p.id === productId);
  if (!prod) return;
  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, qty: 1, image: prod.image });
  }
  saveCart();
  showToast(`Added "${prod.name}" to your Royal Cart!`);
}

function addCustomGiftBox() {
  const boxStyle = document.getElementById("gift-box-style").value;
  const plush = document.getElementById("gift-plush").value;
  const extra = document.getElementById("gift-extra").value;
  const note = document.getElementById("gift-note").value.trim();

  const customName = `Custom Gift Box (${boxStyle} + ${plush} + ${extra})`;
  cart.push({
    id: Date.now(),
    name: note ? `${customName} [Note: "${note}"]` : customName,
    price: 64.99,
    qty: 1,
    image: "assets/collections_banner.jpg"
  });
  saveCart();
  showToast("Your Custom Royal Gift Box has been added to the cart!");
  navigateTo("cart");
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  saveCart();
  renderCart();
}

function applyPromo() {
  const code = document.getElementById("promo-input").value.trim().toUpperCase();
  if (code === "ROYALE20") {
    discountRate = 0.20;
    showToast("Promo code ROYALE20 applied! 20% off.");
  } else {
    discountRate = 0;
    showToast("Invalid code. Try ROYALE20 for 20% off!");
  }
  renderCart();
}

function getCartTotals() {
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = subtotal * discountRate;
  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 6.99;
  const total = subtotal - discount + shipping;
  return { subtotal, discount, shipping, total };
}

function renderCart() {
  const container = document.getElementById("cart-items-list");
  if (cart.length === 0) {
    container.innerHTML = `<p style="padding: 24px 0; color: var(--text-muted);">Your shopping cart is currently empty. Explore our collections to add little luxuries!</p>`;
  } else {
    container.innerHTML = cart.map((item, idx) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-details">
          <h4 style="font-family: 'Plus Jakarta Sans', sans-serif;">${item.name}</h4>
          <p style="color: var(--gold-dark); font-weight: 700;">$${item.price.toFixed(2)}</p>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="updateQty(${idx}, -1)">-</button>
          <span><strong>${item.qty}</strong></span>
          <button class="qty-btn" onclick="updateQty(${idx}, 1)">+</button>
        </div>
      </div>
    `).join("");
  }

  const { subtotal, discount, shipping, total } = getCartTotals();
  document.getElementById("cart-subtotal").textContent = `$${subtotal.toFixed(2)}`;
  document.getElementById("cart-discount").textContent = `-$${discount.toFixed(2)}`;
  document.getElementById("cart-shipping").textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
  document.getElementById("cart-total").textContent = `$${total.toFixed(2)}`;
}

// Checkout & Payment
function renderCheckoutSummary() {
  const { subtotal, discount, shipping, total } = getCartTotals();
  document.getElementById("checkout-items-count").textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("checkout-total").textContent = `$${total.toFixed(2)}`;
  document.getElementById("pay-amount-display").textContent = `$${total.toFixed(2)}`;
}

function proceedToPayment(e) {
  e.preventDefault();
  if (cart.length === 0) {
    showToast("Your cart is empty!");
    return;
  }
  const fullName = document.getElementById("ship-name").value;
  const address = document.getElementById("ship-address").value;
  const city = document.getElementById("ship-city").value;
  localStorage.setItem("panda_royale_shipping", JSON.stringify({ fullName, address, city }));
  navigateTo("payment");
}

function selectPaymentMethod(el, method) {
  document.querySelectorAll(".payment-option").forEach(opt => opt.classList.remove("selected"));
  el.classList.add("selected");
  selectedPayment = method;
  document.getElementById("card-fields").style.display = method === "Credit / Debit Card" ? "block" : "none";
}

function completeOrder(e) {
  e.preventDefault();
  const { total } = getCartTotals();
  const orderId = "#PR-" + Math.floor(1000 + Math.random() * 9000);
  const ship = JSON.parse(localStorage.getItem("panda_royale_shipping")) || { fullName: "Valued Guest", address: "123 Bamboo Lane", city: "Royal City" };

  document.getElementById("confirmed-order-id").textContent = orderId;
  document.getElementById("confirmed-customer").textContent = ship.fullName;
  document.getElementById("confirmed-address").textContent = `${ship.address}, ${ship.city}`;
  document.getElementById("confirmed-payment").textContent = selectedPayment;
  document.getElementById("confirmed-total").textContent = `$${total.toFixed(2)}`;

  // Save to order history
  orderHistory.unshift({
    id: orderId,
    date: "Dec 06, 2026",
    items: cart.map(c => `${c.name} (x${c.qty})`).join(", "),
    total: `$${total.toFixed(2)}`,
    status: "Confirmed & Packing"
  });
  localStorage.setItem("panda_royale_orders", JSON.stringify(orderHistory));

  // Clear cart
  cart = [];
  discountRate = 0;
  saveCart();
  navigateTo("confirmed");
}

// Account & Contact
function renderAccount() {
  document.getElementById("acc-name").textContent = userAccount.name;
  document.getElementById("acc-email").textContent = userAccount.email;
  document.getElementById("acc-points").textContent = userAccount.points;

  const ordersEl = document.getElementById("account-orders-list");
  ordersEl.innerHTML = orderHistory.map(o => `
    <div style="padding: 14px; border: 1px solid var(--border-soft); border-radius: 12px; margin-bottom: 12px;">
      <div style="display:flex; justify-content:space-between; font-weight:700;">
        <span>${o.id} • ${o.date}</span>
        <span style="color: var(--gold-dark);">${o.status}</span>
      </div>
      <p style="font-size:0.9rem; color: var(--text-muted); margin: 6px 0;">${o.items}</p>
      <strong>Total Paid: ${o.total}</strong>
    </div>
  `).join("");
}

function updateProfile(e) {
  e.preventDefault();
  userAccount.name = document.getElementById("profile-name-input").value || userAccount.name;
  userAccount.email = document.getElementById("profile-email-input").value || userAccount.email;
  localStorage.setItem("panda_royale_user", JSON.stringify(userAccount));
  renderAccount();
  showToast("Account details updated!");
}

function submitContact(e) {
  e.preventDefault();
  showToast("Thank you! Our Royal Concierge will reply within 24 hours.");
  e.target.reset();
}

// Initialize on load
document.addEventListener("DOMContentLoaded", () => {
  initCatalog();
  updateCartBadge();
});
