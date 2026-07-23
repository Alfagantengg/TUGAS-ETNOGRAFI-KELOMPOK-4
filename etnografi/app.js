// ════════════════════════════════════════════════════════
//  ETNOCRAFT — APPLICATION LOGIC
//  Cart, Checkout, Filters, Modals, Admin, Toast
// ════════════════════════════════════════════════════════

// ── DEFAULT PRODUCTS DATA ────────────────────────────────
const DEFAULT_PRODUCTS = [
  {
    id: "prod-1",
    name: "Noken Serat Kulit Kayu Jayawijaya",
    price: 45000,
    category: "Tas",
    origin: "Wamena, Jayawijaya",
    badge: "Bestseller",
    description: "Tas rajut tradisional khas Papua yang dibuat secara manual dari serat kulit kayu pilihan asli pegunungan Jayawijaya. Dirajut dengan penuh ketelitian oleh mama-mama Papua. Tas ini sangat kuat, elastis, dan sarat nilai budaya sebagai simbol kehidupan masyarakat Papua.",
    imagePreset: "images/noken.png",
    rating: 4.8,
    ratingCount: 5,
    reviews: [
      { author: "Yohanes M.", stars: 5, comment: "Rajutan sangat rapi dan kokoh. Aroma serat kulit kayu alami masih tercium, sangat autentik!", date: "2026-06-10" },
      { author: "Sarah W.", stars: 4, comment: "Bagus banget untuk tas kasual sehari-hari, muat banyak barang. Bangga pakai produk budaya.", date: "2026-06-12" },
      { author: "Budi Santoso", stars: 5, comment: "Pengemasan aman, kualitas barang bintang lima. Cepat sampai di Jakarta.", date: "2026-06-14" },
      { author: "Elfrida P.", stars: 5, comment: "Benar-benar asli rajutan tangan. Teksturnya unik sekali.", date: "2026-06-18" },
      { author: "Gery K.", stars: 4, comment: "Kualitas mantap, warnanya natural alami kayu.", date: "2026-06-20" }
    ]
  },
  {
    id: "prod-2",
    name: "Noken Anggrek Premium Tolikara",
    price: 55000,
    category: "Tas",
    origin: "Tolikara, Papua Pegunungan",
    badge: "Premium",
    description: "Noken eksklusif dari serat anggrek hutan Tolikara yang terkenal halus dan lembut. Warna-warni alami dari pewarna tanaman memberikan corak khas yang unik dan tidak ada yang sama persis. Ukuran besar, cocok sebagai tas belanja dan tas pasar mama-mama.",
    imagePreset: "images/noken.png",
    rating: 4.9,
    ratingCount: 3,
    reviews: [
      { author: "Dewi R.", stars: 5, comment: "Seratnya halus sekali dan baunya segar. Ukurannya pas untuk belanja harian.", date: "2026-06-20" },
      { author: "Agus P.", stars: 5, comment: "Motif alaminya cantik, tidak ada yang sama persis dengan yang lain. Suka banget!", date: "2026-06-22" },
      { author: "Linda K.", stars: 4, comment: "Bagus dan autentik, tapi harga sedikit mahal. Worth it lah!", date: "2026-06-25" }
    ]
  },
  {
    id: "prod-3",
    name: "Noken Mini Suvenir Wamena",
    price: 30000,
    category: "Tas",
    origin: "Wamena, Jayawijaya",
    badge: "Terlaris",
    description: "Noken berukuran mini yang cocok dijadikan gantungan kunci, souvenir, atau hiasan dekoratif. Dibuat dari serat kulit kayu asli, setiap noken mini ini adalah miniatur seni kerajinan yang penuh makna budaya Papua.",
    imagePreset: "images/noken.png",
    rating: 4.6,
    ratingCount: 8,
    reviews: [
      { author: "Rini S.", stars: 5, comment: "Cocok banget untuk oleh-oleh. Ukurannya lucu dan bahan asli.", date: "2026-06-01" },
      { author: "Bambang D.", stars: 4, comment: "Murah dan berkualitas untuk souvenir budaya.", date: "2026-06-08" }
    ]
  },
  {
    id: "prod-4",
    name: "Mahkota Bulu Cendrawasih Etnik Adat",
    price: 90000,
    category: "Aksesoris",
    origin: "Sentani, Jayapura",
    badge: "Warisan Adat",
    description: "Hiasan kepala adat tradisional Papua yang melambangkan kehormatan dan status sosial tinggi. Dibuat menggunakan bulu tiruan/bulu unggas pilihan bernuansa emas kecokelatan untuk melestarikan lingkungan, dipadukan dengan anyaman serat tanaman alami yang kokoh. Sangat megah untuk pajangan seni atau pertunjukan.",
    imagePreset: "images/mahkota.png",
    rating: 4.9,
    ratingCount: 3,
    reviews: [
      { author: "Dian Pratama", stars: 5, comment: "Detail anyamannya luar biasa rapi. Bulunya terlihat sangat cantik dan tidak rontok.", date: "2026-05-22" },
      { author: "Maria G.", stars: 5, comment: "Sangat megah! Dipakai untuk acara pentas seni sekolah langsung jadi pusat perhatian.", date: "2026-06-02" },
      { author: "Hendry", stars: 4, comment: "Karya seni etnik yang indah. Kemasan kayu sangat aman melindungi bulu-bulu mahkota.", date: "2026-06-15" }
    ]
  },
  {
    id: "prod-5",
    name: "Hiasan Kepala Suku Dani Pegunungan",
    price: 65000,
    category: "Aksesoris",
    origin: "Wamena, Jayawijaya",
    badge: "Otentik",
    description: "Hiasan kepala khas Suku Dani dari pegunungan tengah Papua. Dibuat dari bulu-bulu alami dan anyaman rotan tradisional. Sering digunakan dalam upacara adat, festival budaya, dan tarian tradisional Papua.",
    imagePreset: "images/mahkota.png",
    rating: 4.7,
    ratingCount: 2,
    reviews: [
      { author: "Andi F.", stars: 5, comment: "Autentik dan megah. Sempurna untuk festival budaya.", date: "2026-06-18" },
      { author: "Susi W.", stars: 4, comment: "Kerajinan tangan yang indah dengan detail yang rapi.", date: "2026-06-20" }
    ]
  },
  {
    id: "prod-6",
    name: "Kalung Mutiara Hitam Laut Sorong",
    price: 100000,
    category: "Perhiasan",
    origin: "Sorong, Papua Barat",
    badge: "Eksklusif",
    description: "Kalung mutiara laut eksklusif yang menggunakan Mutiara Hitam (Black Pearl) asli hasil budidaya perairan laut dalam Sorong, Papua Barat. Mutiara memiliki kilau gradasi abu-abu gelap keemasan yang menawan. Dirangkai dengan tali logam berlapis perak murni yang elegan.",
    imagePreset: "images/mutiara.png",
    rating: 5.0,
    ratingCount: 2,
    reviews: [
      { author: "Christina S.", stars: 5, comment: "Mutiara hitamnya berkilau indah sekali. Pengiriman aman dengan kotak beludru merah yang mewah.", date: "2026-06-01" },
      { author: "Amalia", stars: 5, comment: "Kado ulang tahun pernikahan terbaik. Istri saya sangat menyukainya. Keaslian terjamin.", date: "2026-06-19" }
    ]
  },
  {
    id: "prod-7",
    name: "Gelang Mutiara Raja Ampat Putih",
    price: 60000,
    category: "Perhiasan",
    origin: "Raja Ampat, Papua Barat Daya",
    badge: "Rare",
    description: "Gelang cantik dari mutiara putih asli Raja Ampat yang terkenal sebagai surganya laut dunia. Setiap mutiara dipilih dengan teliti berdasarkan kilau, bentuk, dan kemurniannya. Dirangkai dengan benang sutra premium yang kuat dan tahan lama.",
    imagePreset: "images/mutiara.png",
    rating: 4.8,
    ratingCount: 4,
    reviews: [
      { author: "Fiona D.", stars: 5, comment: "Mutiaranya besar dan berkilau. Cocok untuk acara formal.", date: "2026-05-30" },
      { author: "Heni L.", stars: 5, comment: "Cantik sekali! Dijadikan kado pernikahan dan sangat disukai.", date: "2026-06-05" },
      { author: "Putri A.", stars: 4, comment: "Kualitas premium, harga sepadan dengan kualitasnya.", date: "2026-06-10" },
      { author: "Siti N.", stars: 5, comment: "Raja Ampat emang juara mutiaranya. Asli dan indah.", date: "2026-06-20" }
    ]
  },
  {
    id: "prod-8",
    name: "Patung Kayu Seni Ukir Suku Asmat",
    price: 85000,
    category: "Pajangan",
    origin: "Agats, Asmat",
    badge: "Iconic",
    description: "Ukiran seni rupa legendaris dari Suku Asmat yang terkenal di dunia internasional. Dipahat secara tradisional dari kayu besi/kayu bakau merah setempat. Menampilkan figur leluhur adat yang melambangkan kekuatan spiritual pelindung. Cocok sebagai pajangan bernilai seni tinggi.",
    imagePreset: "images/patung.png",
    rating: 4.6,
    ratingCount: 3,
    reviews: [
      { author: "Rudi H.", stars: 5, comment: "Pahatan sangat berkarakter dan kayu terasa berat serta solid. Luar biasa karya anak bangsa.", date: "2026-06-03" },
      { author: "Melky O.", stars: 4, comment: "Pahatannya rapi dan ekspresif. Pengemasan tebal sekali untuk luar kota.", date: "2026-06-08" },
      { author: "Aris K.", stars: 5, comment: "Sangat artistik dipajang di ruang tamu. Kesan etniknya kuat sekali.", date: "2026-06-16" }
    ]
  },
  {
    id: "prod-9",
    name: "Relief Ukir Motif Suku Kamoro",
    price: 75000,
    category: "Pajangan",
    origin: "Mimika, Papua Tengah",
    badge: "Seni Tinggi",
    description: "Panel relief ukiran khas Suku Kamoro dari pesisir Mimika. Menampilkan motif-motif laut berupa ikan, penyu, dan buaya yang menjadi hewan totem masyarakat setempat. Terbuat dari kayu jenis keras pilihan yang awet dan tahan lama.",
    imagePreset: "images/patung.png",
    rating: 4.5,
    ratingCount: 2,
    reviews: [
      { author: "David K.", stars: 5, comment: "Ukirannya sangat detail dan artistik. Pas untuk dekorasi kantor.", date: "2026-06-12" },
      { author: "Anita R.", stars: 4, comment: "Karya seni yang luar biasa. Bisa dijadikan koleksi.", date: "2026-06-15" }
    ]
  },
  {
    id: "prod-10",
    name: "Alat Musik Tifa Ukir khas Merauke",
    price: 70000,
    category: "Alat Musik",
    origin: "Merauke, Papua Selatan",
    badge: "Fungsional",
    description: "Alat musik pukul tradisional Papua (sejenis kendang) yang dibuat dari satu batang pohon kayu linggua yang dikosongkan bagian tengahnya. Ditutup dengan kulit binatang kering dan diikat anyaman rotan. Diberi hiasan ukiran bermotif fauna khas Papua Selatan. Dapat dimainkan atau dipajang.",
    imagePreset: "images/tifa.png",
    rating: 4.7,
    ratingCount: 4,
    reviews: [
      { author: "Kevin J.", stars: 5, comment: "Suara ketukan tifanya mantap dan nyaring. Ukiran kayunya juga dalam dan rapi.", date: "2026-05-18" },
      { author: "Linda", stars: 4, comment: "Ukuran pas untuk dekorasi sudut ruangan. Warnanya cokelat tua yang gagah.", date: "2026-05-29" },
      { author: "Frans P.", stars: 5, comment: "Pengiriman cepat dan tifa dikemas dengan bubble wrap tebal.", date: "2026-06-11" },
      { author: "Hendra", stars: 5, comment: "Sangat senang belanja di sini, respons admin cepat. Tifa berfungsi baik.", date: "2026-06-22" }
    ]
  },
  {
    id: "prod-11",
    name: "Tifa Besar Ukiran Penuh Sentani",
    price: 80000,
    category: "Alat Musik",
    origin: "Sentani, Jayapura",
    badge: "Premium",
    description: "Tifa berukuran besar dengan ukiran penuh motif Danau Sentani yang khas. Suara lebih dalam dan resonansi lebih kuat dari tifa standar. Sangat cocok untuk pertunjukan seni budaya, studio rekaman tradisional, atau koleksi alat musik etnik.",
    imagePreset: "images/tifa.png",
    rating: 4.8,
    ratingCount: 3,
    reviews: [
      { author: "Eko S.", stars: 5, comment: "Suaranya mantap sekali! Ukiran motif Danau Sentani sangat indah dan detail.", date: "2026-06-15" },
      { author: "Prita L.", stars: 5, comment: "Luar biasa! Dijadikan properti pertunjukan seni di sekolah kami.", date: "2026-06-20" },
      { author: "Wirawan", stars: 4, comment: "Kualitas bagus, ukuran besar dan berat tapi wajar.", date: "2026-06-25" }
    ]
  },
  {
    id: "prod-12",
    name: "Noken Kombinasi Bali-Papua",
    price: 35000,
    category: "Tas",
    origin: "Manokwari, Papua Barat",
    badge: "Unik",
    description: "Noken dengan sentuhan modern yang memadukan teknik rajut Papua asli dengan pewarna batik dari Jawa. Menghasilkan perpaduan budaya yang unik dan cantik. Cocok untuk kalangan muda yang ingin tampil etnik namun modern.",
    imagePreset: "images/noken.png",
    rating: 4.4,
    ratingCount: 6,
    reviews: [
      { author: "Tiara M.", stars: 5, comment: "Unik banget! Perpaduan Papua dan Jawa yang harmonis.", date: "2026-06-18" },
      { author: "Galih R.", stars: 4, comment: "Desainnya menarik, bahan tetap asli Papua.", date: "2026-06-20" }
    ]
  }
];

// ── APP STATE ────────────────────────────────────────────
let products = [];
let cart = [];
let orders = [];
let currentProductId = null;

// ── LOCAL STORAGE KEYS ────────────────────────────────────
const LS_PRODUCTS = 'etnocraft_products';
const LS_CART     = 'etnocraft_cart';
const LS_ORDERS   = 'etnocraft_orders';

// ── HELPERS ──────────────────────────────────────────────
function formatRp(num) {
  return 'Rp ' + Number(num).toLocaleString('id-ID');
}

function getStarsHTML(rating, total = 5) {
  let html = '';
  for (let i = 1; i <= total; i++) {
    html += i <= Math.round(rating)
      ? '<i class="fa-solid fa-star star"></i>'
      : '<i class="fa-regular fa-star star-empty"></i>';
  }
  return html;
}

function generateId() {
  return 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5);
}

function generateOrderId() {
  return 'EC-' + Date.now().toString().slice(-8).toUpperCase();
}

// ── TOAST NOTIFICATION ────────────────────────────────────
function showToast(msg, type = 'success') {
  const toast = document.getElementById('toast');
  const icon  = document.getElementById('toast-icon');
  const text  = document.getElementById('toast-msg');
  if (!toast) return;

  icon.className = 'fa-solid ';
  toast.className = 'toast';

  if (type === 'success') { icon.className += 'fa-circle-check'; toast.classList.add('toast-success'); }
  else if (type === 'error') { icon.className += 'fa-circle-xmark'; toast.classList.add('toast-error'); }
  else { icon.className += 'fa-circle-info'; toast.classList.add('toast-info'); }

  text.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── INIT ─────────────────────────────────────────────────
function initState() {
  const stored = localStorage.getItem(LS_PRODUCTS);
  products = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  if (!stored) localStorage.setItem(LS_PRODUCTS, JSON.stringify(products));

  const storedCart = localStorage.getItem(LS_CART);
  cart = storedCart ? JSON.parse(storedCart) : [];

  const storedOrders = localStorage.getItem(LS_ORDERS);
  orders = storedOrders ? JSON.parse(storedOrders) : [];
}

function saveProducts() { localStorage.setItem(LS_PRODUCTS, JSON.stringify(products)); }
function saveCart()     { localStorage.setItem(LS_CART, JSON.stringify(cart)); }
function saveOrders()   { localStorage.setItem(LS_ORDERS, JSON.stringify(orders)); }

// ── RENDER PRODUCT CARD ───────────────────────────────────
function renderProductCards(list, container) {
  if (!container) return;
  container.innerHTML = '';

  const noState = document.getElementById('no-products-state');

  if (!list || list.length === 0) {
    if (noState) noState.classList.remove('hidden');
    return;
  }
  if (noState) noState.classList.add('hidden');

  list.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.id = p.id;

    const badgeClass = p.badge === 'Premium' || p.badge === 'Eksklusif' ? 'badge-gold' : '';

    card.innerHTML = `
      <div class="card-img-wrapper">
        <img src="${p.imagePreset || 'images/noken.png'}" alt="${p.name}" loading="lazy" onerror="this.src='images/noken.png'">
        ${p.badge ? `<span class="card-badge ${badgeClass}">${p.badge}</span>` : ''}
      </div>
      <div class="card-body">
        <div class="card-origin">${p.origin || 'Papua, Indonesia'}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-stars">
          ${getStarsHTML(p.rating)}
          <span class="rating-count">(${p.ratingCount || 0})</span>
        </div>
        <div class="card-footer">
          <div class="card-price"><small>Rp</small>${Number(p.price).toLocaleString('id-ID')}</div>
          <button class="btn-add-cart" data-id="${p.id}" title="Tambah ke Keranjang">
            <i class="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      </div>`;

    card.addEventListener('click', (e) => {
      if (!e.target.closest('.btn-add-cart')) openProductModal(p.id);
    });
    card.querySelector('.btn-add-cart').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(p.id);
    });
    container.appendChild(card);
  });
}

// ── FILTER & SEARCH ───────────────────────────────────────
let activeCategory = 'all';
let searchQuery = '';
let sortBy = 'default';

function getFilteredProducts() {
  let list = [...products];
  if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
  if (searchQuery) list = list.filter(p => p.name.toLowerCase().includes(searchQuery));
  if (sortBy === 'price-low')  list.sort((a,b) => a.price - b.price);
  if (sortBy === 'price-high') list.sort((a,b) => b.price - a.price);
  if (sortBy === 'rating')     list.sort((a,b) => b.rating - a.rating);
  return list;
}

function applyFilters() {
  const grid = document.getElementById('products-grid');
  if (grid) renderProductCards(getFilteredProducts(), grid);
}

function setupFilters() {
  // Category tabs
  const catBtns = document.querySelectorAll('.cat-btn');
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      catBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCategory = btn.dataset.cat;
      applyFilters();
    });
  });

  // Search
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      applyFilters();
    });
  }

  // Sort
  const sortSelect = document.getElementById('sort-select');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      sortBy = e.target.value;
      applyFilters();
    });
  }
}

// ── CART ─────────────────────────────────────────────────
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`"${product.name.substring(0, 28)}..." ditambahkan!`, 'success');
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  updateCartUI();
  showToast('Produk dihapus dari keranjang.', 'info');
}

function updateQty(productId, delta) {
  const item = cart.find(c => c.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }
  saveCart();
  updateCartUI();
}

function getCartTotal() {
  return cart.reduce((sum, c) => {
    const p = products.find(x => x.id === c.id);
    return sum + (p ? p.price * c.qty : 0);
  }, 0);
}

function updateCartUI() {
  const countEl  = document.getElementById('cart-count');
  const listEl   = document.getElementById('cart-items-list');
  const emptyEl  = document.getElementById('cart-empty-msg');
  const footerEl = document.getElementById('cart-footer');
  const totalEl  = document.getElementById('cart-total-amount');

  const totalItems = cart.reduce((s, c) => s + c.qty, 0);

  if (countEl) {
    countEl.textContent = totalItems;
    countEl.classList.toggle('hidden', totalItems === 0);
  }

  if (!listEl) return;

  // Clear existing items (keep empty msg)
  Array.from(listEl.children).forEach(el => {
    if (el.id !== 'cart-empty-msg') el.remove();
  });

  if (cart.length === 0) {
    if (emptyEl) emptyEl.style.display = '';
    if (footerEl) footerEl.style.display = 'none';
    return;
  }

  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';

  cart.forEach(c => {
    const p = products.find(x => x.id === c.id);
    if (!p) return;

    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <img class="cart-item-img" src="${p.imagePreset || 'images/noken.png'}" alt="${p.name}" onerror="this.src='images/noken.png'">
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${formatRp(p.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" data-id="${p.id}" data-delta="-1"><i class="fa-solid fa-minus"></i></button>
          <span class="qty-num">${c.qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-delta="1"><i class="fa-solid fa-plus"></i></button>
        </div>
      </div>
      <button class="cart-item-del" data-id="${p.id}"><i class="fa-solid fa-trash-can"></i></button>`;

    el.querySelectorAll('.qty-btn').forEach(btn => {
      btn.addEventListener('click', () => updateQty(btn.dataset.id, parseInt(btn.dataset.delta)));
    });
    el.querySelector('.cart-item-del').addEventListener('click', () => removeFromCart(p.id));

    listEl.appendChild(el);
  });

  if (totalEl) totalEl.textContent = formatRp(getCartTotal());
}

// ── CART SIDEBAR OPEN/CLOSE ───────────────────────────────
function openCart()  {
  document.getElementById('cart-sidebar')?.classList.add('open');
  document.getElementById('cart-overlay')?.classList.add('show');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-sidebar')?.classList.remove('open');
  document.getElementById('cart-overlay')?.classList.remove('show');
  document.body.style.overflow = '';
}

// ── MODAL HELPERS ─────────────────────────────────────────
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.add('show'); document.body.style.overflow = 'hidden'; }
}
function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) { modal.classList.remove('show'); document.body.style.overflow = ''; }
}

// ── PRODUCT DETAIL MODAL ──────────────────────────────────
function openProductModal(productId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;
  currentProductId = productId;

  const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
  const img = document.getElementById('modal-product-img');
  if (img) { img.src = p.imagePreset || 'images/noken.png'; img.alt = p.name; }

  set('modal-category', p.category.toUpperCase());
  set('modal-name', p.name);
  set('modal-price', formatRp(p.price));
  set('modal-desc', p.description);
  set('modal-rating-text', `${p.rating} (${p.ratingCount} ulasan)`);

  const starsEl = document.getElementById('modal-stars');
  if (starsEl) starsEl.innerHTML = getStarsHTML(p.rating);

  // Reviews
  const revList = document.getElementById('modal-reviews-list');
  if (revList) {
    if (!p.reviews || p.reviews.length === 0) {
      revList.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">Belum ada ulasan untuk produk ini.</p>';
    } else {
      revList.innerHTML = p.reviews.map(r => `
        <div class="review-item">
          <div class="review-header">
            <span class="review-author">${r.author}</span>
            <span class="review-date">${r.date}</span>
          </div>
          <div class="review-stars">${'<i class="fa-solid fa-star"></i>'.repeat(r.stars)}</div>
          <p class="review-text">${r.comment}</p>
        </div>`).join('');
    }
  }

  closeCart();
  openModal('product-modal');
}

// ── CHECKOUT MODAL ────────────────────────────────────────
function openCheckoutModal() {
  const summaryEl = document.getElementById('checkout-items-summary');
  const totalEl   = document.getElementById('checkout-summary-total');

  if (summaryEl) {
    summaryEl.innerHTML = cart.map(c => {
      const p = products.find(x => x.id === c.id);
      if (!p) return '';
      return `<div class="summary-item"><span>${p.name} ×${c.qty}</span><span>${formatRp(p.price * c.qty)}</span></div>`;
    }).join('');
  }

  if (totalEl) totalEl.textContent = formatRp(getCartTotal());

  closeCart();
  openModal('checkout-modal');
}

// ── PAYMENT METHOD SWITCHING ──────────────────────────────
function setupPaymentMethods() {
  const paymentRadios = document.querySelectorAll('input[name="payment"]');
  const ewalletOptions = document.getElementById('ewallet-sub-options');
  const radioEwallet = document.getElementById('radio-ewallet');

  if (!paymentRadios.length) return;

  function updatePaymentUI() {
    const selected = document.querySelector('input[name="payment"]:checked');
    document.querySelectorAll('.payment-option').forEach(opt => opt.classList.remove('selected'));
    if (selected) {
      const parentLabel = selected.closest('.payment-option') || selected.closest('label');
      if (parentLabel && parentLabel.classList.contains('payment-option')) {
        parentLabel.classList.add('selected');
      }
    }
    if (ewalletOptions) {
      ewalletOptions.classList.toggle('show', selected && selected.value === 'E-Wallet');
    }
  }

  paymentRadios.forEach(r => r.addEventListener('change', updatePaymentUI));
  updatePaymentUI();
}

// ── CHECKOUT FORM SUBMIT ──────────────────────────────────
function setupCheckoutForm() {
  const form = document.getElementById('checkout-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameVal    = document.getElementById('cust-name')?.value.trim();
    const phoneVal   = document.getElementById('cust-phone')?.value.trim();
    const addrVal    = document.getElementById('cust-address')?.value.trim();
    const shipVal    = document.getElementById('cust-shipping')?.value;
    const payMethod  = document.querySelector('input[name="payment"]:checked')?.value || 'Transfer Bank';
    const ewalletType = document.querySelector('input[name="ewallet-type"]:checked')?.value || '';
    const payLabel   = payMethod === 'E-Wallet' ? `E-Wallet (${ewalletType})` : payMethod;

    if (!nameVal || !phoneVal || !addrVal || !shipVal) {
      showToast('Mohon lengkapi semua data yang diperlukan!', 'error');
      return;
    }

    const orderId = generateOrderId();
    const newOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' }),
      customerName: nameVal,
      phone: phoneVal,
      address: addrVal,
      shipping: shipVal,
      payment: payLabel,
      items: cart.map(c => {
        const p = products.find(x => x.id === c.id);
        return { id: c.id, name: p?.name, price: p?.price, qty: c.qty, image: p?.imagePreset };
      }),
      total: getCartTotal(),
      status: 'Diproses'
    };

    orders.push(newOrder);
    saveOrders();

    cart = [];
    saveCart();
    updateCartUI();
    form.reset();
    closeModal('checkout-modal');

    // Show success modal
    const detailEl = document.getElementById('success-detail-content');
    if (detailEl) {
      detailEl.innerHTML = `
        <div class="success-detail-row"><span>ID Pesanan</span><strong>#${orderId}</strong></div>
        <div class="success-detail-row"><span>Nama Penerima</span><strong>${nameVal}</strong></div>
        <div class="success-detail-row"><span>Kurir</span><strong>${shipVal}</strong></div>
        <div class="success-detail-row"><span>Pembayaran</span><strong>${payLabel}</strong></div>
        <div class="success-detail-row"><span>Total</span><strong>${formatRp(newOrder.total)}</strong></div>`;
    }

    setTimeout(() => openModal('success-modal'), 150);
  });
}

// ── RATING MODAL ──────────────────────────────────────────
function openRatingModal(productId, orderId) {
  const p = products.find(x => x.id === productId);
  if (!p) return;

  const nameEl = document.getElementById('rating-product-name');
  const catEl  = document.getElementById('rating-product-cat');
  const pidEl  = document.getElementById('rating-product-id');
  const oidEl  = document.getElementById('rating-order-id');

  if (nameEl) nameEl.textContent = p.name;
  if (catEl)  catEl.textContent  = p.category;
  if (pidEl)  pidEl.value = productId;
  if (oidEl)  oidEl.value = orderId;

  // Reset stars
  document.querySelectorAll('.star-sel').forEach(s => s.style.color = 'var(--cream-dark)');
  const ratingValEl = document.getElementById('rating-value');
  if (ratingValEl) ratingValEl.value = '5';
  // Pre-select 5 stars
  document.querySelectorAll('.star-sel').forEach(s => {
    if (parseInt(s.dataset.val) <= 5) s.style.color = 'var(--gold)';
  });

  openModal('rating-modal');
}

function setupRatingModal() {
  // Star selector interaction
  const stars = document.querySelectorAll('.star-sel');
  const ratingValEl = document.getElementById('rating-value');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const val = parseInt(star.dataset.val);
      if (ratingValEl) ratingValEl.value = val;
      stars.forEach(s => {
        s.style.color = parseInt(s.dataset.val) <= val ? 'var(--gold)' : 'var(--cream-dark)';
      });
    });
    star.addEventListener('mouseenter', () => {
      const val = parseInt(star.dataset.val);
      stars.forEach(s => {
        s.style.color = parseInt(s.dataset.val) <= val ? 'var(--gold)' : 'var(--cream-dark)';
      });
    });
  });

  // Form submit
  const ratingForm = document.getElementById('rating-form');
  if (ratingForm) {
    ratingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const pid    = document.getElementById('rating-product-id')?.value;
      const oid    = document.getElementById('rating-order-id')?.value;
      const val    = parseInt(document.getElementById('rating-value')?.value || 5);
      const comment = document.getElementById('rating-comment')?.value.trim();
      const p = products.find(x => x.id === pid);
      if (!p) return;

      const newReview = {
        author: "Anda",
        stars: val,
        comment: comment || "Produk bagus, saya suka!",
        date: new Date().toLocaleDateString('id-ID')
      };
      if (!p.reviews) p.reviews = [];
      p.reviews.unshift(newReview);

      // Update rating
      const totalStars = p.reviews.reduce((s, r) => s + r.stars, 0);
      p.rating = parseFloat((totalStars / p.reviews.length).toFixed(1));
      p.ratingCount = p.reviews.length;

      saveProducts();
      closeModal('rating-modal');
      showToast('Ulasan berhasil dikirim. Terima kasih!', 'success');

      // Re-render if on koleksi page
      const grid = document.getElementById('products-grid');
      if (grid) applyFilters();
    });
  }

  document.getElementById('rating-cancel-btn')?.addEventListener('click', () => closeModal('rating-modal'));
  document.getElementById('rating-modal-close')?.addEventListener('click', () => closeModal('rating-modal'));
}


// ── HOMEPAGE: render 6 products ───────────────────────────
function setupHomePage() {
  const homeGrid = document.getElementById('home-products-grid');
  if (homeGrid) {
    renderProductCards(products.slice(0, 6), homeGrid);
  }
}

// ── BIND ALL SHARED EVENTS ────────────────────────────────
function bindSharedEvents() {
  // Cart toggle
  document.getElementById('cart-toggle-btn')?.addEventListener('click', openCart);
  document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
  document.getElementById('cart-overlay')?.addEventListener('click', closeCart);

  // Checkout button
  document.getElementById('checkout-btn')?.addEventListener('click', () => {
    if (cart.length === 0) { showToast('Keranjang masih kosong!', 'error'); return; }
    const cartPay = document.querySelector('input[name="cart-pay"]:checked');
    if (cartPay) {
      const modalPay = document.querySelector(`input[name="payment"][value="${cartPay.value}"]`);
      if (modalPay) {
        modalPay.checked = true;
        modalPay.dispatchEvent(new Event('change'));
      }
    }
    openCheckoutModal();
  });

  // Close modals
  document.getElementById('product-modal-close')?.addEventListener('click', () => closeModal('product-modal'));
  document.getElementById('checkout-modal-close')?.addEventListener('click', () => closeModal('checkout-modal'));
  document.getElementById('checkout-cancel-btn')?.addEventListener('click', () => closeModal('checkout-modal'));
  document.getElementById('success-close-btn')?.addEventListener('click', () => closeModal('success-modal'));

  // Close modals on overlay click
  ['product-modal', 'checkout-modal', 'success-modal', 'rating-modal'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('click', (e) => { if (e.target === el) closeModal(id); });
    }
  });

  // Add to cart from detail modal
  document.getElementById('modal-add-to-cart')?.addEventListener('click', () => {
    if (currentProductId) {
      addToCart(currentProductId);
      closeModal('product-modal');
      openCart();
    }
  });

  // Payment method setup
  setupPaymentMethods();

  // Checkout form submit
  setupCheckoutForm();

  // Rating modal
  setupRatingModal();
}

// ── MAIN INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initState();
  updateCartUI();
  bindSharedEvents();

  // Page-specific setup
  const page = window.location.pathname;
  const isKoleksi  = page.includes('koleksi');
  const isSejarah  = page.includes('sejarah');
  const isTentang  = page.includes('tentang');
  const isAdmin    = page.includes('admin');
  const isHome     = !isKoleksi && !isSejarah && !isTentang && !isAdmin;

  if (isHome) {
    setupHomePage();
  }

  if (isKoleksi) {
    renderProductCards(products, document.getElementById('products-grid'));
    setupFilters();

    // URL param category filter
    const urlCat = new URLSearchParams(window.location.search).get('cat');
    if (urlCat) {
      activeCategory = urlCat;
      const btn = document.querySelector(`.cat-btn[data-cat="${urlCat}"]`);
      if (btn) {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
      }
    }
  }
});
