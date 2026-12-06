const catalog = {
  island: { id: "island", title: "The Island", author: "Mara Bennett", price: 250, stock: 5, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85" },
  "quiet-place": { id: "quiet-place", title: "A Quiet Place", author: "Elena North", price: 220, stock: 3, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85" },
  "small-hours": { id: "small-hours", title: "Small Hours", author: "Theo March", price: 160, stock: 0, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85" },
  "atlas-garden": { id: "atlas-garden", title: "The Atlas Garden", author: "June Wilder", price: 240, stock: 8, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85" },
  "cairo-trilogy": { id: "cairo-trilogy", title: "The Cairo Trilogy", author: "Naguib Mahfouz", price: 480, stock: 6, image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85" },
  "thief-dogs": { id: "thief-dogs", title: "The Thief and the Dogs", author: "Naguib Mahfouz", price: 190, stock: 8, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&w=700&q=85" },
  "yacoubian-building": { id: "yacoubian-building", title: "The Yacoubian Building", author: "Alaa Al Aswany", price: 230, stock: 7, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=85" },
  "zaat": { id: "zaat", title: "Zaat", author: "Sonallah Ibrahim", price: 210, stock: 5, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=700&q=85" },
  "adrift-nile": { id: "adrift-nile", title: "Adrift on the Nile", author: "Naguib Mahfouz", price: 180, stock: 4, image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=700&q=85" },
  "miramar": { id: "miramar", title: "Miramar", author: "Naguib Mahfouz", price: 175, stock: 5, image: "https://images.unsplash.com/photo-1526243741027-444d633d7365?auto=format&fit=crop&w=700&q=85" },
  "open-door": { id: "open-door", title: "The Open Door", author: "Latifa al-Zayyat", price: 200, stock: 4, image: "https://images.unsplash.com/photo-1511108690759-009324a903c1?auto=format&fit=crop&w=700&q=85" },
  "utopia": { id: "utopia", title: "Utopia", author: "Ahmed Khaled Towfik", price: 160, stock: 9, image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=700&q=85" },
  "woman-doctor": { id: "woman-doctor", title: "Memoirs of a Woman Doctor", author: "Nawal El Saadawi", price: 195, stock: 6, image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=700&q=85" },
  "the-days": { id: "the-days", title: "The Days", author: "Taha Hussein", price: 185, stock: 7, image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=700&q=85" },
  "return-spirit": { id: "return-spirit", title: "The Return of the Spirit", author: "Tawfiq al-Hakim", price: 170, stock: 5, image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=700&q=85" },
  "one-hour": { id: "one-hour", title: "One Hour of Us", author: "Yusuf Idris", price: 150, stock: 0, image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=700&q=85" }
};

try {
  const savedCatalog = JSON.parse(localStorage.getItem("ketaby-admin-catalog"));
  if (savedCatalog) {
    Object.keys(catalog).forEach((id) => delete catalog[id]);
    Object.assign(catalog, savedCatalog);
  }
} catch {
  // Keep the built-in catalog if saved data is invalid.
}

function getCart() {
  try {
    return JSON.parse(localStorage.getItem("ketaby-cart")) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("ketaby-cart", JSON.stringify(cart));
  updateCartCount(cart);
}

function getCartQuantity(cart, productId) {
  return cart.find((item) => item.id === productId)?.quantity || 0;
}

function updateCartCount(cart = getCart()) {
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelectorAll(".cart-count").forEach((element) => {
    element.textContent = String(count);
  });
}

function addToCart(productId) {
  const product = catalog[productId];
  if (!product) return;

  if (product.stock === 0) {
    alert(`${product.title} is currently out of stock.`);
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);
  const currentQuantity = existing?.quantity || 0;

  if (currentQuantity >= product.stock) {
    alert(`Only ${product.stock} copies of ${product.title} are available.`);
    return;
  }

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  saveCart(cart);
  refreshProductButtons();
}

function setCartQuantity(productId, quantity) {
  const product = catalog[productId];
  if (!product) return;

  let cart = getCart();
  if (quantity > product.stock) {
    alert(`Only ${product.stock} copies of ${product.title} are available.`);
    quantity = product.stock;
  }

  if (quantity <= 0) {
    cart = cart.filter((item) => item.id !== productId);
  } else {
    const existing = cart.find((item) => item.id === productId);
    if (existing) existing.quantity = quantity;
  }

  saveCart(cart);
  renderCart();
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  saveCart(cart);
  renderCart();
}

function refreshProductButtons() {
  const cart = getCart();
  document.querySelectorAll(".cover-button[data-product-id]").forEach((button) => {
    const product = catalog[button.dataset.productId];
    if (!product) return;

    const quantity = getCartQuantity(cart, product.id);
    if (product.stock === 0) {
      button.textContent = "Out";
      button.disabled = true;
      button.setAttribute("aria-label", `${product.title} is out of stock`);
    } else if (quantity >= product.stock) {
      button.textContent = "Max";
      button.disabled = true;
      button.setAttribute("aria-label", `Maximum available stock reached for ${product.title}`);
    } else {
      button.textContent = "+";
      button.disabled = false;
      button.setAttribute("aria-label", `Add ${product.title} to cart`);
    }
  });
}

const cartCountElement = document.querySelector(".cart-count");
updateCartCount();

document.querySelectorAll(".cover-button[data-product-id]").forEach((button) => {
  button.addEventListener("click", () => addToCart(button.dataset.productId));
});
refreshProductButtons();

    // Grab DOM elements
const loginForm = document.getElementById("login-form");
const signupForm = document.getElementById("signup-form");
const showSignupLink = document.getElementById("show-signup");
const showLoginLink = document.getElementById("show-login");

const loginMessage = document.getElementById("login-message");
const signupMessage = document.getElementById("signup-message");

// Switch to Sign Up form
showSignupLink?.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.remove("active");
  signupForm.classList.add("active");
  clearMessages();
});

// Switch to Login form
showLoginLink?.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.remove("active");
  loginForm.classList.add("active");
  clearMessages();
});

// Handle Sign Up submission
signupForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-password").value;
  const confirmPassword = document.getElementById("signup-confirm").value;

  if (password.length < 6) {
    showMessage(signupMessage, "Password must be at least 6 characters.", "error");
    return;
  }

  if (password !== confirmPassword) {
    showMessage(signupMessage, "Passwords do not match.", "error");
    return;
  }

  // Save user in localStorage (for frontend demo purposes)
  const users = JSON.parse(localStorage.getItem("users")) || [];

  if (users.some((user) => user.email === email)) {
    showMessage(signupMessage, "An account with this email already exists.", "error");
    return;
  }

  users.push({ name, email, password });
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("ketaby-current-user", JSON.stringify({ name, email, password }));

  showMessage(signupMessage, "Account created! Switching to login...", "success");
  signupForm.reset();

  setTimeout(() => {
    signupForm.classList.remove("active");
    loginForm.classList.add("active");
    clearMessages();
  }, 1500);
});

// Handle Login submission
loginForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("login-email").value.trim().toLowerCase();
  const password = document.getElementById("login-password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(
    (user) => user.email === email && user.password === password
  );

  if (validUser) {
    localStorage.setItem("ketaby-current-user", JSON.stringify(validUser));
    showMessage(loginMessage, `Welcome back, ${validUser.name}!`, "success");
    loginForm.reset();
  } else {
    showMessage(loginMessage, "Invalid email or password.", "error");
  }
});

// Helper functions
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = `message ${type}`;
}

function clearMessages() {
  loginMessage.textContent = "";
  signupMessage.textContent = "";
}
// Sample site data (replace with your own pages/content)
const siteItems = [
  {
    title: "The Island",
    description: "Mara Bennett · A sweeping story of memory, distance, and belonging.",
    category: "fiction",
    url: "index.html"
  },
  {
    title: "A Quiet Place",
    description: "Elena North · A contemplative novel for slow afternoons.",
    category: "fiction",
    url: "index.html"
  },
  {
    title: "Small Hours",
    description: "Theo March · Essays on routine, creativity, and time.",
    category: "culture",
    url: "index.html"
  },
  {
    title: "The Atlas Garden",
    description: "June Wilder · A vivid journey through art and place.",
    category: "culture",
    url: "index.html"
  },
  {
    title: "A Life in Letters",
    description: "Samuel Reed · An intimate biography of a twentieth-century writer.",
    category: "biography",
    url: "index.html"
  }
];

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsContainer = document.getElementById("results-container");
const resultsCount = document.getElementById("results-count");
const filterTags = document.querySelectorAll(".tag");

let activeCategory = "all";

// Render matching items
function renderResults() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = siteItems.filter((item) => {
    const matchesCategory =
      activeCategory === "all" || item.category === activeCategory;
    const matchesText =
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);

    return matchesCategory && matchesText;
  });

  resultsCount.textContent = `Showing ${filtered.length} result${
    filtered.length === 1 ? "" : "s"
  }`;

  if (filtered.length === 0) {
    resultsContainer.innerHTML = `
      <div class="no-results">
        No results found for "<strong>${escapeHTML(query)}</strong>". Try another keyword.
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = filtered
    .map(
      (item) => `
      <a href="${item.url}" class="result-card">
        <span class="result-category">${item.category}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </a>
    `
    )
    .join("");
}

// Prevent HTML injection in empty-state message
function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

if (searchForm && searchInput && resultsContainer && resultsCount) {
  // Live filter as user types
  searchInput.addEventListener("input", renderResults);

  // Prevent page reload on submit
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderResults();
  });

  // Category filter buttons
  filterTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      filterTags.forEach((t) => t.classList.remove("active"));
      tag.classList.add("active");
      activeCategory = tag.dataset.category;
      renderResults();
    });
  });

  // Show all items on initial load
  renderResults();
}

function formatEGP(amount) {
  return `${amount.toFixed(2)} EGP`;
}

function renderCart() {
  const cartItems = document.getElementById("cart-items");
  if (!cartItems) return;

  const cart = getCart();
  const validItems = cart.filter((item) => catalog[item.id]);
  let subtotal = 0;
  let unavailable = false;

  if (validItems.length === 0) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <div>
          <h2>Your cart is empty</h2>
          <p>Browse the collection and add a book to get started.</p>
          <a class="primary-button" href="index.html">Explore books</a>
        </div>
      </div>
    `;
  } else {
    cartItems.innerHTML = validItems.map((item) => {
      const product = catalog[item.id];
      const quantity = Math.min(item.quantity, product.stock);
      if (item.quantity > product.stock || product.stock === 0) unavailable = true;
      subtotal += product.price * quantity;

      return `
        <article class="cart-item">
          <img class="cart-item-image" src="${product.image}" alt="${product.title}">
          <div class="cart-item-info">
            <h3>${product.title}</h3>
            <p class="cart-item-author">${product.author}</p>
            <span class="cart-item-price">${formatEGP(product.price)}</span>
          </div>
          <div class="cart-controls">
            <div class="quantity-control" aria-label="Quantity for ${product.title}">
              <button type="button" data-cart-action="decrease" data-product-id="${product.id}" aria-label="Decrease ${product.title} quantity">−</button>
              <input type="text" value="${quantity}" aria-label="${product.title} quantity" readonly>
              <button type="button" data-cart-action="increase" data-product-id="${product.id}" aria-label="Increase ${product.title} quantity" ${quantity >= product.stock ? "disabled" : ""}>+</button>
            </div>
            <button type="button" class="remove-button" data-cart-action="remove" data-product-id="${product.id}">Remove</button>
          </div>
        </article>
      `;
    }).join("");

    cartItems.querySelectorAll("[data-cart-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const productId = button.dataset.productId;
        const action = button.dataset.cartAction;
        const item = getCart().find((entry) => entry.id === productId);

        if (action === "remove") {
          removeFromCart(productId);
        } else if (action === "increase") {
          setCartQuantity(productId, (item?.quantity || 0) + 1);
        } else if (action === "decrease") {
          setCartQuantity(productId, (item?.quantity || 0) - 1);
        }
      });
    });
  }

  const delivery = subtotal === 0 || subtotal >= 1000 ? 0 : 50;
  const activePromo = localStorage.getItem("ketaby-promo") || "";
  const promoRates = { KETABY10: 0.10, BOOKS15: 0.15 };
  const promoRate = promoRates[activePromo] || 0;
  const discount = promoRate > 0 ? subtotal * promoRate : 0;
  const total = subtotal - discount + delivery;

  document.getElementById("cart-subtotal").textContent = formatEGP(subtotal);
  document.getElementById("cart-delivery").textContent = delivery === 0 ? "Free" : formatEGP(delivery);
  document.getElementById("cart-discount").textContent = `-${formatEGP(discount)}`;
  document.getElementById("cart-total").textContent = formatEGP(total);

  const promoRow = document.getElementById("promo-row");
  if (promoRow) promoRow.hidden = discount === 0;

  const promoInput = document.getElementById("promo-code");
  const promoMessage = document.getElementById("promo-message");
  if (promoInput && activePromo) {
    promoInput.value = activePromo;
  }
  if (promoMessage && activePromo && promoRate > 0) {
    promoMessage.textContent = `${activePromo} applied (${promoRate * 100}% off).`;
    promoMessage.className = "promo-message success";
  }

  const stockMessage = document.getElementById("stock-message");
  if (unavailable) {
    stockMessage.textContent = "Some quantities exceed available store stock.";
  } else if (validItems.length > 0) {
    stockMessage.textContent = subtotal >= 1000 ? "You qualify for free delivery." : `${formatEGP(1000 - subtotal)} away from free delivery.`;
  } else {
    stockMessage.textContent = "";
  }

  const checkoutButton = document.getElementById("checkout-button");
  checkoutButton.disabled = validItems.length === 0 || unavailable;
}

renderCart();

const promoForm = document.getElementById("promo-form");
if (promoForm) {
  const promoInput = document.getElementById("promo-code");
  const promoMessage = document.getElementById("promo-message");
  const promoSubmit = promoForm.querySelector("button[type='submit']");
  const activePromo = localStorage.getItem("ketaby-promo") || "";

  if (activePromo && promoSubmit) promoSubmit.textContent = "Remove";

  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const code = promoInput.value.trim().toUpperCase();
    const activeCode = localStorage.getItem("ketaby-promo") || "";
    const validCodes = ["KETABY10", "BOOKS15"];

    if (activeCode && code === activeCode) {
      localStorage.removeItem("ketaby-promo");
      promoInput.value = "";
      promoSubmit.textContent = "Apply";
      promoMessage.textContent = "Promo code removed.";
      promoMessage.className = "promo-message";
      renderCart();
      return;
    }

    if (!validCodes.includes(code)) {
      promoMessage.textContent = "That promo code is not valid.";
      promoMessage.className = "promo-message error";
      return;
    }

    if (getCart().length === 0) {
      promoMessage.textContent = "Add an item to your cart before applying a code.";
      promoMessage.className = "promo-message error";
      return;
    }

    localStorage.setItem("ketaby-promo", code);
    promoSubmit.textContent = "Remove";
    promoMessage.textContent = `${code} applied successfully.`;
    promoMessage.className = "promo-message success";
    renderCart();
  });
}

const checkoutButton = document.getElementById("checkout-button");
if (checkoutButton) {
  checkoutButton.addEventListener("click", () => {
    const cart = getCart().filter((item) => catalog[item.id]);
    if (cart.length === 0) return;

    const now = new Date();
    const order = {
      id: `KT-${now.getFullYear()}-${String(now.getTime()).slice(-6)}`,
      date: now.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
      items: cart.map((item) => ({
        id: item.id,
        title: catalog[item.id].title,
        quantity: item.quantity,
        price: catalog[item.id].price
      })),
      status: "Processing"
    };

    let orders = [];
    try {
      orders = JSON.parse(localStorage.getItem("ketaby-orders")) || [];
    } catch {
      orders = [];
    }

    orders.unshift(order);
    localStorage.setItem("ketaby-orders", JSON.stringify(orders));
    localStorage.setItem("ketaby-last-order", order.id);
    saveCart([]);
    renderCart();

    const successPanel = document.getElementById("checkout-success");
    const orderMessage = document.getElementById("checkout-order-message");
    const trackLink = document.getElementById("track-order-link");
    if (successPanel) {
      successPanel.hidden = false;
      orderMessage.textContent = `Order ${order.id} is now being prepared.`;
      trackLink.href = `track_order.html?order=${encodeURIComponent(order.id)}`;
      successPanel.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });
}

function getCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem("ketaby-current-user"));
  } catch {
    return null;
  }
}

function getProfileOrders() {
  try {
    const savedOrders = JSON.parse(localStorage.getItem("ketaby-orders"));
    if (savedOrders) return savedOrders;
  } catch {
    // Keep the demo data fallback below.
  }

  return [
    { id: "KT-2026-482190", date: "Nov 18, 2026", status: "Delivered", items: [{ title: "The Island", quantity: 1, price: 250 }] },
    { id: "KT-2026-419504", date: "Sep 04, 2026", status: "Delivered", items: [{ title: "A Quiet Place", quantity: 1, price: 220 }] }
  ];
}

function getProfileFavourites() {
  try {
    const saved = JSON.parse(localStorage.getItem("ketaby-favourites"));
    if (saved) return saved;
  } catch {
    // Keep the demo favourites fallback below.
  }

  return ["island", "atlas-garden"];
}

function renderProfile() {
  const profileForm = document.getElementById("profile-form");
  if (!profileForm) return;

  const currentUser = getCurrentUser();
  const name = currentUser?.name || "Book Lover";
  const email = currentUser?.email || "guest@example.com";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  document.getElementById("profile-name").textContent = name;
  document.getElementById("profile-email").textContent = email;
  document.getElementById("profile-avatar").textContent = initials;
  document.getElementById("profile-full-name").value = name === "Book Lover" ? "" : name;
  document.getElementById("profile-full-email").value = email === "guest@example.com" ? "" : email;

  document.querySelectorAll(".profile-menu-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".profile-menu-button").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".profile-section").forEach((section) => section.classList.remove("active"));
      button.classList.add("active");
      document.getElementById(`${button.dataset.profileSection}-section`).classList.add("active");
    });
  });

  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const updatedName = document.getElementById("profile-full-name").value.trim();
    const updatedEmail = document.getElementById("profile-full-email").value.trim().toLowerCase();
    const profileMessage = document.getElementById("profile-message");

    if (!updatedName || !updatedEmail) return;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const savedUser = getCurrentUser();
    if (savedUser) {
      const oldEmail = savedUser.email;
      const userIndex = users.findIndex((user) => user.email === oldEmail);
      if (userIndex >= 0) {
        users[userIndex].name = updatedName;
        users[userIndex].email = updatedEmail;
        localStorage.setItem("users", JSON.stringify(users));
      }

      savedUser.name = updatedName;
      savedUser.email = updatedEmail;
      localStorage.setItem("ketaby-current-user", JSON.stringify(savedUser));
    } else {
      localStorage.setItem("ketaby-current-user", JSON.stringify({ name: updatedName, email: updatedEmail }));
    }

    profileMessage.textContent = "Account details updated.";
    renderProfile();
  });

  const logoutButton = document.getElementById("logout-button");
  logoutButton.addEventListener("click", () => {
    localStorage.removeItem("ketaby-current-user");
    window.location.href = "signup.html";
  });

  const orders = getProfileOrders();
  const ordersList = document.getElementById("orders-list");
  if (orders.length === 0) {
    ordersList.innerHTML = '<div class="profile-empty">You have no previous orders.</div>';
  } else {
    ordersList.innerHTML = orders.map((order) => {
      const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
      const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return `
        <article class="order-card">
          <div>
            <h3>${order.id}</h3>
            <p>${order.date} · ${itemCount} item${itemCount === 1 ? "" : "s"} · ${formatEGP(total)}</p>
          </div>
          <span class="order-status">${order.status}</span>
        </article>
      `;
    }).join("");
  }

  const favouritesList = document.getElementById("favourites-list");
  const favouriteIds = getProfileFavourites();
  const favourites = favouriteIds.map((id) => catalog[id]).filter(Boolean);

  if (favourites.length === 0) {
    favouritesList.innerHTML = '<div class="profile-empty">No favourite books saved yet.</div>';
  } else {
    favouritesList.innerHTML = favourites.map((product) => `
      <article class="favourite-card">
        <img src="${product.image}" alt="${product.title}">
        <div>
          <h3>${product.title}</h3>
          <p>${product.author}</p>
        </div>
        <button type="button" class="favourite-remove" data-remove-favourite="${product.id}" aria-label="Remove ${product.title} from favourites">×</button>
      </article>
    `).join("");

    favouritesList.querySelectorAll("[data-remove-favourite]").forEach((button) => {
      button.addEventListener("click", () => {
        const nextFavourites = getProfileFavourites().filter((id) => id !== button.dataset.removeFavourite);
        localStorage.setItem("ketaby-favourites", JSON.stringify(nextFavourites));
        renderProfile();
      });
    });
  }
}

renderProfile();

function getTrackingOrders() {
  try {
    return JSON.parse(localStorage.getItem("ketaby-orders")) || [];
  } catch {
    return [];
  }
}

function renderTrackingOrder(orderId) {
  const result = document.getElementById("tracking-result");
  if (!result) return;

  const normalizedId = orderId.trim().toUpperCase();
  if (!normalizedId) {
    result.innerHTML = '<div class="tracking-empty">Enter an order number to begin tracking.</div>';
    return;
  }

  const order = getTrackingOrders().find((item) => item.id.toUpperCase() === normalizedId);
  if (!order) {
    result.innerHTML = `<div class="tracking-empty">No order found for <strong>${normalizedId}</strong>. Check the number and try again.</div>`;
    return;
  }

  const statusSteps = ["Processing", "Confirmed", "Shipped", "Delivered"];
  const activeStatus = statusSteps.includes(order.status) ? order.status : "Processing";
  const activeIndex = statusSteps.indexOf(activeStatus);
  const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
  const total = order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  result.innerHTML = `
    <article class="tracking-card">
      <div class="tracking-card-heading">
        <div>
          <h2>${order.id}</h2>
          <p>Placed ${order.date} · ${itemCount} item${itemCount === 1 ? "" : "s"} · ${formatEGP(total)}</p>
        </div>
        <span class="tracking-status">${activeStatus}</span>
      </div>
      <div class="tracking-timeline" aria-label="Order status timeline">
        ${statusSteps.map((step, index) => {
          const state = index < activeIndex ? "complete" : index === activeIndex ? "active" : "";
          return `<div class="tracking-step ${state}">${step}</div>`;
        }).join("")}
      </div>
      <div class="tracking-items">
        ${order.items.map((item) => `
          <div class="tracking-item">
            <span>${item.title} × ${item.quantity}</span>
            <strong>${formatEGP(item.price * item.quantity)}</strong>
          </div>
        `).join("")}
      </div>
    </article>
  `;
}

const trackingForm = document.getElementById("tracking-form");
if (trackingForm) {
  const trackingInput = document.getElementById("tracking-input");
  const urlOrderId = new URLSearchParams(window.location.search).get("order");
  const lastOrderId = localStorage.getItem("ketaby-last-order") || "";
  const initialOrderId = urlOrderId || lastOrderId;

  if (initialOrderId) {
    trackingInput.value = initialOrderId;
    renderTrackingOrder(initialOrderId);
  } else {
    document.getElementById("tracking-result").innerHTML = '<div class="tracking-empty">Enter an order number to begin tracking.</div>';
  }

  trackingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    renderTrackingOrder(trackingInput.value);
  });
}

const bookDescriptions = {
  "cairo-trilogy": "A sweeping family saga set in Cairo across three generations, tracing changing values, politics, and relationships through the lives of the al-Jawad family.",
  "thief-dogs": "A tense psychological novel about a recently released thief seeking revenge in Cairo, while confronting betrayal, loneliness, and a society that has moved on.",
  "yacoubian-building": "An influential portrait of people living in and around a fading downtown Cairo building, exploring ambition, desire, prejudice, and social change.",
  "zaat": "A sharp chronicle of Egyptian society following Zaat from a small girl to adulthood, told through a collage of domestic life and public media.",
  "adrift-nile": "A darkly comic story of an illicit gathering on a houseboat, where a group of friends confront addiction, boredom, politics, and aimlessness.",
  miramar: "Multiple narrators reveal the tensions surrounding a young servant who arrives at a seaside Alexandria pension, creating a layered social portrait.",
  "open-door": "A landmark novel about a young Egyptian woman pursuing education and political independence during a period of profound social transformation.",
  utopia: "A dystopian novel contrasting a gated, prosperous Egypt with a harsh outside world and the dangerous ambitions of a privileged young man.",
  "woman-doctor": "An intimate autobiographical novel about a young woman's path through medical training and the personal and social pressures she faces.",
  "the-days": "The widely celebrated memoir of Taha Hussein, recalling childhood, loss, and the pursuit of knowledge with warmth and vivid detail.",
  "return-spirit": "A coming-of-age story set along the Nile that reflects on youth, tradition, artistic ambition, and the awakening of a new generation.",
  "one-hour": "A collection of powerful short fiction by Yusuf Idris, capturing everyday Egyptian characters with realism, humor, and emotional force."
};

function getBookReviews(productId) {
  try {
    const reviews = JSON.parse(localStorage.getItem("ketaby-reviews")) || {};
    return reviews[productId] || [];
  } catch {
    return [];
  }
}

function saveBookReview(productId, text) {
  let reviews = {};
  try {
    reviews = JSON.parse(localStorage.getItem("ketaby-reviews")) || {};
  } catch {
    reviews = {};
  }

  const currentUser = getCurrentUser();
  reviews[productId] = reviews[productId] || [];
  reviews[productId].unshift({
    name: currentUser?.name || "Book Lover",
    text,
    date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
  });
  localStorage.setItem("ketaby-reviews", JSON.stringify(reviews));
}

const catalogFilters = document.querySelectorAll(".catalog-filter");
if (catalogFilters.length > 0) {
  const catalogGrid = document.querySelector(".catalog-grid");

  if (catalogGrid) {
    catalogGrid.querySelectorAll(".book-card").forEach((card) => {
      const button = card.querySelector(".cover-button");
      const productId = button?.dataset.productId;
      const product = catalog[productId];

      if (!product) {
        card.remove();
        return;
      }

      card.querySelector(".book-info h3").textContent = product.title;
      card.querySelector(".author").textContent = product.author;
      card.querySelector(".price").textContent = formatEGP(product.price);
      card.querySelector("img").src = product.image;
      card.querySelector("img").alt = product.title;
    });

    const knownIds = new Set(Array.from(catalogGrid.querySelectorAll(".cover-button[data-product-id]"), (button) => button.dataset.productId));
    Object.values(catalog).forEach((product) => {
      if (knownIds.has(product.id) || ["island", "quiet-place", "small-hours", "atlas-garden"].includes(product.id)) return;

      const card = document.createElement("article");
      card.className = "book-card";
      card.dataset.category = "fiction";
      card.innerHTML = `
        <div class="cover">
          <img src="${product.image}" alt="${product.title}">
          <button class="cover-button" data-product-id="${product.id}" aria-label="Add ${product.title} to cart">+</button>
        </div>
        <div class="book-info">
          <h3>${product.title}</h3>
          <p class="author">${product.author}</p>
          <div class="price-row"><span class="price">${formatEGP(product.price)}</span></div>
        </div>
      `;
      catalogGrid.appendChild(card);
    });

    catalogGrid.querySelectorAll(".cover-button[data-product-id]").forEach((button) => {
      button.addEventListener("click", () => addToCart(button.dataset.productId));
    });
    refreshProductButtons();
  }

  catalogFilters.forEach((filter) => {
    filter.addEventListener("click", () => {
      catalogFilters.forEach((item) => item.classList.remove("active"));
      filter.classList.add("active");

      const selectedCategory = filter.dataset.catalogFilter;
      document.querySelectorAll(".catalog-grid .book-card").forEach((card) => {
        card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
      });
    });
  });

  const modal = document.createElement("dialog");
  modal.className = "book-modal";
  modal.setAttribute("aria-label", "Book details and reviews");
  modal.innerHTML = `
    <div class="modal-layout">
      <div class="modal-cover"><img id="modal-book-image" src="" alt=""></div>
      <div class="modal-content">
        <div class="modal-top">
          <div><h2 id="modal-book-title"></h2><p id="modal-book-author" class="modal-author"></p></div>
          <button type="button" class="modal-close" aria-label="Close book details">×</button>
        </div>
        <p id="modal-book-description" class="book-description"></p>
        <h3 class="review-heading">Reader reviews</h3>
        <div id="modal-review-list" class="review-list"></div>
        <form id="modal-review-form" class="review-form">
          <textarea id="modal-review-text" placeholder="Share your thoughts about this book..." required></textarea>
          <button type="submit" class="review-submit">Post review</button>
        </form>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  let activeProductId = "";

  const renderModalReviews = (productId) => {
    const reviewList = document.getElementById("modal-review-list");
    const reviews = getBookReviews(productId);

    reviewList.innerHTML = reviews.length
      ? reviews.map((review) => `
          <article class="review-item">
            <strong>${review.name} · ${review.date}</strong>
            <p>${review.text.replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", "\"": "&quot;" })[character])}</p>
          </article>
        `).join("")
      : '<p class="modal-author">No reviews yet. Be the first to share a thought.</p>';
  };

  document.querySelectorAll(".catalog-grid .book-card").forEach((card) => {
    const button = card.querySelector(".cover-button");
    const productId = button.dataset.productId;
    const product = catalog[productId];
    if (!product) return;

    const reviewCount = getBookReviews(productId).length;
    const details = document.createElement("div");
    details.className = "book-actions";
    details.innerHTML = `<button type="button" class="book-details-button">Read about &amp; review</button><span class="book-review-count">${reviewCount} review${reviewCount === 1 ? "" : "s"}</span>`;
    card.querySelector(".book-info").appendChild(details);

    details.querySelector(".book-details-button").addEventListener("click", () => {
      activeProductId = productId;
      document.getElementById("modal-book-image").src = product.image;
      document.getElementById("modal-book-image").alt = product.title;
      document.getElementById("modal-book-title").textContent = product.title;
      document.getElementById("modal-book-author").textContent = product.author;
      document.getElementById("modal-book-description").textContent = bookDescriptions[productId] || `Discover ${product.title}, a selection in our Egyptian literature collection.`;
      document.getElementById("modal-review-text").value = "";
      renderModalReviews(productId);
      modal.showModal();
    });
  });

  modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  document.getElementById("modal-review-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const textArea = document.getElementById("modal-review-text");
    const text = textArea.value.trim();
    if (!text || !activeProductId) return;

    saveBookReview(activeProductId, text);
    renderModalReviews(activeProductId);
    textArea.value = "";

    const card = document.querySelector(`.catalog-grid [data-product-id="${activeProductId}"]`)?.closest(".book-card");
    if (card) {
      const count = getBookReviews(activeProductId).length;
      card.querySelector(".book-review-count").textContent = `${count} review${count === 1 ? "" : "s"}`;
    }
  });
}

function getAdminOrders() {
  try {
    return JSON.parse(localStorage.getItem("ketaby-orders")) || [];
  } catch {
    return [];
  }
}

function saveAdminCatalog() {
  localStorage.setItem("ketaby-admin-catalog", JSON.stringify(catalog));
}

function getStockStatus(stock) {
  if (stock === 0) return ["Out", "out"];
  if (stock <= 2) return ["Low stock", "low"];
  return ["In stock", ""];
}

function openAdminSection(sectionName) {
  document.querySelectorAll(".admin-menu-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.adminSection === sectionName);
  });
  document.querySelectorAll(".admin-section").forEach((section) => {
    section.classList.toggle("active", section.id === `${sectionName}-section`);
  });
  const title = sectionName === "books" ? "Books & stock" : sectionName === "orders" ? "Customer orders" : sectionName === "customers" ? "Customers" : "Overview";
  document.getElementById("admin-page-title").textContent = title;
}

function renderAdminDashboard() {
  const dashboard = document.querySelector(".admin-page");
  if (!dashboard) return;

  const orders = getAdminOrders();
  let customers = [];
  try {
    customers = JSON.parse(localStorage.getItem("users")) || [];
  } catch {
    customers = [];
  }
  const products = Object.values(catalog);
  const lowStock = products.filter((product) => product.stock <= 2);

  document.getElementById("admin-book-count").textContent = String(products.length);
  document.getElementById("admin-low-stock").textContent = String(lowStock.length);
  document.getElementById("admin-order-count").textContent = String(orders.length);
  document.getElementById("admin-customer-count").textContent = String(customers.length);

  document.getElementById("admin-low-stock-list").innerHTML = lowStock.length
    ? lowStock.slice(0, 5).map((product) => `
        <div class="admin-list-row">
          <div><strong>${product.title}</strong><small>${product.author}</small></div>
          <span class="stock-badge ${product.stock === 0 ? "out" : "low"}">${product.stock} copies</span>
        </div>
      `).join("")
    : '<div class="admin-list-row"><small>All books have sufficient stock.</small></div>';

  document.getElementById("admin-recent-orders").innerHTML = orders.length
    ? orders.slice(0, 5).map((order) => `
        <div class="admin-list-row">
          <div><strong>${order.id}</strong><small>${order.date} · ${order.status}</small></div>
          <span class="order-status-badge">${order.status}</span>
        </div>
      `).join("")
    : '<div class="admin-list-row"><small>No customer orders placed yet.</small></div>';
}

function renderAdminBooks(query = "") {
  const table = document.getElementById("admin-books-table");
  if (!table) return;

  const normalizedQuery = query.trim().toLowerCase();
  const products = Object.values(catalog).filter((product) =>
    !normalizedQuery || product.title.toLowerCase().includes(normalizedQuery) || product.author.toLowerCase().includes(normalizedQuery)
  );

  table.innerHTML = products.length
    ? products.map((product) => {
        const [statusText, statusClass] = getStockStatus(product.stock);
        return `
          <tr>
            <td><div class="admin-book-name"><img src="${product.image}" alt="${product.title}"><div><strong>${product.title}</strong><small>${product.author}</small></div></div></td>
            <td>${formatEGP(product.price)}</td>
            <td><input class="admin-inline-stock" type="number" min="0" value="${product.stock}" data-admin-stock-id="${product.id}" aria-label="Stock for ${product.title}"></td>
            <td><span class="stock-badge ${statusClass}">${statusText}</span></td>
            <td><div class="admin-action-group"><button type="button" class="admin-row-button" data-admin-edit="${product.id}">Edit</button><button type="button" class="admin-remove-button" data-admin-remove="${product.id}">Remove</button></div></td>
          </tr>
        `;
      }).join("")
    : '<tr><td colspan="5">No matching books found.</td></tr>';

  table.querySelectorAll("[data-admin-stock-id]").forEach((input) => {
    input.addEventListener("change", () => {
      const product = catalog[input.dataset.adminStockId];
      if (!product) return;
      product.stock = Math.max(0, Number(input.value) || 0);
      saveAdminCatalog();
      renderAdminBooks(document.getElementById("admin-book-search").value);
      renderAdminDashboard();
    });
  });

  table.querySelectorAll("[data-admin-edit]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = catalog[button.dataset.adminEdit];
      if (!product) return;
      document.getElementById("admin-edit-id").value = product.id;
      document.getElementById("admin-book-title").value = product.title;
      document.getElementById("admin-book-author").value = product.author;
      document.getElementById("admin-book-price").value = product.price;
      document.getElementById("admin-book-stock").value = product.stock;
      document.getElementById("admin-book-image").value = product.image;
      document.getElementById("admin-book-form-wrap").hidden = false;
      document.getElementById("admin-book-title").focus();
    });
  });

  table.querySelectorAll("[data-admin-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      const product = catalog[button.dataset.adminRemove];
      if (!product || !window.confirm(`Remove ${product.title} from the catalog?`)) return;
      delete catalog[product.id];
      saveAdminCatalog();
      renderAdminBooks(document.getElementById("admin-book-search").value);
      renderAdminDashboard();
    });
  });
}

function renderAdminOrders() {
  const table = document.getElementById("admin-orders-table");
  if (!table) return;

  const orders = getAdminOrders();
  table.innerHTML = orders.length
    ? orders.map((order) => {
        const itemCount = order.items.reduce((total, item) => total + item.quantity, 0);
        return `
          <tr>
            <td><strong>${order.id}</strong></td>
            <td>${order.date}</td>
            <td>${itemCount} item${itemCount === 1 ? "" : "s"}</td>
            <td><span class="order-status-badge">${order.status}</span></td>
            <td><select class="admin-order-select" data-admin-order-status="${order.id}" aria-label="Status for ${order.id}"><option>Processing</option><option>Confirmed</option><option>Shipped</option><option>Delivered</option></select></td>
          </tr>
        `;
      }).join("")
    : '<tr><td colspan="5">No customer orders have been placed yet.</td></tr>';

  table.querySelectorAll("[data-admin-order-status]").forEach((select) => {
    const order = orders.find((item) => item.id === select.dataset.adminOrderStatus);
    if (order) select.value = order.status;
    select.addEventListener("change", () => {
      order.status = select.value;
      localStorage.setItem("ketaby-orders", JSON.stringify(orders));
      renderAdminOrders();
      renderAdminDashboard();
    });
  });
}

function renderAdminCustomers() {
  const table = document.getElementById("admin-customers-table");
  if (!table) return;

  let customers = [];
  try {
    customers = JSON.parse(localStorage.getItem("users")) || [];
  } catch {
    customers = [];
  }
  const orders = getAdminOrders();

  table.innerHTML = customers.length
    ? customers.map((customer) => `
        <tr><td><strong>${customer.name}</strong></td><td>${customer.email}</td><td>${orders.length}</td></tr>
      `).join("")
    : '<tr><td colspan="3">No registered customers yet.</td></tr>';
}

const adminPage = document.querySelector(".admin-page");
if (adminPage) {
  document.querySelectorAll(".admin-menu-button").forEach((button) => {
    button.addEventListener("click", () => openAdminSection(button.dataset.adminSection));
  });

  document.querySelectorAll("[data-open-section]").forEach((button) => {
    button.addEventListener("click", () => openAdminSection(button.dataset.openSection));
  });

  document.getElementById("admin-add-book").addEventListener("click", () => {
    document.getElementById("admin-book-form").reset();
    document.getElementById("admin-edit-id").value = "";
    document.getElementById("admin-book-form-wrap").hidden = false;
  });

  document.getElementById("admin-cancel-book").addEventListener("click", () => {
    document.getElementById("admin-book-form-wrap").hidden = true;
  });

  document.getElementById("admin-book-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const editId = document.getElementById("admin-edit-id").value;
    const title = document.getElementById("admin-book-title").value.trim();
    const author = document.getElementById("admin-book-author").value.trim();
    const price = Number(document.getElementById("admin-book-price").value);
    const stock = Math.max(0, Number(document.getElementById("admin-book-stock").value) || 0);
    const image = document.getElementById("admin-book-image").value.trim() || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=700&q=85";

    if (editId) {
      catalog[editId] = { ...catalog[editId], title, author, price, stock, image };
    } else {
      const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || `book-${Date.now()}`;
      catalog[id] = { id, title, author, price, stock, image };
    }

    saveAdminCatalog();
    document.getElementById("admin-book-form-wrap").hidden = true;
    renderAdminBooks(document.getElementById("admin-book-search").value);
    renderAdminDashboard();
  });

  document.getElementById("admin-book-search").addEventListener("input", (event) => {
    renderAdminBooks(event.target.value);
  });

  renderAdminDashboard();
  renderAdminBooks();
  renderAdminOrders();
  renderAdminCustomers();
}