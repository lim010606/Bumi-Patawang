const products = [
  {
    id: "beras-premium-patawang",
    name: "Beras Premium Patawang",
    category: "Pertanian",
    price: 650000,
    unit: "50 kg",
    rating: 4.9,
    stock: 120,
    image: "images/beras.jpg",
    description: "Beras Premium Patawang merupakan hasil pertanian unggulan Desa Patawang yang diproduksi oleh petani lokal dengan kualitas premium."
  },
  {
    id: "kelapa-hijau",
    name: "Kelapa Hijau",
    category: "Perkebunan",
    price: 5000,
    unit: "buah",
    rating: 4.8,
    stock: 85,
    image: "images/kelapa segar.png",
    description: "Kelapa hijau segar dari kebun masyarakat Patawang, cocok untuk konsumsi harian dan kebutuhan usaha minuman."
  },
  {
    id: "rumput-laut",
    name: "Rumput Laut",
    category: "Perikanan",
    price: 18000,
    unit: "kg",
    rating: 4.7,
    stock: 60,
    image: "images/rumput laut.png",
    description: "Rumput laut kering dari wilayah pesisir Patawang, dipanen dan dikeringkan oleh masyarakat pesisir."
  },
  {
    id: "ikan-kombong-asin",
    name: "Ikan Kombong Asin",
    category: "Perikanan",
    price: 50000,
    unit: "kg",
    rating: 4.8,
    stock: 42,
    image: "images/ikan asin.png",
    description: "Ikan Kombong Asin diolah secara tradisional untuk menghasilkan rasa gurih dan tahan disimpan."
  },
  {
    id: "telur-ayam",
    name: "Telur Ayam",
    category: "Peternakan",
    price: 65000,
    unit: "rak",
    rating: 4.6,
    stock: 70,
    image: "images/telur.png",
    description: "Telur ayam segar dari peternakan warga, cocok untuk kebutuhan rumah tangga maupun warung makan."
  },
  {
    id: "ayam-kampung",
    name: "Ayam Kampung",
    category: "Peternakan",
    price: 650000,
    unit: "ekor",
    rating: 4.7,
    stock: 24,
    image: "images/ayam sabung.jpg",
    description: "Ayam kampung lokal Patawang dengan kualitas daging alami dari peternakan masyarakat."
  },
  {
    id: "kambing",
    name: "Kambing",
    category: "Peternakan",
    price: 800000,
    unit: "ekor",
    rating: 4.9,
    stock: 8,
    image: "images/kambing.jpg",
    description: "Kambing sehat dari peternakan lokal, cocok untuk kebutuhan acara keluarga, usaha, dan konsumsi."
  },
  {
    id: "jagung",
    name: "Jagung",
    category: "Pertanian",
    price: 6000,
    unit: "kg",
    rating: 4.6,
    stock: 95,
    image: "images/jagungkering.png",
    description: "Jagung pilihan dari lahan pertanian Desa Patawang, dipanen pada waktu terbaik untuk menjaga kualitas."
  },
  {
    id: "kacang-tanah",
    name: "Kacang Tanah",
    category: "Pertanian",
    price: 30000,
    unit: "kg",
    rating: 4.5,
    stock: 53,
    image: "images/kacang tanah.png",
    description: "Kacang tanah lokal yang cocok untuk bahan makanan, camilan, dan kebutuhan usaha rumahan."
  },
    {
  id: "kacang-hijau",
  name: "Kacang Hijau",
  category: "Pertanian",
  price: 35000,
  unit: "kg",
  rating: 4.6,
  stock: 50,
  image: "images/kacanghijau.png",
  description: "Kacang hijau hasil pertanian Desa Patawang dengan kualitas pilihan."
},
{
  id: "sorgum",
  name: "Sorgum",
  category: "Pertanian",
  price: 5000,
  unit: "kg",
  rating: 4.7,
  stock: 40,
  image: "images/sorgum.png",
  description: "Sorgum lokal sebagai pangan alternatif bergizi tinggi."
},
{
  id: "alpukat-miki",
  name: "Alpukat Miki",
  category: "Perkebunan",
  price: 50000,
  unit: "kg",
  rating: 4.8,
  stock: 60,
  image: "images/alpukatmiki.png",
  description: "Alpukat Miki segar dari kebun masyarakat Desa Patawang."
},
{
  id: "kelengkeng",
  name: "Kelengkeng",
  category: "Perkebunan",
  price: 40000,
  unit: "kg",
  rating: 4.7,
  stock: 45,
  image: "images/kelengkeng.png",
  description: "Buah kelengkeng manis dengan kualitas premium."
},
{
  id: "mangga-harum-manis",
  name: "Mangga Harum Manis",
  category: "Perkebunan",
  price: 30000,
  unit: "kg",
  rating: 4.8,
  stock: 70,
  image: "images/manggaharummanis.png",
  description: "Mangga harum manis segar dengan rasa manis alami."
},
{
  id: "jeruk-manis",
  name: "Jeruk Manis",
  category: "Perkebunan",
  price: 28000,
  unit: "kg",
  rating: 4.7,
  stock: 65,
  image: "images/jerukmanis.png",
  description: "Jeruk manis segar hasil perkebunan masyarakat."
},
{
  id: "jambu-kristal",
  name: "Jambu Kristal",
  category: "Perkebunan",
  price: 15000,
  unit: "kg",
  rating: 4.8,
  stock: 55,
  image: "images/jambukristal.png",
  description: "Jambu kristal dengan tekstur renyah dan biji sedikit."
},
{
  id: "belimbing-ambi-kristal",
  name: "Belimbing Ambi Kristal",
  category: "Perkebunan",
  price: 22000,
  unit: "kg",
  rating: 4.6,
  stock: 40,
  image: "images/belimbingkristal.png",
  description: "Belimbing kristal segar dengan rasa manis alami."
},
{
  id: "nangka",
  name: "Nangka",
  category: "Perkebunan",
  price: 18000,
  unit: "kg",
  rating: 4.6,
  stock: 35,
  image: "images/nangka.png",
  description: "Buah nangka segar hasil kebun masyarakat."
},
{
  id: "pakcoy",
  name: "Pakcoy",
  category: "Pertanian",
  price: 5000,
  unit: "ikat",
  rating: 4.7,
  stock: 100,
  image: "images/pakcoy.png",
  description: "Sayuran pakcoy segar dan berkualitas."
},
{
  id: "kangkung",
  name: "Kangkung",
  category: "Pertanian",
  price: 5000,
  unit: "ikat",
  rating: 4.6,
  stock: 120,
  image: "images/kangkung.png",
  description: "Kangkung segar hasil budidaya petani lokal."
},
{
  id: "Cabai",
  name: "Cabai",
  category: "Pertanian",
  price: 50000,
  unit: "kg",
  rating: 4.6,
  stock: 120,
  image: "images/Cabai.png",
  description: "Cabai segar hasil budidaya petani lokal."
},
{
  id: "ikan-nila",
  name: "Ikan Nila",
  category: "Perikanan",
  price: 50000,
  unit: "kg",
  rating: 4.8,
  stock: 4.000,
  image: "images/ikannila.png",
  description: "Ikan nila segar hasil budidaya masyarakat."
},
{
  id: "sapi",
  name: "Sapi",
  category: "Peternakan",
  price: 15000000,
  unit: "ekor",
  rating: 4.9,
  stock: 5,
  image: "images/sapi.png",
  description: "Sapi sehat dan berkualitas dari peternak lokal."
},
{
  id: "kerbau",
  name: "Kerbau",
  category: "Peternakan",
  price: 18000000,
  unit: "ekor",
  rating: 4.9,
  stock: 4,
  image: "images/kerbau.png",
  description: "Kerbau unggul untuk kebutuhan peternakan dan usaha."
},
{
  id: "kuda",
  name: "Kuda",
  category: "Peternakan",
  price: 12000000,
  unit: "ekor",
  rating: 4.8,
  stock: 6,
  image: "images/kuda.png",
  description: "Kuda lokal sehat dan terawat."
},
{
  id: "domba",
  name: "Domba",
  category: "Peternakan",
  price: 2500000,
  unit: "ekor",
  rating: 4.7,
  stock: 12,
  image: "images/domba.png",
  description: "Domba berkualitas dari peternakan masyarakat."
},
{
  id: "tenun-adat",
  name: "Tenun Adat",
  category: "Kerajinan",
  price: 1500000,
  unit: "lembar",
  rating: 5.0,
  stock: 20,
  image: "images/tenun.png",
  description: "Kain tenun khas Desa Patawang hasil karya pengrajin lokal."
},
{
  id: "gula-sabu-cair",
  name: "Gula Sabu Cair",
  category: "UMKM",
  price: 35000,
  unit: "botol",
  rating: 4.9,
  stock: 60,
  image: "images/gulasabu.png",
  description: "Gula sabu cair khas Patawang dengan cita rasa alami."
},
{
  id: "gula-lempeng",
  name: "Gula Lempeng",
  category: "UMKM",
  price: 25000,
  unit: "bungkus",
  rating: 4.8,
  stock: 70,
  image: "images/gulalempeng.png",
  description: "Gula lempeng tradisional hasil produksi UMKM desa."

  }
];

const rupiah = value => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(value);

const cartKey = "bumiPatawangCart";

function getCart() {
  return JSON.parse(localStorage.getItem(cartKey) || "[]");
}

function saveCart(cart) {
  localStorage.setItem(cartKey, JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id, quantity = 1) {
  const cart = getCart();
  const item = cart.find(entry => entry.id === id);
  if (item) {
    item.quantity += quantity;
  } else {
    cart.push({ id, quantity });
  }
  saveCart(cart);
  renderCart();
  alert("Produk berhasil ditambahkan ke keranjang.");
  
}

function updateQuantity(id, delta) {
  const cart = getCart().map(item => {
    if (item.id === id) {
      return { ...item, quantity: Math.max(1, item.quantity + delta) };
    }
    return item;
  });
  saveCart(cart);
  renderCart();
}

function removeFromCart(id) {
  saveCart(getCart().filter(item => item.id !== id));
  renderCart();
}

function updateCartCount() {
  const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("[data-cart-count]").forEach(node => {
    node.textContent = count;
  });
}

function stars(rating) {
  const full = Math.floor(rating);
  return "★".repeat(full) + "☆".repeat(5 - full) + ` ${rating}`;
}

function productCard(product) {
  return `
    <article class="product-card">
      <img class="product-image" src="${product.image}" alt="${product.name}">
      <div class="product-body">
        <span class="category-chip">${product.category}</span>
        <h3>${product.name}</h3>
        <strong class="price">${rupiah(product.price)} / ${product.unit}</strong>
        <div class="rating" aria-label="Rating ${product.rating}">${stars(product.rating)}</div>
        <div class="card-actions">
          <a class="btn ghost" href="detail-produk.html?id=${product.id}">Detail</a>
          <button class="btn primary" type="button" data-add-cart="${product.id}">Add To Cart</button>
        </div>
      </div>
    </article>
  `;
}

function renderProductSections() {
  const featured = document.querySelector("[data-featured-products]");
  const latest = document.querySelector("[data-latest-products]");
  if (featured) {
    featured.innerHTML = products.slice(0, 4).map(productCard).join("");
  }
  if (latest) {
    latest.innerHTML = products.slice(4, 8).map(productCard).join("");
  }
}

function renderProductList() {
  const productList = document.getElementById("productList");
  if (!productList) return;

  const searchInput = document.getElementById("searchInput");
  const activeFilter = document.querySelector(".filter-btn.active")?.dataset.category || "Semua";
  const query = (searchInput?.value || "").toLowerCase();
  const filtered = products.filter(product => {
    const matchCategory = activeFilter === "Semua" || product.category === activeFilter;
    const matchSearch = product.name.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  productList.innerHTML = filtered.length
    ? filtered.map(productCard).join("")
    : `<div class="empty-state">Produk tidak ditemukan.</div>`;
}

function renderDetail() {
  const detail = document.getElementById("productDetail");
  if (!detail) return;
  const id = new URLSearchParams(location.search).get("id") || products[0].id;
  const product = products.find(item => item.id === id) || products[0];
  document.title = `Bumi Patawang | ${product.name}`;
  detail.innerHTML = `
    <img class="product-image" src="${product.image}" alt="${product.name}">
    <article class="detail-info">
      <span class="category-chip">${product.category}</span>
      <h1>${product.name}</h1>
      <strong class="price">${rupiah(product.price)} / ${product.unit}</strong>
      <div class="rating">${stars(product.rating)}</div>
      <p>${product.description}</p>
      <div class="detail-meta">
        <span class="status available">Stok tersedia: ${product.stock}</span>
        <span class="category-chip">Kategori: ${product.category}</span>
      </div>
      <div class="hero-actions">
        <button class="btn primary" type="button" data-add-cart="${product.id}">Add To Cart</button>
        <button class="btn ghost" type="button" data-buy-now="${product.id}">Beli Sekarang</button>
      </div>
    </article>
  `;
}
const checkoutBtn = document.querySelector(".checkout-btn");

checkoutBtn?.addEventListener("click", () => {

  const paymentMethod =
    document.getElementById("paymentMethod").value;

  if (!paymentMethod) {
    alert("Pilih metode pembayaran terlebih dahulu.");
    return;
  }

  const cart = getCart();

  if (!cart.length) {
    alert("Keranjang masih kosong.");
    return;
  }

  alert(
    `Pesanan berhasil dibuat!\n\nMetode Pembayaran: ${paymentMethod}`
  );

  saveCart([]);
  renderCart();
});
const paymentMethod =
  document.getElementById("paymentMethod");

paymentMethod?.addEventListener("change", () => {

  const info =
    document.getElementById("paymentInfo");

  switch(paymentMethod.value) {

    case "Transfer Bank BRI":
      info.innerHTML =
      `
      <p><strong>Bank BRI</strong></p>
      <p>No Rekening: 1234567890</p>
      <p>Atas Nama: BUMI PATAWANG</p>
      `;
      break;

    case "DANA":
      info.innerHTML =
      `
      <p><strong>DANA</strong></p>
      <p>081234567890</p>
      `;
      break;

    case "OVO":
      info.innerHTML =
      `
      <p><strong>OVO</strong></p>
      <p>081234567890</p>
      `;
      break;

    case "GoPay":
      info.innerHTML =
      `
      <p><strong>GoPay</strong></p>
      <p>081234567890</p>
      `;
      break;

    case "COD":
      info.innerHTML =
      `
      <p>Pembayaran dilakukan saat barang diterima.</p>
      `;
      break;

    default:
      info.innerHTML = "";
  }
});
function renderCart() {
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  if (!cartItems || !cartTotal) return;

  const cart = getCart();
  if (!cart.length) {
    cartItems.innerHTML = `<div class="empty-state">Keranjang belanja masih kosong.</div>`;
    cartTotal.textContent = rupiah(0);
    return;
  }

  let total = 0;
  cartItems.innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    total += product.price * item.quantity;
    return `
      <div class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-main">
          <strong>${product.name}</strong>
          <p>${rupiah(product.price)} / ${product.unit}</p>
        </div>
        <div class="qty-control">
          <button class="qty-btn" type="button" data-qty-minus="${product.id}">−</button>
          <strong>${item.quantity}</strong>
          <button class="qty-btn" type="button" data-qty-plus="${product.id}">+</button>
        </div>
        <button class="remove-btn" type="button" data-remove-cart="${product.id}">Hapus</button>
      </div>
    `;
  }).join("");
  cartTotal.textContent = rupiah(total);
}

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function setupProductFilters() {
  document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      renderProductList();
    });
  });
  document.getElementById("searchInput")?.addEventListener("input", renderProductList);
}

function setupAuthTabs() {
  document.querySelectorAll("[data-auth-tab]").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-auth-tab]").forEach(item => item.classList.remove("active"));
      document.querySelectorAll("[data-auth-panel]").forEach(panel => panel.classList.remove("active"));
      tab.classList.add("active");
      document.querySelector(`[data-auth-panel="${tab.dataset.authTab}"]`)?.classList.add("active");
    });
  });
  document.querySelectorAll(".auth-form").forEach(form => {
  form.addEventListener("submit", event => {
    event.preventDefault();

    // LOGIN
    if (form.dataset.authPanel === "login") {
      const email =
        document.getElementById("loginEmail").value;

      localStorage.setItem("userEmail", email);

      location.href = "akun.html";
    }

    // REGISTRASI
    if (form.dataset.authPanel === "register") {
      const name =
        document.getElementById("registerName").value;

      const email =
        document.getElementById("registerEmail").value;

      localStorage.setItem("userName", name);
      localStorage.setItem("userEmail", email);

      location.href = "akun.html";
    }
  });
});
function loadProfile() {
  const profileName =
    document.getElementById("profileName");

  const profileEmail =
    document.getElementById("profileEmail");

  if (!profileName || !profileEmail) return;

  const name =
    localStorage.getItem("userName");

  const email =
    localStorage.getItem("userEmail");

  if (name) profileName.textContent = name;
  if (email) profileEmail.textContent = email;
}

loadProfile();
}

document.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add-cart]");
  const buyButton = event.target.closest("[data-buy-now]");
  const minusButton = event.target.closest("[data-qty-minus]");
  const plusButton = event.target.closest("[data-qty-plus]");
  const removeButton = event.target.closest("[data-remove-cart]");

  if (addButton) addToCart(addButton.dataset.addCart);
  if (buyButton) {
    addToCart(buyButton.dataset.buyNow);
    location.href = "akun.html#cart";
  }
  if (minusButton) updateQuantity(minusButton.dataset.qtyMinus, -1);
  if (plusButton) updateQuantity(plusButton.dataset.qtyPlus, 1);
  if (removeButton) removeFromCart(removeButton.dataset.removeCart);
});

setupNavigation();
setupProductFilters();
setupAuthTabs();
renderProductSections();
renderProductList();
renderDetail();
renderCart();
updateCartCount();
