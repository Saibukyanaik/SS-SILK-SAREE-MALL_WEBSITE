// ================= SHOP SETTINGS =================
// Online payment: fill these in when your UPI details are ready.
//   UPI_ID   - your UPI ID, for example "ssmall@ybl" (PhonePe) or "ssmall@okaxis" (Google Pay)
//   UPI_NAME - the name customers see in their payment app
//   QR_IMAGE - your payment QR code image file, for example "payment-qr.png",
//              uploaded next to index.html. Leave "" to show "QR code coming soon".
const UPI_ID = "9182042612@ptsbi";
const UPI_NAME = "Bukya Naik";
const QR_IMAGE = "payment-qr.png";
// WhatsApp number that receives orders: country code + number, digits only.
const WHATSAPP_NUMBER = "919182042612";
// Orders arrive within this many days.
const DELIVERY_DAYS = 7;
// ================================================


const products = [
  {
    id: 1,
    name: "Green Kanchipuram Silk",
    category: "Silk",
    detail: "Traditional green and gold",
    price: 8490,
    tag: "Bestseller",
    image: "https://arrssilks.com/cdn/shop/files/arr_m3_jpg.jpg?v=1777986710&width=1200"
  },
  {
    id: 2,
    name: "Royal Red Bridal",
    category: "Bridal",
    detail: "Rich red silk and gold",
    price: 12990,
    tag: "Wedding Edit",
    image: "https://res.cloudinary.com/jerrick/image/upload/c_scale%2Cf_jpg%2Cq_auto/67c0576828460f001df81508.png"
  },
  {
    id: 3,
    name: "Banarasi Gold Zari",
    category: "Silk",
    detail: "Traditional Banarasi weave",
    price: 6990,
    tag: "New Arrival",
    image: "https://www.holyweaves.com/cdn/shop/files/bridal-red-design-faithful-retry.png?v=1774088559&width=2048"
  },
  {
    id: 4,
    name: "Mint Floral Designer",
    category: "Designer",
    detail: "Pastel floral embroidery",
    price: 4590,
    tag: "Limited Edit",
    image: "https://mangaldeep.co.in/cdn/shop/files/7812.jpg?v=1766999398&width=1445"
  },
  {
    id: 5,
    name: "White Handloom Cotton",
    category: "Cotton",
    detail: "Classic handloom style",
    price: 2490,
    tag: "Everyday",
    image: "https://www.indidha.com/cdn/shop/articles/beat-the-heat-in-style-the-ultimate-guide-to-handloom-cotton-sarees-for-summer-2025-41155486.jpg?v=1751176130"
  },
  {
    id: 6,
    name: "Blue Printed Cotton",
    category: "Cotton",
    detail: "Beautiful printed design",
    price: 2890,
    tag: "Craft Classic",
    image: "https://chidiyaa.com/cdn/shop/files/8_6bcf9d67-54d1-467c-855c-f6cdbd503671.jpg?v=1781677462&width=960"
  },
  {
    id: 7,
    name: "Pink Kanchipuram",
    category: "Silk",
    detail: "Pink and gold brocade",
    price: 7890,
    tag: "Celebration",
    image: "https://s3.ap-south-1.amazonaws.com/mahalekshmi-silks-dev/public/uploads/light-hot-pink-kanchipuram-silk-brocade-saree-full-look_1776768018931.jpg"
  },
  {
    id: 8,
    name: "Pastel Pink Designer",
    category: "Designer",
    detail: "Mirror work and embroidery",
    price: 3890,
    tag: "Just Arrived",
    image: "https://pritikavora.com/cdn/shop/files/PVL1554-01_1400x.jpg?v=1770018776"
  }
];

let activeFilter = "All";

const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const toast = document.getElementById("toast");

function money(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

window.handleImageError = function (image) {
  image.onerror = null;
  image.src =
    "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=900&q=85";
};

function renderProducts() {
  if (!grid) return;

  const searchTerm = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  const filteredProducts = products.filter(product => {
    const matchesCategory =
      activeFilter === "All" ||
      product.category.toLowerCase() === activeFilter.toLowerCase();

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm) ||
      product.detail.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  if (filteredProducts.length === 0) {
    grid.innerHTML = `
      <div class="empty-products">
        <h3>No sarees found</h3>
        <p>Try another search or category.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <img
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="handleImageError(this)"
        >
        <span class="product-tag">${product.tag}</span>
      </div>

      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <p>${product.detail}</p>

        <div class="product-bottom">
          <strong>${money(product.price)}</strong>
          <button
            class="add-to-cart"
            data-product-id="${product.id}"
            type="button"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </article>
  `).join("");
}

// Category filters
const filters = document.getElementById("filters");

if (filters) {
  filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    activeFilter =
      button.dataset.category ||
      button.dataset.filter ||
      button.textContent.trim();

    filters.querySelectorAll("button").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    renderProducts();
  });
}

// ---------- Shopping bag ----------
// The bag is saved in the browser, so it is still there after a refresh.
const BAG_KEY = "ssBag";

function loadBag() {
  try {
    const saved = JSON.parse(localStorage.getItem(BAG_KEY)) || [];
    return saved.filter(line => products.some(p => p.id === line.id) && line.qty > 0);
  } catch (e) {
    return [];
  }
}

let bag = loadBag();

const bagDrawer = document.getElementById("bagDrawer");
const bagOverlay = document.getElementById("bagOverlay");
const bagItems = document.getElementById("bagItems");
const bagFoot = document.getElementById("bagFoot");
const bagTotal = document.getElementById("bagTotal");

function saveBag() {
  localStorage.setItem(BAG_KEY, JSON.stringify(bag));
}

function addToBag(productId) {
  const line = bag.find(item => item.id === productId);
  if (line) {
    line.qty++;
  } else {
    bag.push({ id: productId, qty: 1 });
  }
  saveBag();
  renderBag();
}

function changeQty(productId, change) {
  const line = bag.find(item => item.id === productId);
  if (!line) return;
  line.qty += change;
  if (line.qty <= 0) {
    bag = bag.filter(item => item.id !== productId);
  }
  saveBag();
  renderBag();
}

function removeFromBag(productId) {
  bag = bag.filter(item => item.id !== productId);
  saveBag();
  renderBag();
}

function renderBag() {
  const count = bag.reduce((sum, line) => sum + line.qty, 0);
  const cartElement = document.getElementById("cartCount");
  if (cartElement) cartElement.textContent = count;

  if (!bagItems) return;

  if (bag.length === 0) {
    bagItems.innerHTML = `
      <div class="bag-empty">
        Your bag is empty.<br>Add a saree you love to see it here.
      </div>
    `;
    if (bagFoot) bagFoot.style.display = "none";
    return;
  }

  let total = 0;
  bagItems.innerHTML = bag.map(line => {
    const product = products.find(item => item.id === line.id);
    total += product.price * line.qty;
    return `
      <div class="bag-item">
        <img src="${product.image}" alt="${product.name}" onerror="handleImageError(this)">
        <div>
          <h3>${product.name}</h3>
          <small>${product.category} · ${money(product.price)} each</small>
          <div class="bag-item-row">
            <div class="qty">
              <button type="button" data-bag-action="minus" data-product-id="${product.id}" aria-label="Decrease quantity">−</button>
              <span>${line.qty}</span>
              <button type="button" data-bag-action="plus" data-product-id="${product.id}" aria-label="Increase quantity">+</button>
            </div>
            <span class="bag-price">${money(product.price * line.qty)}</span>
          </div>
          <button class="bag-remove" type="button" data-bag-action="remove" data-product-id="${product.id}">Remove</button>
        </div>
      </div>
    `;
  }).join("");

  if (bagFoot) bagFoot.style.display = "";
  if (bagTotal) bagTotal.textContent = money(total);
}

function openBag() {
  if (!bagDrawer) return;
  renderBag();
  if (currentStep === "confirm") showStep("bag");
  bagDrawer.classList.add("open");
  bagDrawer.setAttribute("aria-hidden", "false");
  if (bagOverlay) bagOverlay.classList.add("open");
  document.body.classList.add("bag-open");
}

function closeBag() {
  if (!bagDrawer) return;
  bagDrawer.classList.remove("open");
  bagDrawer.setAttribute("aria-hidden", "true");
  if (bagOverlay) bagOverlay.classList.remove("open");
  document.body.classList.remove("bag-open");
}

const bagBtn = document.getElementById("bagBtn");
if (bagBtn) bagBtn.addEventListener("click", openBag);

const bagClose = document.getElementById("bagClose");
if (bagClose) bagClose.addEventListener("click", closeBag);
if (bagOverlay) bagOverlay.addEventListener("click", closeBag);

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeBag();
});

if (bagItems) {
  bagItems.addEventListener("click", event => {
    const button = event.target.closest("[data-bag-action]");
    if (!button) return;
    const productId = Number(button.dataset.productId);
    const action = button.dataset.bagAction;
    if (action === "plus") changeQty(productId, 1);
    if (action === "minus") changeQty(productId, -1);
    if (action === "remove") removeFromBag(productId);
  });
}

// ---------- Checkout ----------
const bagTitle = document.getElementById("bagTitle");
const bagBack = document.getElementById("bagBack");
const bagView = document.getElementById("bagView");
const checkoutView = document.getElementById("checkoutView");
const payView = document.getElementById("payView");
const confirmView = document.getElementById("confirmView");
const checkoutError = document.getElementById("checkoutError");

let currentStep = "bag";
let pendingOrder = null;

function bagTotalAmount() {
  return bag.reduce((sum, line) => {
    const product = products.find(item => item.id === line.id);
    return sum + (product ? product.price * line.qty : 0);
  }, 0);
}

function showStep(step) {
  currentStep = step;
  const views = { bag: bagView, checkout: checkoutView, pay: payView, confirm: confirmView };
  Object.entries(views).forEach(([name, view]) => {
    if (view) view.hidden = name !== step;
  });
  const titles = { bag: "Your bag", checkout: "Checkout", pay: "Pay online", confirm: "Order placed" };
  if (bagTitle) bagTitle.textContent = titles[step];
  if (bagBack) bagBack.hidden = !(step === "checkout" || step === "pay");
  const drawerBody = document.querySelector("#bagDrawer .bag-view:not([hidden]) .checkout-body, #bagDrawer .bag-view:not([hidden]) .confirm-body");
  if (drawerBody) drawerBody.scrollTop = 0;
}

function makeOrderId() {
  const d = new Date();
  const datePart = String(d.getFullYear()).slice(2) +
    String(d.getMonth() + 1).padStart(2, "0") +
    String(d.getDate()).padStart(2, "0");
  return "SS" + datePart + Math.floor(1000 + Math.random() * 9000);
}

function deliveryDateText() {
  const date = new Date();
  date.setDate(date.getDate() + DELIVERY_DAYS);
  return "By " + date.toLocaleDateString("en-IN", {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

function readCheckoutForm() {
  const fields = {
    name: document.getElementById("coName"),
    phone: document.getElementById("coPhone"),
    address: document.getElementById("coAddress"),
    pin: document.getElementById("coPin")
  };
  const values = {};
  const problems = [];
  Object.entries(fields).forEach(([key, field]) => {
    values[key] = field.value.trim();
    field.classList.remove("invalid");
  });

  if (values.name.length < 2) { problems.push("your name"); fields.name.classList.add("invalid"); }
  if (!/^[6-9]\d{9}$/.test(values.phone)) { problems.push("a valid 10-digit mobile number"); fields.phone.classList.add("invalid"); }
  if (values.address.length < 10) { problems.push("your full address"); fields.address.classList.add("invalid"); }
  if (!/^[1-9]\d{5}$/.test(values.pin)) { problems.push("a valid 6-digit PIN code"); fields.pin.classList.add("invalid"); }

  const checked = checkoutView.querySelector('input[name="payment"]:checked');
  values.payment = checked ? checked.value : "cod";
  return { values, problems };
}

function upiLink(scheme, order) {
  const params = new URLSearchParams({
    pa: UPI_ID,
    pn: UPI_NAME,
    am: order.total.toFixed(2),
    cu: "INR",
    tn: "Order " + order.id
  });
  return scheme + "?" + params.toString();
}

function setupPayView(order) {
  document.getElementById("payAmount").textContent = money(order.total);

  const qrImage = document.getElementById("qrImage");
  const qrPlaceholder = document.getElementById("qrPlaceholder");
  if (QR_IMAGE) {
    qrImage.src = QR_IMAGE;
    qrImage.hidden = false;
    qrPlaceholder.hidden = true;
  } else {
    qrImage.hidden = true;
    qrPlaceholder.hidden = false;
  }

  const phonePeBtn = document.getElementById("phonePeBtn");
  const gPayBtn = document.getElementById("gPayBtn");
  const upiNote = document.getElementById("upiNote");
  if (UPI_ID) {
    phonePeBtn.href = upiLink("phonepe://pay", order);
    gPayBtn.href = upiLink("tez://upi/pay", order);
    phonePeBtn.classList.remove("disabled");
    gPayBtn.classList.remove("disabled");
    upiNote.textContent = "The app buttons work on your phone. On a computer, scan the QR code instead.";
  } else {
    phonePeBtn.href = "#";
    gPayBtn.href = "#";
    phonePeBtn.classList.add("disabled");
    gPayBtn.classList.add("disabled");
    upiNote.textContent = "Online payment will be available soon. Please go back and choose Cash on Delivery for now.";
  }
  document.getElementById("paidBtn").disabled = !(UPI_ID || QR_IMAGE);
}

function orderMessage(order) {
  const lines = [
    "*New order " + order.id + "*",
    "",
    ...order.items.map(item =>
      "• " + item.name + " x " + item.qty + " = " + money(item.price * item.qty)
    ),
    "",
    "*Total: " + money(order.total) + "*",
    "Payment: " + (order.payment === "cod" ? "Cash on Delivery" : "Online (UPI) - customer says paid, please verify"),
    "",
    "Name: " + order.customer.name,
    "Mobile: " + order.customer.phone,
    "Address: " + order.customer.address,
    "PIN code: " + order.customer.pin,
    "",
    "Estimated delivery: " + order.estimatedDelivery
  ];
  return lines.join("\n");
}

function whatsappLink(order) {
  return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(orderMessage(order));
}

function completeOrder(order) {
  const saved = JSON.parse(localStorage.getItem("ssOrders") || "[]");
  saved.push(order);
  localStorage.setItem("ssOrders", JSON.stringify(saved));

  document.getElementById("confirmName").textContent = order.customer.name;
  document.getElementById("confirmOrderId").textContent = order.id;
  document.getElementById("confirmTotal").textContent = money(order.total);
  document.getElementById("confirmDelivery").textContent = order.estimatedDelivery;
  document.getElementById("confirmPhone").textContent = order.customer.phone;

  const isCod = order.payment === "cod";
  document.getElementById("confirmPayment").textContent = isCod ? "Cash on Delivery" : "Online (UPI)";
  document.getElementById("confirmTotalLabel").textContent = isCod ? "Amount to pay on delivery" : "Amount paid";
  document.getElementById("confirmPayNote").textContent = isCod
    ? ""
    : "We will check your payment and confirm your order shortly. ";

  const waLink = whatsappLink(order);
  const whatsappBtn = document.getElementById("whatsappBtn");
  if (whatsappBtn) whatsappBtn.href = waLink;
  // Open WhatsApp with the order ready to send. If the browser blocks
  // the new tab, the customer can use the button on the confirmation screen.
  window.open(waLink, "_blank", "noopener");

  bag = [];
  saveBag();
  renderBag();
  checkoutView.reset();
  pendingOrder = null;
  showStep("confirm");
}

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (bag.length === 0) return;
    document.getElementById("checkoutTotal").textContent = money(bagTotalAmount());
    if (checkoutError) checkoutError.textContent = "";
    showStep("checkout");
  });
}

if (checkoutView) {
  checkoutView.addEventListener("input", event => {
    event.target.classList.remove("invalid");
  });

  checkoutView.addEventListener("submit", event => {
    event.preventDefault();
    const { values, problems } = readCheckoutForm();
    if (problems.length) {
      checkoutError.textContent = "Please enter " + problems.join(", ") + ".";
      return;
    }
    checkoutError.textContent = "";

    const order = {
      id: makeOrderId(),
      placedAt: new Date().toISOString(),
      items: bag.map(line => {
        const product = products.find(item => item.id === line.id);
        return { id: line.id, name: product.name, price: product.price, qty: line.qty };
      }),
      total: bagTotalAmount(),
      payment: values.payment,
      customer: { name: values.name, phone: values.phone, address: values.address, pin: values.pin },
      estimatedDelivery: deliveryDateText()
    };

    if (values.payment === "cod") {
      completeOrder(order);
    } else {
      pendingOrder = order;
      setupPayView(order);
      showStep("pay");
    }
  });
}

const paidBtn = document.getElementById("paidBtn");
if (paidBtn) {
  paidBtn.addEventListener("click", () => {
    if (pendingOrder) completeOrder(pendingOrder);
  });
}

if (bagBack) {
  bagBack.addEventListener("click", () => {
    if (currentStep === "pay") showStep("checkout");
    else showStep("bag");
  });
}

const continueShoppingBtn = document.getElementById("continueShoppingBtn");
if (continueShoppingBtn) {
  continueShoppingBtn.addEventListener("click", () => {
    closeBag();
    showStep("bag");
  });
}

// Add to bag buttons on the product cards
if (grid) {
  grid.addEventListener("click", event => {
    const button = event.target.closest(".add-to-cart");
    if (!button) return;

    const productId = Number(button.dataset.productId);
    const product = products.find(item => item.id === productId);
    if (!product) return;

    addToBag(productId);
    showToast(`${product.name} added to your bag!`);
  });
}

// Product search
if (searchInput) {
  searchInput.addEventListener("input", renderProducts);
}

// Search focus button
const searchFocus = document.getElementById("searchFocus");

if (searchFocus && searchInput) {
  searchFocus.addEventListener("click", () => {
    searchInput.focus();
  });
}

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuToggle.classList.toggle("active");
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.classList.remove("active");
    });
  });
}

// Category links
document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    activeFilter = link.dataset.categoryLink;
    renderProducts();

    const shopSection = document.getElementById("shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");

if (newsletterForm) {
  newsletterForm.addEventListener("submit", event => {
    event.preventDefault();
    showToast("Thank you for subscribing!");
    newsletterForm.reset();
  });
}

// Footer year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Scroll reveal animation
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal").forEach(element => {
    revealObserver.observe(element);
  });
}

// Initial product display
renderProducts();
renderBag();
