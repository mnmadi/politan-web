/**
 * Portal-Politan — Logika Front-End Modular
 * Menangani: data products (selaras docs/PRD.md), render kartu katalog,
 * pencarian, filter kategori & status stok, pengurutan, modal detail produk,
 * modal informasi admin, dan interaksi menu mobile.
 */
(function () {
  'use strict';

  /**
   * 1. Data Produk (mengikuti skema tabel `products` di docs/PRD.md)
   * Kolom inti: id, name, category, price, stock, description, image_path, updated_at
   */
  const PRODUCTS_DATA = [
    {
      id: 1,
      sku: 'PRD-001',
      name: 'Beras Organik Pandan Wangi 5kg',
      category: 'Pangan & Beras',
      price: 78000,
      stock: 42,
      featured: true,
      weight: '5 kg (kemasan vakum kraft)',
      unit_usaha: 'Unit Produksi Tanaman Pangan',
      description: 'Beras aromatik varietas Pandan Wangi yang dibudidayakan tanpa pestisida sintetis di lahan praktik mahasiswa dengan sistem irigasi tetes terpadu.',
      image_path: 'assets/images/produk-beras-organik.png',
      created_at: '2026-12-01',
      updated_at: '2026-12-26',
    },
    {
      id: 2,
      sku: 'PRD-002',
      name: 'Kopi Robusta Politan 250g',
      category: 'Perkebunan',
      price: 45000,
      stock: 28,
      featured: true,
      weight: '250 g (biji sangrai / medium)',
      unit_usaha: 'Unit Pengolahan Hasil Perkebunan',
      description: 'Biji kopi robusta petik merah dari kebun percobaan dataran tinggi, disangrai medium oleh unit pengolahan hasil perkebunan untuk aroma cokelat dan karamel seimbang.',
      image_path: 'assets/images/produk-kopi-robusta.png',
      created_at: '2026-12-03',
      updated_at: '2026-12-27',
    },
    {
      id: 3,
      sku: 'PRD-003',
      name: 'Pupuk Kompos Organik 10kg',
      category: 'Pupuk & Sarana',
      price: 32000,
      stock: 65,
      featured: true,
      weight: '10 kg (karung ramah lingkungan)',
      unit_usaha: 'Unit Daur Ulang & Biomassa',
      description: 'Kompos matang kaya mikroba menguntungkan dari pengolahan limbah biomassa kampus untuk memperbaiki struktur tanah dan menyuburkan tanaman hortikultura.',
      image_path: 'assets/images/produk-pupuk-kompos.png',
      created_at: '2026-12-04',
      updated_at: '2026-12-25',
    },
    {
      id: 4,
      sku: 'PRD-004',
      name: 'Madu Hutan Lestari 350ml',
      category: 'Hasil Hutan',
      price: 95000,
      stock: 0,
      featured: true,
      weight: '350 ml (botol kaca tutup gabus)',
      unit_usaha: 'Unit Agrowisata & Kehutanan',
      description: 'Madu murni hasil budidaya lebah hutan binaan Program Studi Agribisnis tanpa pemanis tambahan, sedang menunggu jadwal panen periode berikutnya.',
      image_path: 'assets/images/produk-madu-hutan.png',
      created_at: '2026-12-05',
      updated_at: '2026-12-28',
    },
    {
      id: 5,
      sku: 'PRD-005',
      name: 'Paket Sayuran Hidroponik Segar',
      category: 'Hortikultura',
      price: 28000,
      stock: 18,
      featured: false,
      weight: '1 kg (kombinasi selada & pakcoy)',
      unit_usaha: 'Greenhouse Hidroponik Surya',
      description: 'Sayuran daun bebas residu pestisida yang dipanen pagi hari langsung dari greenhouse hidroponik tenaga surya Politeknik Pertanian.',
      image_path: 'assets/images/berita-greenhouse.png',
      created_at: '2026-12-18',
      updated_at: '2026-12-28',
    },
    {
      id: 6,
      sku: 'PRD-006',
      name: 'Benih Padi Pandan Wangi 2kg',
      category: 'Pangan & Beras',
      price: 52000,
      stock: 34,
      featured: false,
      weight: '2 kg (benih unggul berlabel)',
      unit_usaha: 'Unit Pemuliaan Benih Kampus',
      description: 'Benih padi unggul hasil seleksi lahan praktik terpadu dengan daya tumbuh tinggi, cocok untuk budidaya padi organik ramah lingkungan.',
      image_path: 'assets/images/berita-panen.png',
      created_at: '2026-12-20',
      updated_at: '2026-12-27',
    },
    {
      id: 7,
      sku: 'PRD-007',
      name: 'Kopi Robusta Bubuk Halus 500g',
      category: 'Perkebunan',
      price: 82000,
      stock: 15,
      featured: false,
      weight: '500 g (kemasan foil katup udara)',
      unit_usaha: 'Unit Pengolahan Hasil Perkebunan',
      description: 'Versi giling halus dari kopi robusta petik merah kampus, siap seduh tubruk maupun espresso rumahan untuk kebutuhan kantor dan UMKM kedai kopi.',
      image_path: 'assets/images/produk-kopi-robusta.png',
      created_at: '2026-12-12',
      updated_at: '2026-12-24',
    },
    {
      id: 8,
      sku: 'PRD-008',
      name: 'Pupuk Kompos Media Semai 5kg',
      category: 'Pupuk & Sarana',
      price: 20000,
      stock: 0,
      featured: false,
      weight: '5 kg (halus terayak)',
      unit_usaha: 'Unit Daur Ulang & Biomassa',
      description: 'Campuran kompos halus dan sekam bakar steril khusus untuk penyemaian benih sayuran dan tanaman hias di polybag atau tray semai.',
      image_path: 'assets/images/produk-pupuk-kompos.png',
      created_at: '2026-12-10',
      updated_at: '2026-12-22',
    },
  ];

  /**
   * 2. Utilitas Format & Keamanan DOM
   */
  const Formatters = {
    rupiah(amount) {
      return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
    },
    escapeHtml(value) {
      return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },
    dateId(isoDate) {
      if (!isoDate) return '-';
      const parts = isoDate.split('-');
      if (parts.length !== 3) return isoDate;
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
      const monthName = months[Number(parts[1]) - 1] || parts[1];
      return `${Number(parts[2])} ${monthName} ${parts[0]}`;
    },
    isAvailable(product) {
      return Number(product.stock) > 0;
    },
  };

  /**
   * 3. Modul Template Kartu Produk
   */
  const ProductCardRenderer = {
    stockBadgeHtml(product) {
      if (Formatters.isAvailable(product)) {
        return `
          <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums shrink-0">
            <span class="material-symbols-outlined text-[14px] icon-fill" aria-hidden="true">check_circle</span>
            <span>Tersedia (${product.stock})</span>
          </span>`;
      }
      return `
        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm shrink-0">
          <span class="material-symbols-outlined text-[14px] icon-fill" aria-hidden="true">cancel</span>
          <span>Habis</span>
        </span>`;
    },

    cardHtml(product) {
      const safeName = Formatters.escapeHtml(product.name);
      const safeCategory = Formatters.escapeHtml(product.category);
      const safeImg = Formatters.escapeHtml(product.image_path);
      const formattedPrice = Formatters.rupiah(product.price);

      return `
        <article class="product-card bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between h-full min-w-0">
          <div class="aspect-[4/3] bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant shrink-0">
            <img src="${safeImg}" alt="${safeName}" loading="lazy" class="w-full h-full object-cover block">
          </div>
          <div class="p-4 flex flex-col gap-4 flex-1 justify-between min-w-0">
            <div class="flex flex-col gap-2.5 min-w-0">
              <div class="flex flex-wrap items-center justify-between gap-1.5">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full bg-light-secondary-container border border-light-outline-variant text-light-on-secondary-container font-label text-label-sm">${safeCategory}</span>
                ${this.stockBadgeHtml(product)}
              </div>
              <h3 class="font-headline text-title-md text-light-on-surface min-h-[3rem] line-clamp-2">${safeName}</h3>
            </div>
            <div class="flex items-center justify-between gap-2 pt-3 border-t border-light-outline-variant mt-auto">
              <span class="font-mono text-title-md text-light-primary tabular-nums">${formattedPrice}</span>
              <button
                type="button"
                data-product-id="${product.id}"
                aria-label="Lihat detail ${safeName}"
                class="inline-flex items-center justify-center px-gutter-md py-2 rounded-DEFAULT bg-light-primary text-light-on-primary font-label text-label-lg shadow-sm hover:bg-light-secondary transition-colors duration-state-change cursor-pointer shrink-0">
                Detail
              </button>
            </div>
          </div>
        </article>`;
    },

    renderList(container, items) {
      if (!container) return;
      container.innerHTML = items.map((item) => this.cardHtml(item)).join('');
    },
  };

  /**
   * 4. Modul Dialog / Modal (Detail Produk & Info Admin)
   */
  const DialogManager = {
    lastFocused: null,

    init() {
      // Tutup via tombol [data-close-dialog]
      document.addEventListener('click', (event) => {
        const closeBtn = event.target.closest('[data-close-dialog]');
        if (closeBtn) {
          const dialogId = closeBtn.getAttribute('data-close-dialog');
          this.close(dialogId);
          return;
        }

        const adminBtn = event.target.closest('[data-open-admin-info]');
        if (adminBtn) {
          this.open('admin-info-dialog', adminBtn);
          return;
        }

        const detailBtn = event.target.closest('[data-product-id]');
        if (detailBtn) {
          const productId = Number(detailBtn.getAttribute('data-product-id'));
          const product = PRODUCTS_DATA.find((item) => item.id === productId);
          if (product) {
            ProductModal.show(product, detailBtn);
          }
        }
      });

      // Tutup saat klik backdrop dialog
      document.querySelectorAll('dialog.politan-dialog').forEach((dialog) => {
        dialog.addEventListener('click', (event) => {
          if (event.target === dialog) {
            this.close(dialog.id);
          }
        });
        dialog.addEventListener('close', () => {
          document.body.style.overflow = '';
          if (this.lastFocused && typeof this.lastFocused.focus === 'function') {
            this.lastFocused.focus();
            this.lastFocused = null;
          }
        });
      });
    },

    open(dialogId, triggerEl) {
      const dialog = document.getElementById(dialogId);
      if (!dialog) return;
      this.lastFocused = triggerEl || document.activeElement;
      document.body.style.overflow = 'hidden';
      if (typeof dialog.showModal === 'function') {
        if (!dialog.open) dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    },

    close(dialogId) {
      const dialog = document.getElementById(dialogId);
      if (!dialog) return;
      if (typeof dialog.close === 'function' && dialog.open) {
        dialog.close();
      } else {
        dialog.removeAttribute('open');
        document.body.style.overflow = '';
      }
    },
  };

  const ProductModal = {
    show(product, triggerEl) {
      const setText = (id, text) => {
        const el = document.getElementById(id);
        if (el) el.textContent = text;
      };

      setText('detail-title', product.name);
      setText('detail-category', product.category);
      setText('detail-sku', product.sku || `PRD-${String(product.id).padStart(3, '0')}`);
      setText('detail-price', Formatters.rupiah(product.price));
      setText('detail-desc', product.description);
      setText('detail-unit', product.unit_usaha || 'Unit Usaha Politeknik Pertanian');
      setText('detail-weight', product.weight || '-');
      setText('detail-updated', `Diperbarui: ${Formatters.dateId(product.updated_at)}`);

      const img = document.getElementById('detail-image');
      if (img) {
        img.src = product.image_path;
        img.alt = product.name;
      }

      const stockBadge = document.getElementById('detail-stock-badge');
      if (stockBadge) {
        if (Formatters.isAvailable(product)) {
          stockBadge.className = 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-sm tabular-nums';
          stockBadge.innerHTML = `<span class="material-symbols-outlined text-[15px] icon-fill" aria-hidden="true">check_circle</span><span>Tersedia (${product.stock} unit)</span>`;
        } else {
          stockBadge.className = 'inline-flex items-center gap-1 px-3 py-1 rounded-full bg-light-error-container text-light-on-error-container font-label text-label-sm tabular-nums';
          stockBadge.innerHTML = `<span class="material-symbols-outlined text-[15px] icon-fill" aria-hidden="true">cancel</span><span>Habis (0 unit)</span>`;
        }
      }

      DialogManager.open('product-detail-dialog', triggerEl);
    },
  };

  /**
   * 5. Modul Menu Mobile
   */
  const MobileMenu = {
    init() {
      const toggleBtn = document.getElementById('mobile-menu-toggle');
      const menu = document.getElementById('mobile-menu');
      const icon = document.getElementById('mobile-menu-icon');
      if (!toggleBtn || !menu) return;

      const setOpen = (isOpen) => {
        menu.hidden = !isOpen;
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
        if (icon) icon.textContent = isOpen ? 'close' : 'menu';
      };

      toggleBtn.addEventListener('click', () => {
        const isCurrentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
        setOpen(!isCurrentlyOpen);
      });

      menu.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
        link.addEventListener('click', () => setOpen(false));
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !menu.hidden) {
          setOpen(false);
          toggleBtn.focus();
        }
      });

      // Tutup otomatis saat berpindah ke viewport desktop (>= 768px)
      window.addEventListener('resize', () => {
        if (window.innerWidth >= 768 && !menu.hidden) {
          setOpen(false);
        }
      });
    },
  };

  /**
   * 6. Halaman Beranda (index.html)
   */
  const HomePage = {
    init() {
      const grid = document.getElementById('featured-products-grid');
      if (!grid) return;

      const featured = PRODUCTS_DATA.filter((item) => item.featured).slice(0, 4);
      ProductCardRenderer.renderList(grid, featured);

      const statTotal = document.getElementById('stat-total-products');
      if (statTotal) statTotal.textContent = String(PRODUCTS_DATA.length);

      const linkLabel = document.getElementById('home-catalog-link-label');
      if (linkLabel) linkLabel.textContent = `Lihat Semua Produk (${PRODUCTS_DATA.length})`;
    },
  };

  /**
   * 7. Halaman Katalog Produk (katalog.html)
   */
  const CatalogPage = {
    state: {
      query: '',
      category: 'Semua',
      stock: 'all',
      sort: 'featured',
    },

    getCategories() {
      const unique = Array.from(new Set(PRODUCTS_DATA.map((item) => item.category)));
      return ['Semua', ...unique];
    },

    readUrlParams() {
      const params = new URLSearchParams(window.location.search);
      const kategori = params.get('kategori');
      const cari = params.get('q');
      const validCategories = this.getCategories();
      if (kategori && validCategories.includes(kategori)) {
        this.state.category = kategori;
      }
      if (cari) {
        this.state.query = cari;
      }
    },

    getFilteredProducts() {
      const needle = this.state.query.trim().toLowerCase();

      const filtered = PRODUCTS_DATA.filter((product) => {
        if (this.state.category !== 'Semua' && product.category !== this.state.category) {
          return false;
        }
        if (this.state.stock === 'available' && !Formatters.isAvailable(product)) {
          return false;
        }
        if (this.state.stock === 'out' && Formatters.isAvailable(product)) {
          return false;
        }
        if (needle) {
          const haystack = `${product.name} ${product.category} ${product.description} ${product.unit_usaha || ''} ${product.sku || ''}`.toLowerCase();
          return haystack.includes(needle);
        }
        return true;
      });

      const sorted = [...filtered];
      switch (this.state.sort) {
        case 'price-asc':
          sorted.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          sorted.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          sorted.sort((a, b) => a.name.localeCompare(b.name, 'id'));
          break;
        case 'stock-desc':
          sorted.sort((a, b) => b.stock - a.stock);
          break;
        default:
          sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
      }
      return sorted;
    },

    renderCategoryChips() {
      const container = document.getElementById('category-chips');
      if (!container) return;

      const categories = this.getCategories();
      container.innerHTML = categories
        .map((category) => {
          const isActive = category === this.state.category;
          const classes = isActive
            ? 'bg-light-primary text-light-on-primary border-light-primary'
            : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:border-light-primary hover:text-light-primary';
          return `
            <button
              type="button"
              data-category-chip="${Formatters.escapeHtml(category)}"
              aria-pressed="${String(isActive)}"
              class="px-3.5 py-1.5 rounded-full border font-label text-label-sm whitespace-nowrap transition-colors duration-state-change cursor-pointer shrink-0 ${classes}">
              ${Formatters.escapeHtml(category)}
            </button>`;
        })
        .join('');
    },

    updateSummary() {
      const totalEl = document.getElementById('summary-total');
      const availableEl = document.getElementById('summary-available');
      const availableCount = PRODUCTS_DATA.filter((item) => Formatters.isAvailable(item)).length;
      if (totalEl) totalEl.textContent = `${PRODUCTS_DATA.length} produk`;
      if (availableEl) availableEl.textContent = `${availableCount} tersedia`;
    },

    hasActiveFilter() {
      return (
        this.state.query.trim() !== '' ||
        this.state.category !== 'Semua' ||
        this.state.stock !== 'all' ||
        this.state.sort !== 'featured'
      );
    },

    render() {
      const grid = document.getElementById('catalog-products-grid');
      const emptyState = document.getElementById('catalog-empty-state');
      const countEl = document.getElementById('result-count');
      const resetBtn = document.getElementById('reset-filters-btn');
      if (!grid) return;

      const items = this.getFilteredProducts();
      this.renderCategoryChips();

      if (resetBtn) {
        resetBtn.hidden = !this.hasActiveFilter();
      }

      if (countEl) {
        countEl.textContent = `Menampilkan ${items.length} dari ${PRODUCTS_DATA.length} produk`;
      }

      if (items.length === 0) {
        grid.innerHTML = '';
        grid.hidden = true;
        if (emptyState) emptyState.hidden = false;
      } else {
        grid.hidden = false;
        if (emptyState) emptyState.hidden = true;
        ProductCardRenderer.renderList(grid, items);
      }
    },

    resetFilters() {
      this.state = {
        query: '',
        category: 'Semua',
        stock: 'all',
        sort: 'featured',
      };

      const searchInput = document.getElementById('search-input');
      const stockFilter = document.getElementById('stock-filter');
      const sortSelect = document.getElementById('sort-select');
      if (searchInput) searchInput.value = '';
      if (stockFilter) stockFilter.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';

      this.render();
    },

    init() {
      const grid = document.getElementById('catalog-products-grid');
      if (!grid) return;

      this.readUrlParams();
      this.updateSummary();

      const searchInput = document.getElementById('search-input');
      const stockFilter = document.getElementById('stock-filter');
      const sortSelect = document.getElementById('sort-select');
      const chipsContainer = document.getElementById('category-chips');
      const resetBtn = document.getElementById('reset-filters-btn');
      const emptyResetBtn = document.getElementById('empty-reset-btn');

      if (searchInput) {
        searchInput.value = this.state.query;
        searchInput.addEventListener('input', (event) => {
          this.state.query = event.target.value;
          this.render();
        });
      }

      if (stockFilter) {
        stockFilter.addEventListener('change', (event) => {
          this.state.stock = event.target.value;
          this.render();
        });
      }

      if (sortSelect) {
        sortSelect.addEventListener('change', (event) => {
          this.state.sort = event.target.value;
          this.render();
        });
      }

      if (chipsContainer) {
        chipsContainer.addEventListener('click', (event) => {
          const chip = event.target.closest('[data-category-chip]');
          if (!chip) return;
          this.state.category = chip.getAttribute('data-category-chip') || 'Semua';
          this.render();
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => this.resetFilters());
      }
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener('click', () => this.resetFilters());
      }

      this.render();
    },
  };

  /**
   * 8. Inisialisasi Aplikasi
   */
  document.addEventListener('DOMContentLoaded', () => {
    MobileMenu.init();
    DialogManager.init();

    const page = document.body.getAttribute('data-page');
    if (page === 'home') {
      HomePage.init();
    } else if (page === 'catalog') {
      CatalogPage.init();
    }
  });
})();
