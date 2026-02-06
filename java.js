const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const navBackdrop = document.querySelector(".nav-backdrop");
const links = document.querySelectorAll(".site-nav a");
const yearEl = document.getElementById("year");
const form = document.getElementById("contact-form");
const statusEl = document.querySelector(".form-status");
const productGrid = document.getElementById("product-grid");
const cartCountEl = document.getElementById("cart-count");
const cartModal = document.getElementById("cart-modal");
const openCartBtn = document.getElementById("open-cart");
const closeCartBtn = document.getElementById("close-cart");
const cartItemsEl = document.getElementById("cart-items");
const cartTotalEl = document.getElementById("cart-total");
const checkoutName = document.getElementById("checkout-emri");
const checkoutPhone = document.getElementById("checkout-telefoni");
const checkoutWhatsApp = document.getElementById("checkout-whatsapp");
const adminOpenBtn = document.getElementById("open-admin");
const adminCloseBtn = document.getElementById("close-admin");
const adminModal = document.getElementById("admin-modal");
const adminId = document.getElementById("admin-id");
const adminName = document.getElementById("admin-name");
const adminDesc = document.getElementById("admin-desc");
const adminPrice = document.getElementById("admin-price");
const adminImage = document.getElementById("admin-image");
const adminImageFile = document.getElementById("admin-image-file");
const adminImagePreview = document.getElementById("admin-image-preview");
const adminImageClear = document.getElementById("admin-image-clear");
const adminSave = document.getElementById("admin-save");
const adminApply = document.getElementById("admin-apply");
const adminNew = document.getElementById("admin-new");
const adminProductsBody = document.getElementById("admin-products");
const adminImport = document.getElementById("admin-import");
const adminExport = document.getElementById("admin-export");
const adminTabs = document.querySelectorAll(".admin-tabs [data-tab]");
const adminSections = document.querySelectorAll("#admin-modal [data-section]");
const categoryTabsEl = document.getElementById("category-tabs");
const productModal = document.getElementById("product-modal");
const closeProductBtn = document.getElementById("close-product");
const productTitleEl = document.getElementById("product-title");
const productImageWrap = document.getElementById("product-image-wrap");
const productDescEl = document.getElementById("product-desc");
const productPriceEl = document.getElementById("product-price");
const productAddBtn = document.getElementById("product-add");
const checkoutAddress = document.getElementById("checkout-adresa");
const brandEl = document.querySelector(".brand");
const searchInput = document.getElementById("product-search");
let SEARCH_QUERY = "";
const ORDER_PHONE = "+38344847847411";

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
function openMobileNav() {
  if (!siteNav) return;
  siteNav.classList.add("open");
  document.body.classList.add("nav-open");
}
function closeMobileNav() {
  if (!siteNav) return;
  siteNav.classList.remove("open");
  document.body.classList.remove("nav-open");
}
function goHome() {
  closeMobileNav();
  const proto = String(window.location.protocol || "").toLowerCase();
  if (proto.startsWith("http")) {
    try {
      window.location.href = "index.html";
      return;
    } catch {}
  }
  const hero = document.getElementById("hero");
  if (hero) {
    hero.scrollIntoView({ behavior: "smooth", block: "start" });
    try {
      history.replaceState(null, "", "#hero");
    } catch {}
  }
}
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    if (siteNav.classList.contains("open")) closeMobileNav();
    else openMobileNav();
  });
}
if (navBackdrop) {
  navBackdrop.addEventListener("click", closeMobileNav);
}
links.forEach((a) => {
  a.addEventListener("click", (e) => {
    const targetId = a.getAttribute("href") || "";
    if (targetId.startsWith("#")) {
      e.preventDefault();
      const el = document.querySelector(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (siteNav) {
        closeMobileNav();
      }
    }
  });
});
function sanitize(v) {
  return v.replace(/\s+/g, " ").trim();
}
if (form && statusEl) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const emri = sanitize(String(data.get("emri") || ""));
    const telefoni = sanitize(String(data.get("telefoni") || ""));
    const tema = sanitize(String(data.get("tema") || ""));
    const mesazhi = sanitize(String(data.get("mesazhi") || ""));
    if (!emri || !telefoni || !tema || !mesazhi) {
      statusEl.textContent = "Ju lutemi plotësoni të gjitha fushat.";
      return;
    }
    statusEl.textContent = "Faleminderit! Mesazhi u regjistrua.";
    form.reset();
  });
}

let PRODUCTS = Array.isArray(window.PRODUCTS) ? window.PRODUCTS.slice() : [];
let CART = [];
let CURRENT_CATEGORY = "gjitha";
function formatPrice(n) {
  return (Math.round(n * 100) / 100).toFixed(2);
}
function saveCart() {
  try {
    localStorage.setItem("bau_cart", JSON.stringify(CART));
  } catch {}
}
function loadCart() {
  try {
    const raw = localStorage.getItem("bau_cart");
    CART = raw ? JSON.parse(raw) : [];
  } catch {
    CART = [];
  }
}
function saveProducts() {
  try {
    localStorage.setItem("bau_products", JSON.stringify(PRODUCTS));
  } catch {}
}
function loadProducts() {
  try {
    const raw = localStorage.getItem("bau_products");
    PRODUCTS = raw ? JSON.parse(raw) : PRODUCTS;
  } catch {}
}
function renderProducts() {
  if (!productGrid) return;
  productGrid.innerHTML = "";
  const list = PRODUCTS.filter((p) => {
    if (!SEARCH_QUERY) return true;
    const q = SEARCH_QUERY.toLowerCase();
    return (
      String(p.id || "")
        .toLowerCase()
        .includes(q) ||
      String(p.name || "")
        .toLowerCase()
        .includes(q) ||
      String(p.description || "")
        .toLowerCase()
        .includes(q)
    );
  });
  const filtered = list.filter((p) => {
    if (!CURRENT_CATEGORY || CURRENT_CATEGORY === "gjitha") return true;
    const cat = String(p.category || "").toLowerCase();
    return cat === CURRENT_CATEGORY;
  });
  filtered.forEach((p) => {
    const el = document.createElement("article");
    el.className = "card";
    const icon = getProductIconSVG(p.id);
    const media =
      p.image && p.image.trim()
        ? '<div class="card-media"><img src="' +
          p.image +
          '" alt="' +
          (p.name || "Produkt") +
          '" style="width:100%;height:140px;object-fit:contain;border-radius:12px"/></div>'
        : '<div class="card-media" style="display:grid;place-items:center">' +
          icon +
          "</div>";
    el.innerHTML =
      media +
      "<h3>" +
      p.name +
      "</h3>" +
      "<p>" +
      p.description +
      "</p>" +
      '<div class="card-actions">' +
      '<span class="price">€' +
      formatPrice(p.price) +
      "</span>" +
      '<button class="btn small" data-id="' +
      p.id +
      '">Shto në shportë</button>' +
      ' <button class="btn small" data-action="detaje" data-id="' +
      p.id +
      '">Detaje</button>' +
      "</div>";
    productGrid.appendChild(el);
  });
  productGrid.querySelectorAll("button[data-id]").forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-id") || "";
      addToCart(id);
    });
  });
  productGrid.querySelectorAll('button[data-action="detaje"]').forEach((b) => {
    b.addEventListener("click", () => {
      const id = b.getAttribute("data-id") || "";
      const p = PRODUCTS.find((x) => x.id === id);
      if (p) openProductModal(p);
    });
  });
}
function renderCategoryTabs() {
  if (!categoryTabsEl) return;
  const cats = Array.from(
    new Set(
      PRODUCTS.map((p) =>
        String(p.category || "")
          .trim()
          .toLowerCase(),
      ).filter((c) => c),
    ),
  );
  const all = ["gjitha", ...cats];
  categoryTabsEl.innerHTML = "";
  all.forEach((c) => {
    const btn = document.createElement("button");
    btn.className = "tab" + (c === CURRENT_CATEGORY ? " active" : "");
    btn.textContent =
      c === "gjitha" ? "Gjitha" : c[0].toUpperCase() + c.slice(1);
    btn.addEventListener("click", () => {
      CURRENT_CATEGORY = c;
      renderCategoryTabs();
      renderProducts();
    });
    categoryTabsEl.appendChild(btn);
  });
}
function openProductModal(p) {
  if (!productModal) return;
  if (productTitleEl) productTitleEl.textContent = String(p.name || "Produkt");
  if (productDescEl) productDescEl.textContent = String(p.description || "");
  if (productPriceEl)
    productPriceEl.textContent = formatPrice(Number(p.price || 0));
  if (productImageWrap) {
    const img =
      p.image && p.image.trim()
        ? '<img src="' +
          p.image +
          '" alt="' +
          (p.name || "Produkt") +
          '" style="width:100%;height:240px;object-fit:contain;border-radius:12px"/>'
        : getProductIconSVG(p.id);
    productImageWrap.innerHTML = img;
  }
  productAddBtn?.setAttribute("data-id", String(p.id || ""));
  productModal.classList.add("show");
  productModal.setAttribute("aria-hidden", "false");
}
function closeProductModal() {
  if (!productModal) return;
  productModal.classList.remove("show");
  productModal.setAttribute("aria-hidden", "true");
}
function getProductIconSVG(id) {
  const common = String(id || "").toLowerCase();
  if (common.includes("cekic"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M3 7l5-4 4 4-2 2 7 7-3 3-7-7-2 2-2-2 2-2-2-2z" fill="#ff6f00"/></svg>';
  if (common.includes("sharre"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M3 12l4-4 8 8-4 4-8-8z" fill="#0d47a1"/><path d="M15 5l4 4-3 3-4-4 3-3z" fill="#ff6f00"/></svg>';
  if (common.includes("trapan"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><rect x="3" y="8" width="10" height="5" rx="2" fill="#ff6f00"/><path d="M13 10h6v2h-6zM19 10v2l2-1-2-1z" fill="#0d47a1"/></svg>';
  if (common.includes("shkall"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M8 3h2v18H8zM14 3h2v18h-2zM8 7h8M8 11h8M8 15h8" stroke="#a9b0c5" stroke-width="1.5"/></svg>';
  if (common.includes("mates"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><rect x="3" y="6" width="14" height="10" rx="2" fill="#0d47a1"/><path d="M7 8v6M10 8v6M13 8v6" stroke="#fff" stroke-width="1.5"/></svg>';
  if (common.includes("celes"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><path d="M6 12a4 4 0 118 0 4 4 0 11-8 0z" stroke="#ff6f00" stroke-width="1.5"/><path d="M10 12l8 8" stroke="#a9b0c5" stroke-width="1.5"/></svg>';
  if (common.includes("rigj") || common.includes("nivel"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><rect x="4" y="10" width="16" height="4" rx="2" fill="#ff6f00"/><circle cx="12" cy="12" r="1.5" fill="#0d47a1"/></svg>';
  if (common.includes("pomp"))
    return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><rect x="5" y="9" width="10" height="6" rx="2" fill="#0d47a1"/><path d="M15 12h4" stroke="#ff6f00" stroke-width="2"/></svg>';
  return '<svg width="56" height="56" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="16" rx="3" fill="#1b2138"/><path d="M8 8h8M8 12h8M8 16h8" stroke="#a9b0c5" stroke-width="1.5"/></svg>';
}
function renderAdminList() {
  if (!adminProductsBody) return;
  adminProductsBody.innerHTML = "";
  PRODUCTS.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" +
      p.id +
      "</td>" +
      "<td>" +
      p.name +
      "</td>" +
      "<td>€" +
      formatPrice(p.price) +
      "</td>" +
      '<td><button class="btn small" data-action="edit" data-id="' +
      p.id +
      '">Edito</button> ' +
      '<button class="btn small" data-action="delete" data-id="' +
      p.id +
      '">Fshi</button></td>';
    adminProductsBody.appendChild(tr);
  });
  adminProductsBody.querySelectorAll("button").forEach((b) => {
    const action = b.getAttribute("data-action");
    const id = b.getAttribute("data-id") || "";
    if (action === "edit") b.addEventListener("click", () => fillAdminForm(id));
    if (action === "delete")
      b.addEventListener("click", () => deleteProduct(id));
  });
}
function fillAdminForm(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  if (adminId) adminId.value = String(p.id || "");
  if (adminName) adminName.value = String(p.name || "");
  if (adminDesc) adminDesc.value = String(p.description || "");
  if (adminPrice) adminPrice.value = String(p.price || "");
  if (adminImage) adminImage.value = String(p.image || "");
}
function deleteProduct(id) {
  PRODUCTS = PRODUCTS.filter((x) => x.id !== id);
  saveProducts();
  renderAdminList();
  renderProducts();
}
function upsertProduct() {
  const id = sanitize(adminId?.value || "");
  const name = sanitize(adminName?.value || "");
  const description = sanitize(adminDesc?.value || "");
  const image = sanitize(adminImage?.value || "");
  const price = parseFloat(String(adminPrice?.value || ""));
  if (!id || !name || Number.isNaN(price) || price < 0) return;
  const idx = PRODUCTS.findIndex((x) => x.id === id);
  const item = { id, name, description, price, image };
  if (idx >= 0) PRODUCTS[idx] = item;
  else PRODUCTS.push(item);
  saveProducts();
  renderAdminList();
  renderProducts();
  closeAdmin();
  const sec = document.getElementById("produkte");
  if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
}
function clearAdminForm() {
  if (adminId) adminId.value = "";
  if (adminName) adminName.value = "";
  if (adminDesc) adminDesc.value = "";
  if (adminPrice) adminPrice.value = "";
  if (adminImage) adminImage.value = "";
}
function adminImportJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(String(reader.result || "[]"));
      if (!Array.isArray(data)) return;
      PRODUCTS = data
        .map((p) => ({
          id: String(p.id || ""),
          name: String(p.name || ""),
          description: String(p.description || ""),
          price: Number(p.price || 0),
          image: String(p.image || ""),
        }))
        .filter((p) => p.id && p.name && !Number.isNaN(p.price));
      saveProducts();
      renderAdminList();
      renderProducts();
    } catch {}
  };
  reader.readAsText(file);
}
function adminExportJson() {
  try {
    const blob = new Blob([JSON.stringify(PRODUCTS, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "produkte.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  } catch {}
}
function openAdmin() {
  if (!adminModal) return;
  adminModal.classList.add("show");
  adminModal.setAttribute("aria-hidden", "false");
  renderAdminList();
  adminSelectTab("form");
}
function closeAdmin() {
  if (!adminModal) return;
  adminModal.classList.remove("show");
  adminModal.setAttribute("aria-hidden", "true");
  goHome();
}
function handleBackdropClose(e) {
  const t = e.target;
  if (t && t.classList && t.classList.contains("modal-backdrop")) {
    if (cartModal && cartModal.classList.contains("show")) closeCart();
    if (adminModal && adminModal.classList.contains("show")) closeAdmin();
    if (productModal && productModal.classList.contains("show"))
      closeProductModal();
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeCart();
    closeAdmin();
  }
});
function addToCart(id) {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) return;
  const found = CART.find((x) => x.id === id);
  if (found) {
    found.qty += 1;
  } else {
    CART.push({ id: p.id, name: p.name, price: p.price, qty: 1 });
  }
  saveCart();
  renderCartCount();
}
function removeFromCart(id) {
  CART = CART.filter((x) => x.id !== id);
  saveCart();
  renderCart();
}
function changeQty(id, delta) {
  const item = CART.find((x) => x.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    renderCart();
  }
}
function renderCartCount() {
  if (!cartCountEl) return;
  const c = CART.reduce((s, x) => s + x.qty, 0);
  cartCountEl.textContent = String(c);
}
function renderCart() {
  if (!cartItemsEl || !cartTotalEl) return;
  cartItemsEl.innerHTML = "";
  let total = 0;
  CART.forEach((x) => {
    total += x.price * x.qty;
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      "<div>" +
      x.name +
      "</div>" +
      '<div class="price">€' +
      formatPrice(x.price) +
      "</div>" +
      '<div class="qty">' +
      '<button class="btn small" data-action="dec" data-id="' +
      x.id +
      '">-</button>' +
      "<span>" +
      x.qty +
      "</span>" +
      '<button class="btn small" data-action="inc" data-id="' +
      x.id +
      '">+</button>' +
      "</div>" +
      '<div><button class="btn small" data-action="remove" data-id="' +
      x.id +
      '">Hiq</button></div>';
    cartItemsEl.appendChild(row);
  });
  cartItemsEl.querySelectorAll("button").forEach((b) => {
    const action = b.getAttribute("data-action");
    const id = b.getAttribute("data-id") || "";
    if (action === "dec") b.addEventListener("click", () => changeQty(id, -1));
    if (action === "inc") b.addEventListener("click", () => changeQty(id, +1));
    if (action === "remove")
      b.addEventListener("click", () => removeFromCart(id));
  });
  cartTotalEl.textContent = formatPrice(total);
  updateCheckoutLinks();
}
function openCart() {
  if (!cartModal) return;
  cartModal.classList.add("show");
  cartModal.setAttribute("aria-hidden", "false");
  renderCart();
}
function closeCart() {
  if (!cartModal) return;
  cartModal.classList.remove("show");
  cartModal.setAttribute("aria-hidden", "true");
  goHome();
}
function updateCheckoutLinks() {
  const name = sanitize(checkoutName?.value || "");
  const phone = sanitize(checkoutPhone?.value || "");
  const adresa = sanitize(checkoutAddress?.value || "");
  const lines = CART.map(
    (x) => "- " + x.name + " x" + x.qty + " = €" + formatPrice(x.price * x.qty),
  );
  const total = formatPrice(CART.reduce((s, x) => s + x.price * x.qty, 0));
  const text =
    "Porosi Bau Trade%0A" +
    "Emri: " +
    encodeURIComponent(name) +
    "%0ATel: " +
    encodeURIComponent(phone) +
    (adresa ? "%0AAdresa: " + encodeURIComponent(adresa) : "") +
    "%0A%0AArtikuj:%0A" +
    encodeURIComponent(lines.join("%0A")) +
    "%0A%0ATotali: €" +
    encodeURIComponent(total);
  if (checkoutWhatsApp) {
    const waPhone = ORDER_PHONE.replace(/^\+/, "");
    checkoutWhatsApp.href = "https://wa.me/" + waPhone + "?text=" + text;
  }
}
if (openCartBtn) {
  openCartBtn.addEventListener("click", openCart);
}
if (closeCartBtn) {
  closeCartBtn.addEventListener("click", closeCart);
}
if (cartModal) {
  cartModal.addEventListener("click", handleBackdropClose);
}
if (productModal) {
  productModal.addEventListener("click", handleBackdropClose);
}
if (brandEl) {
  brandEl.addEventListener("click", (e) => {
    e.preventDefault();
    closeAdmin();
    closeCart();
    goHome();
  });
}
if (closeProductBtn) {
  closeProductBtn.addEventListener("click", closeProductModal);
}
if (productAddBtn) {
  productAddBtn.addEventListener("click", () => {
    const id = productAddBtn.getAttribute("data-id") || "";
    if (id) addToCart(id);
    closeProductModal();
    openCart();
  });
}
if (adminOpenBtn) {
  adminOpenBtn.addEventListener("click", () => {
    if (sessionStorage.getItem("bau_is_admin") === "true") {
      openAdmin();
    } else {
      tryAdminLogin();
    }
  });
}
if (adminCloseBtn) {
  adminCloseBtn.addEventListener("click", closeAdmin);
}
if (adminModal) {
  adminModal.addEventListener("click", handleBackdropClose);
}
if (adminSave) {
  adminSave.addEventListener("click", (e) => {
    e.preventDefault();
    upsertProduct();
  });
}
if (adminNew) {
  adminNew.addEventListener("click", (e) => {
    e.preventDefault();
    clearAdminForm();
  });
}
if (adminApply) {
  adminApply.addEventListener("click", (e) => {
    e.preventDefault();
    upsertProduct();
  });
}
if (adminImport) {
  adminImport.addEventListener("change", () => {
    const file = adminImport.files?.[0];
    if (file) adminImportJson(file);
  });
}
if (adminExport) {
  adminExport.addEventListener("click", adminExportJson);
}
function adminSelectTab(tab) {
  adminSections.forEach((sec) => {
    const name = sec.getAttribute("data-section");
    if (name === tab) sec.style.display = "";
    else sec.style.display = "none";
  });
  adminTabs.forEach((b) => {
    const t = b.getAttribute("data-tab");
    if (t === tab) b.classList.add("primary");
    else b.classList.remove("primary");
  });
  const body = adminModal?.querySelector(".modal-body");
  if (body) body.scrollTop = 0;
}
adminTabs.forEach((b) => {
  b.addEventListener("click", () => {
    const t = b.getAttribute("data-tab") || "form";
    adminSelectTab(t);
  });
});
function previewAdminImg(src) {
  if (!adminImagePreview) return;
  if (src) {
    adminImagePreview.innerHTML =
      '<img src="' +
      src +
      '" alt="Foto" style="width:100%;height:180px;object-fit:contain;border-radius:12px;border:1px solid var(--border)"/>';
    adminImagePreview.setAttribute("aria-hidden", "false");
  } else {
    adminImagePreview.innerHTML = "";
    adminImagePreview.setAttribute("aria-hidden", "true");
  }
}
function handleImageFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    const src = String(reader.result || "");
    if (adminImage) adminImage.value = src;
    previewAdminImg(src);
  };
  reader.readAsDataURL(file);
}
if (adminImageFile) {
  adminImageFile.addEventListener("change", () => {
    const file = adminImageFile.files?.[0];
    if (file) handleImageFile(file);
  });
}
if (adminImage) {
  adminImage.addEventListener("input", () => {
    const v = String(adminImage.value || "").trim();
    previewAdminImg(v);
  });
}
if (adminImageClear) {
  adminImageClear.addEventListener("click", (e) => {
    e.preventDefault();
    if (adminImage) adminImage.value = "";
    if (adminImageFile) adminImageFile.value = "";
    previewAdminImg("");
  });
}
if (searchInput) {
  searchInput.addEventListener("input", () => {
    SEARCH_QUERY = String(searchInput.value || "").trim();
    renderProducts();
  });
}
["input", "change"].forEach((ev) => {
  [checkoutName, checkoutPhone, checkoutAddress].forEach((el) => {
    if (el) el.addEventListener(ev, updateCheckoutLinks);
  });
});
loadCart();
loadProducts();
renderCartCount();
renderProducts();
renderCategoryTabs();
function updateAdminUI() {
  const isAdmin = sessionStorage.getItem("bau_is_admin") === "true";
  const root = document.body;
  if (!root) return;
  if (isAdmin) root.classList.add("is-admin");
  else root.classList.remove("is-admin");
}
function tryAdminLogin() {
  const stored = localStorage.getItem("bau_admin_code");
  if (stored) {
    const code = window.prompt("Kod admin");
    if (code && code === stored) {
      sessionStorage.setItem("bau_is_admin", "true");
      updateAdminUI();
      openAdmin();
    } else {
      alert("Kod i gabuar");
    }
  } else {
    const set = window.confirm(
      "S'ka kod admin në këtë pajisje. Dëshiron ta vendosësh?",
    );
    if (set) {
      const code = window.prompt("Vendos kodin admin");
      if (code && code.trim()) {
        localStorage.setItem("bau_admin_code", code.trim());
        sessionStorage.setItem("bau_is_admin", "true");
        updateAdminUI();
        openAdmin();
      }
    }
  }
}
window.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.altKey && (e.key === "m" || e.key === "M")) {
    tryAdminLogin();
  }
  if (e.ctrlKey && e.altKey && (e.key === "l" || e.key === "L")) {
    sessionStorage.removeItem("bau_is_admin");
    updateAdminUI();
  }
});
const params = new URLSearchParams(window.location.search);
if (params.has("admin")) {
  const v = params.get("admin");
  if (v === "1") tryAdminLogin();
  if (v === "logout") {
    sessionStorage.removeItem("bau_is_admin");
    updateAdminUI();
  }
}
updateAdminUI();
