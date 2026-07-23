// ════════════════════════════════════════════════════════
//  ETNOCRAFT — ADMIN PANEL LOGIC
//  Manages product catalog: add, delete, reset
// ════════════════════════════════════════════════════════

// ── ADMIN TABLE RENDER ────────────────────────────────────
function renderAdminTable() {
  const tbody = document.getElementById('admin-table-body');
  if (!tbody) return;

  tbody.innerHTML = '';
  products.forEach(p => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td><img class="admin-thumb" src="${p.imagePreset || 'images/noken.png'}" alt="${p.name}" onerror="this.src='images/noken.png'"></td>
      <td class="admin-prod-name">${p.name}<br><small style="color:var(--text-muted);font-weight:400;">${p.origin || ''}</small></td>
      <td><span class="admin-category">${p.category}</span></td>
      <td class="admin-price">${formatRp(p.price)}</td>
      <td style="text-align:center;">
        <button class="btn-del" data-id="${p.id}"><i class="fa-solid fa-trash"></i> Hapus</button>
      </td>`;
    tr.querySelector('.btn-del').addEventListener('click', () => {
      if (confirm(`Hapus "${p.name}"?`)) {
        products = products.filter(x => x.id !== p.id);
        saveProducts();
        renderAdminTable();
        showToast('Produk berhasil dihapus.', 'info');
      }
    });
    tbody.appendChild(tr);
  });
}

// ── ADMIN FORM SETUP ──────────────────────────────────────
function setupAdminForm() {
  const form = document.getElementById('add-product-form');
  const fileInput = document.getElementById('admin-file');
  const previewName = document.getElementById('file-preview-name');

  if (fileInput) {
    fileInput.addEventListener('change', () => {
      if (fileInput.files[0] && previewName) {
        previewName.textContent = '📁 ' + fileInput.files[0].name;
      }
    });
  }

  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name     = document.getElementById('admin-name')?.value.trim();
    const price    = parseInt(document.getElementById('admin-price')?.value);
    const category = document.getElementById('admin-category')?.value;
    const origin   = document.getElementById('admin-origin')?.value.trim();
    const desc     = document.getElementById('admin-desc')?.value.trim();
    const imgPreset = document.querySelector('input[name="img-preset"]:checked')?.value || 'images/noken.png';

    if (!name || !price || !category || !origin || !desc) {
      showToast('Mohon isi semua field yang wajib!', 'error');
      return;
    }

    // Handle file upload
    const file = fileInput?.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        addProduct(name, price, category, origin, desc, ev.target.result);
      };
      reader.readAsDataURL(file);
    } else {
      addProduct(name, price, category, origin, desc, imgPreset);
    }
  });

  document.getElementById('btn-reset-db')?.addEventListener('click', () => {
    if (confirm('Reset semua produk ke data default? Semua perubahan akan hilang.')) {
      products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
      saveProducts();
      renderAdminTable();
      showToast('Katalog direset ke data default.', 'info');
    }
  });
}

// ── ADD PRODUCT ───────────────────────────────────────────
function addProduct(name, price, category, origin, desc, imageSrc) {
  const newProduct = {
    id: generateId(),
    name, price, category, origin,
    description: desc,
    imagePreset: imageSrc,
    badge: '',
    rating: 5.0,
    ratingCount: 0,
    reviews: []
  };
  products.push(newProduct);
  saveProducts();
  renderAdminTable();
  document.getElementById('add-product-form')?.reset();
  if (document.getElementById('file-preview-name')) document.getElementById('file-preview-name').textContent = '';
  showToast(`"${name}" berhasil ditambahkan ke katalog!`, 'success');
}

// ── INIT ADMIN PAGE ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderAdminTable();
  setupAdminForm();
});
