// --- NOKENCRAFT APPLICATION LOGIC ---

// Default Seed Data for Papuan Handicrafts
const DEFAULT_PRODUCTS = [
    {
        id: "prod-1",
        name: "Noken Serat Kulit Kayu Jayawijaya",
        price: 250000,
        category: "Tas",
        description: "Tas rajut tradisional khas Papua yang dibuat secara manual dari serat kulit kayu pilihan asli pegunungan Jayawijaya. Dirajut dengan penuh ketelitian oleh mama-mama Papua. Tas ini sangat kuat, elastis, dan sarat nilai budaya sebagai simbol kehidupan masyarakat Papua.",
        imagePreset: "noken",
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
        name: "Mahkota Bulu Cendrawasih Etnik Adat",
        price: 450000,
        category: "Aksesoris",
        description: "Hiasan kepala adat tradisional Papua yang melambangkan kehormatan dan status sosial tinggi. Dibuat menggunakan bulu tiruan/bulu unggas pilihan bernuansa emas kecokelatan untuk melestarikan lingkungan, dipadukan dengan anyaman serat tanaman alami yang kokoh. Sangat megah untuk pajangan seni atau pertunjukan.",
        imagePreset: "mahkota",
        rating: 4.9,
        ratingCount: 3,
        reviews: [
            { author: "Dian Pratama", stars: 5, comment: "Detail anyamannya luar biasa rapi. Bulunya terlihat sangat cantik dan tidak rontok.", date: "2026-05-22" },
            { author: "Maria G.", stars: 5, comment: "Sangat megah! Dipakai untuk acara pentas seni sekolah langsung jadi pusat perhatian.", date: "2026-06-02" },
            { author: "Hendry", stars: 4, comment: "Karya seni etnik yang indah. Kemasan kayu sangat aman melindungi bulu-bulu mahkota.", date: "2026-06-15" }
        ]
    },
    {
        id: "prod-3",
        name: "Kalung Mutiara Hitam Laut Sorong",
        price: 1200000,
        category: "Perhiasan",
        description: "Kalung mutiara laut eksklusif yang menggunakan Mutiara Hitam (Black Pearl) asli hasil budidaya perairan laut dalam Sorong, Papua Barat. Mutiara memiliki kilau gradasi abu-abu gelap keemasan yang menawan. Dirangkai dengan tali logam berlapis perak murni yang elegan.",
        imagePreset: "https://i.pinimg.com/736x/e6/86/79/e6867901c33d86f6d22400bf93b4f1de.jpg",
        rating: 5.0,
        ratingCount: 2,
        reviews: [
            { author: "Christina S.", stars: 5, comment: "Mutiara hitamnya berkilau indah sekali. Pengiriman aman dengan kotak beludru merah yang mewah.", date: "2026-06-01" },
            { author: "Amalia", stars: 5, comment: "Kado ulang tahun pernikahan terbaik. Istri saya sangat menyukainya. Keaslian terjamin.", date: "2026-06-19" }
        ]
    },
    {
        id: "prod-4",
        name: "Patung Kayu Seni Ukir Suku Asmat",
        price: 750000,
        category: "Pajangan",
        description: "Ukiran seni rupa legendaris dari Suku Asmat yang terkenal di dunia internasional. Dipahat secara tradisional dari kayu besi/kayu bakau merah setempat. Menampilkan figur leluhur adat yang melambangkan kekuatan spiritual pelindung. Cocok sebagai pajangan bernilai seni tinggi.",
        imagePreset: "patung",
        rating: 4.6,
        ratingCount: 3,
        reviews: [
            { author: "Rudi H.", stars: 5, comment: "Pahatan sangat berkarakter dan kayu terasa berat serta solid. Luar biasa karya anak bangsa.", date: "2026-06-03" },
            { author: "Melky O.", stars: 4, comment: "Pahatannya rapi dan ekspresif. Pengemasan tebal sekali untuk luar kota.", date: "2026-06-08" },
            { author: "Aris K.", stars: 5, comment: "Sangat artistik dipajang di ruang tamu. Kesan etniknya kuat sekali.", date: "2026-06-16" }
        ]
    },
    {
        id: "prod-5",
        name: "Alat Musik Tifa Ukir khas Merauke",
        price: 380000,
        category: "Alat Musik",
        description: "Alat musik pukul tradisional Papua (sejenis kendang) yang dibuat dari satu batang pohon kayu linggua yang dikosongkan bagian tengahnya. Ditutup dengan kulit binatang kering dan diikat anyaman rotan. Diberi hiasan ukiran bermotif fauna khas Papua Selatan. Dapat dimainkan atau dipajang.",
        imagePreset: "tifa",
        rating: 4.7,
        ratingCount: 4,
        reviews: [
            { author: "Kevin J.", stars: 5, comment: "Suara ketukan tifanya mantap dan nyaring. Ukiran kayunya juga dalam dan rapi.", date: "2026-05-18" },
            { author: "Linda", stars: 4, comment: "Ukuran pas untuk dekorasi sudut ruangan. Warnanya cokelat tua yang gagah.", date: "2026-05-29" },
            { author: "Frans P.", stars: 5, comment: "Pengiriman cepat dan tifa dikemas dengan bubble wrap tebal.", date: "2026-06-11" },
            { author: "Hendra", stars: 5, comment: "Sangat senang belanja di sini, respons admin cepat. Tifa berfungsi baik.", date: "2026-06-22" }
        ]
    }
];

// App State Management
let products = [];
let cart = [];
let orders = [];

// Initialize Application State from Local Storage
function initState() {
    // Products State
    const storedProducts = localStorage.getItem("noken_products");
    if (!storedProducts) {
        products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        localStorage.setItem("noken_products", JSON.stringify(products));
    } else {
        products = JSON.parse(storedProducts);
        // Migration: Update prod-5 category to "Alat Musik" if it's still "Pajangan"
        const prod5 = products.find(p => p.id === "prod-5");
        if (prod5 && prod5.category === "Pajangan") {
            prod5.category = "Alat Musik";
            saveProducts();
        }
    }

    // Cart State
    const storedCart = localStorage.getItem("noken_cart");
    if (storedCart) {
        cart = JSON.parse(storedCart);
    } else {
        cart = [];
    }

    // Orders State
    const storedOrders = localStorage.getItem("noken_orders");
    if (storedOrders) {
        orders = JSON.parse(storedOrders);
    } else {
        orders = [];
    }
}

// Save State helpers
function saveProducts() {
    localStorage.setItem("noken_products", JSON.stringify(products));
}

function saveCart() {
    localStorage.setItem("noken_cart", JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem("noken_orders", JSON.stringify(orders));
}

// Reset Database to Seed Data
function resetDatabase() {
    if (confirm("Apakah Anda yakin ingin menyetel ulang database produk ke data awal? Semua ulasan baru dan produk tambahan Anda akan dihapus.")) {
        products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
        saveProducts();
        showToast("Database produk berhasil disetel ulang!", "success");
        renderProducts();
        renderAdminProductsList();
    }
}

// Formatter helper for Indonesian Rupiah (IDR)
function formatRupiah(amount) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Icon getter based on ImagePreset values
function getCategoryIconClass(preset) {
    switch (preset) {
        case "noken": return "fa-solid fa-bag-shopping";
        case "mahkota": return "fa-solid fa-crown";
        case "mutiara": return "fa-solid fa-gem";
        case "patung": return "fa-solid fa-monument";
        case "tifa": return "fa-solid fa-drum";
        default: return "fa-solid fa-gift";
    }
}

// Rating Stars Generator Helper
function generateStarsHtml(rating) {
    let starsHtml = "";
    const floorRating = Math.floor(rating);
    const hasHalf = rating - floorRating >= 0.4;

    for (let i = 1; i <= 5; i++) {
        if (i <= floorRating) {
            starsHtml += '<i class="fa-solid fa-star"></i>';
        } else if (i === floorRating + 1 && hasHalf) {
            starsHtml += '<i class="fa-solid fa-star-half-stroke"></i>';
        } else {
            starsHtml += '<i class="fa-regular fa-star"></i>';
        }
    }
    return starsHtml;
}

// Toast Notifications Helper
function showToast(message, type = "success") {
    const toast = document.getElementById("toast");
    const toastIcon = document.getElementById("toast-icon");
    const toastMsg = document.getElementById("toast-message");

    toastMsg.innerText = message;

    if (type === "success") {
        toastIcon.className = "fa-solid fa-circle-check toast-icon";
        toastIcon.style.color = "#4BB543";
    } else if (type === "error") {
        toastIcon.className = "fa-solid fa-circle-exclamation toast-icon";
        toastIcon.style.color = "#D9383A";
    } else if (type === "info") {
        toastIcon.className = "fa-solid fa-circle-info toast-icon";
        toastIcon.style.color = "#D4AF37";
    }

    toast.classList.add("active");
    toast.classList.remove("hidden");

    setTimeout(() => {
        toast.classList.remove("active");
        setTimeout(() => toast.classList.add("hidden"), 300);
    }, 3000);
}

// --- RENDERING VIEWS ---

// 1. Render Product Catalog Grid (Customer view)
function renderProducts() {
    const grid = document.getElementById("products-grid");
    const noProductsState = document.getElementById("no-products-state");
    const searchVal = document.getElementById("search-input").value.toLowerCase().trim();

    // Find active category
    const activeCategoryBtn = document.querySelector("#category-filter-container .cat-btn.active");
    const categoryVal = activeCategoryBtn ? activeCategoryBtn.getAttribute("data-category") : "all";

    // Find sort value
    const sortVal = document.getElementById("sort-select").value;

    // Filter logic
    let filtered = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchVal) ||
            product.description.toLowerCase().includes(searchVal);
        const matchesCategory = categoryVal === "all" || product.category === categoryVal;
        return matchesSearch && matchesCategory;
    });

    // Sort logic
    if (sortVal === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Clear and draw grid
    grid.innerHTML = "";

    if (filtered.length === 0) {
        noProductsState.classList.remove("hidden");
        grid.style.display = "none";
    } else {
        noProductsState.classList.add("hidden");
        grid.style.display = "grid";

        filtered.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            card.setAttribute("data-id", product.id);
            card.setAttribute("data-preset-image", product.imagePreset);

            const starsHtml = generateStarsHtml(product.rating);
            const formattedPrice = formatRupiah(product.price);
            const iconClass = getCategoryIconClass(product.imagePreset);

            card.innerHTML = `
                <div class="product-visual-wrapper">
                    <span class="product-category-tag">${product.category}</span>
                    <i class="${iconClass}"></i>
                </div>
                <div class="product-details">
                    <div class="product-rating">
                        <div class="stars">${starsHtml}</div>
                        <span class="rating-num">${product.rating.toFixed(1)}</span>
                        <span class="rating-count">(${product.ratingCount})</span>
                    </div>
                    <h3 class="product-title">
                        <a href="#" class="open-details-link">${product.name}</a>
                    </h3>
                    <div class="product-price-row">
                        <span class="product-price">${formattedPrice}</span>
                        <button class="add-cart-btn-icon add-to-cart-btn" aria-label="Tambah ke keranjang">
                            <i class="fa-solid fa-plus"></i>
                        </button>
                    </div>
                </div>
            `;

            // Add click listeners to card components for detail view modal
            const detailTriggers = card.querySelectorAll(".open-details-link, .product-visual-wrapper");
            detailTriggers.forEach(el => {
                el.addEventListener("click", (e) => {
                    e.preventDefault();
                    openProductDetailModal(product.id);
                });
            });

            // Add click listener to add to cart button
            const cartBtn = card.querySelector(".add-to-cart-btn");
            cartBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                addToCart(product.id);
            });

            grid.appendChild(card);
        });
    }
}

// 2. Render Cart Drawer list
function renderCart() {
    const container = document.getElementById("cart-items-list");
    const countBadge = document.getElementById("cart-count");
    const emptyMsg = document.getElementById("cart-empty-message");
    const footer = document.getElementById("cart-footer");
    const totalAmountSpan = document.getElementById("cart-total-amount");

    // Count Badge update
    const totalQty = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    countBadge.innerText = totalQty;

    if (cart.length === 0) {
        container.innerHTML = "";
        emptyMsg.style.display = "flex";
        footer.style.display = "none";
        return;
    }

    emptyMsg.style.display = "none";
    footer.style.display = "flex";
    container.innerHTML = "";

    let subtotal = 0;

    cart.forEach(item => {
        const product = products.find(p => p.id === item.productId);
        if (!product) return; // safety

        const lineTotal = product.price * item.quantity;
        subtotal += lineTotal;

        const cartItemDiv = document.createElement("div");
        cartItemDiv.className = "cart-item";
        cartItemDiv.innerHTML = `
            <div class="cart-item-visual">
                <i class="${getCategoryIconClass(product.imagePreset)}"></i>
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${product.name}</h4>
                <div class="cart-item-price">${formatRupiah(product.price)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="qty-btn dec-qty-btn" data-id="${item.productId}"><i class="fa-solid fa-minus"></i></button>
                    <span class="qty-val">${item.quantity}</span>
                    <button class="qty-btn inc-qty-btn" data-id="${item.productId}"><i class="fa-solid fa-plus"></i></button>
                </div>
                <button class="cart-item-remove remove-cart-btn" data-id="${item.productId}">
                    <i class="fa-regular fa-trash-can"></i> Hapus
                </button>
            </div>
        `;

        // Event Listeners for quantity adjust
        cartItemDiv.querySelector(".dec-qty-btn").addEventListener("click", () => updateCartQty(item.productId, -1));
        cartItemDiv.querySelector(".inc-qty-btn").addEventListener("click", () => updateCartQty(item.productId, 1));
        cartItemDiv.querySelector(".remove-cart-btn").addEventListener("click", () => removeCartItem(item.productId));

        container.appendChild(cartItemDiv);
    });

    totalAmountSpan.innerText = formatRupiah(subtotal);
}

// 3. Render Admin Product Table List
function renderAdminProductsList() {
    const tableBody = document.getElementById("admin-product-table-body");
    tableBody.innerHTML = "";

    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <div class="admin-table-img-cell">
                    <i class="${getCategoryIconClass(product.imagePreset)}"></i>
                </div>
            </td>
            <td>
                <div class="admin-table-title">${product.name}</div>
                <div style="font-size: 0.8rem; color: var(--color-text-muted); max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                    ${product.description}
                </div>
            </td>
            <td><span class="admin-table-cat">${product.category}</span></td>
            <td><strong>${formatRupiah(product.price)}</strong></td>
            <td class="text-center">
                <button class="btn btn-danger btn-sm btn-delete-product" data-id="${product.id}">
                    <i class="fa-solid fa-trash"></i> Hapus
                </button>
            </td>
        `;

        // Listener for delete
        row.querySelector(".btn-delete-product").addEventListener("click", () => deleteProduct(product.id));

        tableBody.appendChild(row);
    });
}

// 4. Render Customer Orders History and ratings link
function renderOrderHistory() {
    const list = document.getElementById("orders-list");
    const emptyState = document.getElementById("empty-orders-state");

    if (orders.length === 0) {
        list.innerHTML = "";
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";
    list.innerHTML = "";

    // Render orders starting from newest
    [...orders].reverse().forEach(order => {
        const orderCard = document.createElement("div");
        orderCard.className = "order-card";

        let productsLinesHtml = "";

        order.items.forEach(item => {
            // Find active product state to check matching details if needed
            const rateBtnHtml = item.rated
                ? `<span class="badge text-muted" style="font-size: 0.85rem;"><i class="fa-solid fa-circle-check text-success"></i> Sudah Dinilai</span>`
                : `<button class="btn btn-outline btn-sm give-rating-btn" data-prod-id="${item.productId}" data-prod-name="${item.name}" data-prod-cat="${item.category}" data-order-id="${order.id}">
                     <i class="fa-solid fa-star"></i> Beri Ulasan & Rating
                   </button>`;

            productsLinesHtml += `
                <div class="order-product-line">
                    <div class="order-product-visual">
                        <i class="${getCategoryIconClass(item.imagePreset)}"></i>
                    </div>
                    <div class="order-product-info">
                        <div class="order-product-title">${item.name}</div>
                        <div class="order-product-meta">${item.quantity} barang x ${formatRupiah(item.price)}</div>
                    </div>
                    <div class="order-product-actions">
                        ${rateBtnHtml}
                    </div>
                </div>
            `;
        });

        orderCard.innerHTML = `
            <div class="order-card-header">
                <div class="order-id-date">
                    <span class="order-id">${order.id}</span>
                    <span class="order-date">Tanggal Pemesanan: ${order.date}</span>
                </div>
                <div class="order-status-badge"><i class="fa-solid fa-circle-check"></i> Pesanan Selesai</div>
            </div>
            <div class="order-card-body">
                <div class="order-products-list">
                    ${productsLinesHtml}
                </div>
                <div class="order-footer-details">
                    <div class="order-shipping-summary">
                        <strong>Alamat Kirim:</strong><br>
                        ${order.customerName} (${order.customerPhone})<br>
                        ${order.customerAddress}<br>
                        <span style="font-style: italic; font-weight: 500;"><i class="fa-solid fa-truck"></i> Pengiriman: ${order.shippingMethod}</span>
                    </div>
                    <div class="order-price-summary">
                        <span>Total Belanja:</span>
                        <div class="order-grand-total">${formatRupiah(order.totalAmount)}</div>
                    </div>
                </div>
            </div>
        `;

        // Add event listeners to rating buttons inside this card
        orderCard.querySelectorAll(".give-rating-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const prodId = btn.getAttribute("data-prod-id");
                const prodName = btn.getAttribute("data-prod-name");
                const prodCat = btn.getAttribute("data-prod-cat");
                const orderId = btn.getAttribute("data-order-id");
                openRatingModal(prodId, prodName, prodCat, orderId);
            });
        });

        list.appendChild(orderCard);
    });
}

// --- STATE ACTIONS ---

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.productId === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            productId: productId,
            quantity: 1
        });
    }

    saveCart();
    renderCart();
    showToast(`"${product.name}" berhasil dimasukkan ke keranjang!`, "success");
}

// Adjust Cart quantity
function updateCartQty(productId, amount) {
    const item = cart.find(item => item.productId === productId);
    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeCartItem(productId);
    } else {
        saveCart();
        renderCart();
    }
}

// Remove from Cart
function removeCartItem(productId) {
    cart = cart.filter(item => item.productId !== productId);
    saveCart();
    renderCart();
    showToast("Produk dikeluarkan dari keranjang.", "info");
}

// Add New Product (Admin panel)
function createProduct(name, price, category, description, imagePreset) {
    const newId = "prod-" + Date.now();
    const newProduct = {
        id: newId,
        name: name,
        price: parseInt(price),
        category: category,
        description: description,
        imagePreset: imagePreset,
        rating: 0.0,
        ratingCount: 0,
        reviews: []
    };

    products.unshift(newProduct); // Add to the beginning of the list
    saveProducts();

    showToast(`Produk "${name}" berhasil ditambahkan ke katalog!`, "success");
    renderProducts();
    renderAdminProductsList();
}

// Delete Product (Admin panel)
function deleteProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    if (confirm(`Apakah Anda yakin ingin menghapus "${product.name}" dari katalog?`)) {
        products = products.filter(p => p.id !== productId);
        saveProducts();

        // Also remove from cart if it's there
        cart = cart.filter(item => item.productId !== productId);
        saveCart();

        showToast("Produk berhasil dihapus dari katalog.", "info");
        renderProducts();
        renderCart();
        renderAdminProductsList();
    }
}

// Checkout Form Submit
function submitCheckout(customerName, customerPhone, shippingMethod, customerAddress) {
    if (cart.length === 0) {
        showToast("Keranjang Anda kosong!", "error");
        return;
    }

    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const dateObj = new Date();
    const formattedDate = dateObj.getFullYear() + "-" +
        String(dateObj.getMonth() + 1).padStart(2, '0') + "-" +
        String(dateObj.getDate()).padStart(2, '0');

    let orderItems = [];
    let orderTotal = 0;

    cart.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (!prod) return;

        const linePrice = prod.price * item.quantity;
        orderTotal += linePrice;

        orderItems.push({
            productId: item.productId,
            name: prod.name,
            price: prod.price,
            quantity: item.quantity,
            category: prod.category,
            imagePreset: prod.imagePreset,
            rated: false
        });
    });

    const newOrder = {
        id: orderId,
        date: formattedDate,
        customerName: customerName,
        customerPhone: customerPhone,
        shippingMethod: shippingMethod,
        customerAddress: customerAddress,
        items: orderItems,
        totalAmount: orderTotal
    };

    // Save Order
    orders.push(newOrder);
    saveOrders();

    // Clear Cart
    cart = [];
    saveCart();
    renderCart();

    // Close modal
    closeModal("checkout-modal");

    // Switch to Orders Page and show success message
    switchTab("orders");
    showToast(`Pemesanan sukses! Kode Pesanan Anda: ${orderId}`, "success");
    renderOrderHistory();
}

// Give Rating & Review Submit
function submitProductRating(productId, orderId, stars, reviewComment) {
    const product = products.find(p => p.id === productId);
    const order = orders.find(o => o.id === orderId);

    if (!product || !order) {
        showToast("Terjadi kesalahan. Data tidak valid.", "error");
        return;
    }

    const authorName = order.customerName || "Pelanggan";
    const dateObj = new Date();
    const formattedDate = dateObj.getFullYear() + "-" +
        String(dateObj.getMonth() + 1).padStart(2, '0') + "-" +
        String(dateObj.getDate()).padStart(2, '0');

    const newReview = {
        author: authorName,
        stars: parseInt(stars),
        comment: reviewComment.trim(),
        date: formattedDate
    };

    // Update Product Reviews & Rating Math
    if (!product.reviews) product.reviews = [];
    product.reviews.push(newReview);

    const totalStars = product.reviews.reduce((acc, curr) => acc + curr.stars, 0);
    product.rating = totalStars / product.reviews.length;
    product.ratingCount = product.reviews.length;

    // Mark item as rated in this order
    const orderedItem = order.items.find(item => item.productId === productId);
    if (orderedItem) {
        orderedItem.rated = true;
    }

    // Save to LocalStorage
    saveProducts();
    saveOrders();

    // Close Modal
    closeModal("rating-modal");

    // Rerenders
    showToast(`Ulasan bintang ${stars} berhasil dikirim untuk "${product.name}"!`, "success");
    renderProducts();
    renderOrderHistory();
}

// --- MODAL TRIGGER CONTROLLERS ---

function openProductDetailModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById("product-detail-modal");

    // Setup info text
    document.getElementById("detail-product-category").innerText = product.category;
    document.getElementById("detail-product-name").innerText = product.name;
    document.getElementById("detail-product-price").innerText = formatRupiah(product.price);
    document.getElementById("detail-product-desc").innerText = product.description;

    // Setup Visual Side theme
    const visualSide = document.getElementById("detail-product-visual");
    visualSide.setAttribute("data-theme", product.imagePreset);
    visualSide.innerHTML = `<i class="${getCategoryIconClass(product.imagePreset)}"></i>`;

    // Setup stars rating row
    const starsContainer = document.getElementById("detail-product-stars");
    starsContainer.innerHTML = generateStarsHtml(product.rating);
    document.getElementById("detail-product-rating-value").innerText =
        `${product.rating.toFixed(1)} (${product.ratingCount} Ulasan)`;

    // Set add button data ID
    const addBtn = document.getElementById("detail-add-to-cart-btn");
    addBtn.setAttribute("data-id", product.id);

    // Setup Reviews List
    const reviewsContainer = document.getElementById("detail-product-reviews");
    reviewsContainer.innerHTML = "";

    if (!product.reviews || product.reviews.length === 0) {
        reviewsContainer.innerHTML = `<div style="font-style: italic; color: var(--color-text-muted); font-size: 0.9rem;">Belum ada ulasan untuk produk ini. Jadilah yang pertama memberikan penilaian!</div>`;
    } else {
        product.reviews.forEach(review => {
            const reviewDiv = document.createElement("div");
            reviewDiv.className = "review-item";
            reviewDiv.innerHTML = `
                <div class="review-header">
                    <span class="review-author">${review.author}</span>
                    <span style="color: var(--color-accent-gold); font-size: 0.8rem;">
                        ${generateStarsHtml(review.stars)} (${review.stars}/5)
                    </span>
                </div>
                <div class="review-comment">"${review.comment || 'Tanpa ulasan tertulis.'}"</div>
                <div style="font-size: 0.75rem; color: var(--color-text-muted); text-align: right; margin-top: 4px;">
                    ${review.date}
                </div>
            `;
            reviewsContainer.appendChild(reviewDiv);
        });
    }

    modal.classList.add("active");
}

function openCheckoutModal() {
    if (cart.length === 0) {
        showToast("Tambahkan barang ke keranjang terlebih dahulu!", "error");
        return;
    }

    // Close the cart sidebar drawer
    closeCartSidebar();

    const modal = document.getElementById("checkout-modal");
    const summaryContainer = document.getElementById("checkout-items-summary");
    const summaryTotal = document.getElementById("checkout-summary-total");

    summaryContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
        const prod = products.find(p => p.id === item.productId);
        if (!prod) return;

        const lineTotal = prod.price * item.quantity;
        total += lineTotal;

        const lineDiv = document.createElement("div");
        lineDiv.className = "checkout-item-summary-line";
        lineDiv.innerHTML = `
            <span>${prod.name} <strong>x${item.quantity}</strong></span>
            <span>${formatRupiah(lineTotal)}</span>
        `;
        summaryContainer.appendChild(lineDiv);
    });

    summaryTotal.innerText = formatRupiah(total);

    // Clear forms inputs
    document.getElementById("checkout-form").reset();

    modal.classList.add("active");
}

function openRatingModal(prodId, prodName, prodCat, orderId) {
    const modal = document.getElementById("rating-modal");

    document.getElementById("rating-form-product-id").value = prodId;
    document.getElementById("rating-form-order-id").value = orderId;
    document.getElementById("rating-product-title").innerText = prodName;
    document.getElementById("rating-product-category").innerText = prodCat;

    // Reset star buttons inside rating modal to default 5 stars
    setRatingStarsInput(5);
    document.getElementById("rating-review-text").value = "";

    modal.classList.add("active");
}

function setRatingStarsInput(val) {
    document.getElementById("rating-value-input").value = val;
    const starsBtns = document.querySelectorAll("#rating-stars-input-container .star-select-btn");

    starsBtns.forEach(btn => {
        const starVal = parseInt(btn.getAttribute("data-value"));
        const starIcon = btn.querySelector("i");
        if (starVal <= val) {
            starIcon.className = "fa-solid fa-star";
            btn.classList.add("active");
        } else {
            starIcon.className = "fa-regular fa-star";
            btn.classList.remove("active");
        }
    });
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
}

// --- NAVIGATION & TABS ACTION ---

function switchTab(tabId) {
    // Nav links highlights
    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // Active section reveal
    document.querySelectorAll(".app-section").forEach(sec => {
        sec.classList.remove("active");
    });

    if (tabId === "catalog") {
        document.getElementById("tab-catalog").classList.add("active");
        document.getElementById("sec-catalog").classList.add("active");
        renderProducts();
    } else if (tabId === "orders") {
        document.getElementById("tab-orders").classList.add("active");
        document.getElementById("sec-orders").classList.add("active");
        renderOrderHistory();
    } else if (tabId === "admin") {
        document.getElementById("tab-admin").classList.add("active");
        document.getElementById("sec-admin").classList.add("active");
        renderAdminProductsList();
    }

    // Scroll window back to top on tab swap
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function openCartSidebar() {
    document.getElementById("cart-sidebar").classList.add("active");
    document.getElementById("cart-overlay").classList.add("active");
}

function closeCartSidebar() {
    document.getElementById("cart-sidebar").classList.remove("active");
    document.getElementById("cart-overlay").classList.remove("active");
}

// --- INITIALIZE EVENT LISTENERS ---

document.addEventListener("DOMContentLoaded", () => {
    // 1. Init Data State
    initState();

    // 2. Initial renders
    renderProducts();
    renderCart();

    // 3. Tab Navigation Handlers
    document.getElementById("tab-catalog").addEventListener("click", (e) => { e.preventDefault(); switchTab("catalog"); });
    document.getElementById("tab-orders").addEventListener("click", (e) => { e.preventDefault(); switchTab("orders"); });
    document.getElementById("tab-admin").addEventListener("click", (e) => { e.preventDefault(); switchTab("admin"); });
    document.getElementById("nav-logo-btn").addEventListener("click", (e) => { e.preventDefault(); switchTab("catalog"); });

    // Back to gallery button inside Empty orders screen
    document.querySelector(".back-to-gallery-btn").addEventListener("click", () => switchTab("catalog"));

    // 4. Cart Drawer Toggle Actions
    document.getElementById("cart-toggle-btn").addEventListener("click", openCartSidebar);
    document.getElementById("cart-close-btn").addEventListener("click", closeCartSidebar);
    document.getElementById("cart-overlay").addEventListener("click", closeCartSidebar);

    // 5. Search, Category Filters, and Sort handlers
    document.getElementById("search-input").addEventListener("input", renderProducts);
    document.getElementById("sort-select").addEventListener("change", renderProducts);

    const catContainer = document.getElementById("category-filter-container");
    catContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("cat-btn")) {
            // Remove active highlight from brothers
            catContainer.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
            // Set active to clicked
            e.target.classList.add("active");
            // Rerender products grid
            renderProducts();
        }
    });

    // Scroll to catalog section inside hero banner CTA click
    document.querySelector(".scroll-to-catalog").addEventListener("click", function (e) {
        e.preventDefault();
        const targetId = this.getAttribute("href");
        document.querySelector(targetId).scrollIntoView({ behavior: "smooth" });
    });

    // 6. Modals Close Triggers
    document.getElementById("detail-modal-close").addEventListener("click", () => closeModal("product-detail-modal"));
    document.getElementById("checkout-modal-close").addEventListener("click", () => closeModal("checkout-modal"));
    document.getElementById("checkout-cancel-btn").addEventListener("click", () => closeModal("checkout-modal"));
    document.getElementById("rating-modal-close").addEventListener("click", () => closeModal("rating-modal"));
    document.getElementById("rating-cancel-btn").addEventListener("click", () => closeModal("rating-modal"));

    // Close modal on clicking backdrop overlay area
    window.addEventListener("click", (e) => {
        if (e.target.classList.contains("modal-overlay")) {
            e.target.classList.remove("active");
        }
    });

    // Add to cart from Details Modal action
    document.getElementById("detail-add-to-cart-btn").addEventListener("click", function () {
        const id = this.getAttribute("data-id");
        addToCart(id);
        closeModal("product-detail-modal");
    });

    // 7. Cart Drawer Checkout Button Click
    document.getElementById("checkout-btn").addEventListener("click", openCheckoutModal);

    // 8. Checkout Form Submission
    document.getElementById("checkout-form").addEventListener("submit", function (e) {
        e.preventDefault();

        const customerName = document.getElementById("customer-name").value;
        const customerPhone = document.getElementById("customer-phone").value;
        const shippingMethod = document.getElementById("shipping-method").value;
        const customerAddress = document.getElementById("customer-address").value;

        // Show simulated loader on submit btn
        const submitBtn = document.getElementById("checkout-submit-btn");
        const origHtml = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Memproses Pesanan...`;

        setTimeout(() => {
            submitCheckout(customerName, customerPhone, shippingMethod, customerAddress);
            submitBtn.disabled = false;
            submitBtn.innerHTML = origHtml;
        }, 1200);
    });

    // 9. Admin panel: Add New Product Form Submit
    document.getElementById("add-product-form").addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("admin-prod-name").value;
        const price = document.getElementById("admin-prod-price").value;
        const category = document.getElementById("admin-prod-category").value;
        const description = document.getElementById("admin-prod-desc").value;

        // Find checked image radio preset
        const checkedRadio = document.querySelector('input[name="prod-image-preset"]:checked');
        const imagePreset = checkedRadio ? checkedRadio.value : "noken";

        createProduct(name, price, category, description, imagePreset);

        // Reset form
        this.reset();

        // Set first preset radio checked again
        document.querySelector('input[name="prod-image-preset"][value="noken"]').checked = true;
    });

    // Reset DB button (admin)
    document.getElementById("btn-reset-db").addEventListener("click", resetDatabase);

    // 10. Rating Modal: Star Input Selectors Click
    const starsSelector = document.getElementById("rating-stars-input-container");
    starsSelector.addEventListener("click", (e) => {
        const starBtn = e.target.closest(".star-select-btn");
        if (starBtn) {
            const val = parseInt(starBtn.getAttribute("data-value"));
            setRatingStarsInput(val);
        }
    });

    // 11. Rating Form Submit
    document.getElementById("rating-form").addEventListener("submit", function (e) {
        e.preventDefault();

        const prodId = document.getElementById("rating-form-product-id").value;
        const orderId = document.getElementById("rating-form-order-id").value;
        const starsVal = document.getElementById("rating-value-input").value;
        const comment = document.getElementById("rating-review-text").value;

        submitProductRating(prodId, orderId, starsVal, comment);
    });
});
