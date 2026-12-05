/* ==========================================================================
   WÉDAN CORE UI CONTROLLER: THEME, NAVBAR, SEARCH, CARDS, QUICK VIEW, TOAST
   ========================================================================== */

const THEME_STORAGE_KEY = 'wedan_theme_mode';
const RECENTLY_VIEWED_KEY = 'wedan_recently_viewed';

/* 1. Toast Notification System */
function showToast(message) {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span>${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-20px)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

/* 2. Dark / Light Theme Controller */
function initTheme() {
    const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(THEME_STORAGE_KEY, next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    btn.innerHTML = theme === 'dark'
        ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`
        : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
}

/* 3. Update Cart & Wishlist Badges in Navbar */
function updateNavbarBadges() {
    const cartCountEl = document.getElementById('navCartCount');
    const wishCountEl = document.getElementById('navWishlistCount');

    if (cartCountEl && typeof getCart === 'function') {
        const totalQty = getCart().reduce((sum, item) => sum + item.quantity, 0);
        cartCountEl.textContent = totalQty;
        cartCountEl.style.display = totalQty > 0 ? 'flex' : 'none';
    }

    if (wishCountEl && typeof getWishlist === 'function') {
        const wishTotal = getWishlist().length;
        wishCountEl.textContent = wishTotal;
        wishCountEl.style.display = wishTotal > 0 ? 'flex' : 'none';
    }
}

/* 4. Reusable Product Card HTML Generator */
function createProductCardHTML(product) {
    const discountPct = getDiscountPercentage(product.price, product.discountPrice);
    const activeWish = typeof isInWishlist === 'function' && isInWishlist(product.id);

    return `
        <article class="product-card">
            <div class="product-media">
                <a href="product.html?id=${product.id}">
                    <img src="${product.images[0]}" alt="${product.name}" loading="lazy">
                </a>
                <div class="product-badges">
                    ${product.isNewArrival ? '<span class="badge badge-new">New</span>' : ''}
                    ${product.isBestSeller ? '<span class="badge badge-best">Best Seller</span>' : ''}
                    ${discountPct > 0 ? `<span class="badge badge-sale">-${discountPct}%</span>` : ''}
                </div>
                <button class="wishlist-toggle-btn ${activeWish ? 'active' : ''}" 
                        data-wishlist-id="${product.id}" 
                        aria-label="Simpan ke Wishlist"
                        onclick="handleCardWishlist(this, '${product.id}')">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="${activeWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                </button>
                <div class="product-hover-actions">
                    <button class="card-action-btn" onclick="openQuickView('${product.id}')">Quick View</button>
                    <button class="card-action-btn primary" onclick="addToCart('${product.id}')">+ Keranjang</button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category-label">${product.gender === 'women' ? 'Women' : 'Men'} • ${product.subcategory}</span>
                <h3 class="product-title">
                    <a href="product.html?id=${product.id}">${product.name}</a>
                </h3>
                <div class="product-rating">
                    <span class="star">★</span>
                    <span>${product.rating.toFixed(1)}</span>
                    <span>(${product.reviewsCount})</span>
                </div>
                <div class="product-price-row">
                    <span class="price-current">${formatIDR(product.discountPrice || product.price)}</span>
                    ${product.discountPrice ? `<span class="price-original">${formatIDR(product.price)}</span>` : ''}
                </div>
            </div>
        </article>
    `;
}

function handleCardWishlist(btnEl, productId) {
    const added = toggleWishlist(productId);
    btnEl.classList.toggle('active', added);
    const svg = btnEl.querySelector('svg');
    if (svg) svg.setAttribute('fill', added ? 'currentColor' : 'none');
}

/* 5. Product Quick View Modal */
function openQuickView(productId) {
    const product = getProductById(productId);
    if (!product) return;

    let modal = document.getElementById('quickViewModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'quickViewModal';
        modal.className = 'modal-overlay';
        document.body.appendChild(modal);
    }

    let selectedSize = product.sizes[0];
    let selectedColor = product.colors[0].name;

    modal.innerHTML = `
        <div class="modal-box">
            <button class="modal-close" id="closeQuickView" aria-label="Tutup">&times;</button>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:28px; align-items:center;">
                <div style="border-radius:12px; overflow:hidden; aspect-ratio:3/4;">
                    <img src="${product.images[0]}" alt="${product.name}" style="width:100%; height:100%;">
                </div>
                <div>
                    <span class="section-subtitle">${product.gender.toUpperCase()} • ${product.subcategory}</span>
                    <h2 style="font-size:1.5rem; margin-bottom:8px;">${product.name}</h2>
                    <div class="product-rating" style="margin-bottom:14px;">
                        <span class="star">★</span> <strong>${product.rating}</strong> (${product.reviewsCount} ulasan) • Stok: ${product.stock}
                    </div>
                    <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
                        <span style="font-size:1.35rem; font-weight:700; color:var(--color-primary);">${formatIDR(product.discountPrice || product.price)}</span>
                        ${product.discountPrice ? `<span class="price-original" style="font-size:1rem;">${formatIDR(product.price)}</span>` : ''}
                    </div>
                    <p class="text-muted" style="font-size:0.9rem; margin-bottom:20px;">${product.description}</p>

                    <div style="margin-bottom:16px;">
                        <label class="form-label">Warna: <span id="qvColorName">${selectedColor}</span></label>
                        <div class="color-swatches">
                            ${product.colors.map((c, idx) => `
                                <button type="button" class="color-swatch ${idx === 0 ? 'active' : ''}" 
                                        style="background-color:${c.hex};" 
                                        data-color="${c.name}" title="${c.name}"></button>
                            `).join('')}
                        </div>
                    </div>

                    <div style="margin-bottom:24px;">
                        <label class="form-label">Ukuran:</label>
                        <div class="size-pills">
                            ${product.sizes.map((s, idx) => `
                                <button type="button" class="size-pill ${idx === 0 ? 'active' : ''}" data-size="${s}">${s}</button>
                            `).join('')}
                        </div>
                    </div>

                    <div style="display:flex; gap:12px; flex-wrap:wrap;">
                        <button type="button" id="qvAddToCartBtn" class="btn btn-primary" style="flex:1;">Tambah ke Keranjang</button>
                        <a href="product.html?id=${product.id}" class="btn btn-outline">Detail Lengkap</a>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('active');

    modal.querySelectorAll('.color-swatch').forEach(btn => {
        btn.addEventListener('click', () => {
            modal.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedColor = btn.dataset.color;
            modal.querySelector('#qvColorName').textContent = selectedColor;
        });
    });

    modal.querySelectorAll('.size-pill').forEach(btn => {
        btn.addEventListener('click', () => {
            modal.querySelectorAll('.size-pill').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedSize = btn.dataset.size;
        });
    });

    modal.querySelector('#qvAddToCartBtn').addEventListener('click', () => {
        addToCart(product.id, selectedSize, selectedColor, 1);
        modal.classList.remove('active');
    });

    modal.querySelector('#closeQuickView').addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
}

/* 6. Recently Viewed Helper */
function addRecentlyViewed(productId) {
    let list = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY)) || [];
    list = list.filter(id => id !== productId);
    list.unshift(productId);
    localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(list.slice(0, 4)));
}

function getRecentlyViewedProducts(excludeId = null) {
    const list = JSON.parse(localStorage.getItem(RECENTLY_VIEWED_KEY)) || [];
    return list
        .filter(id => id !== excludeId)
        .map(id => getProductById(id))
        .filter(Boolean);
}

/* 7. Live Search Suggestions */
function initSearchSuggestions() {
    const searchInput = document.getElementById('navSearchInput');
    const suggestionsBox = document.getElementById('searchSuggestionsBox');
    if (!searchInput || !suggestionsBox) return;

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        if (query.length < 2) {
            suggestionsBox.classList.remove('active');
            return;
        }

        const matches = WEDAN_PRODUCTS.filter(p =>
            p.name.toLowerCase().includes(query) ||
            p.category.toLowerCase().includes(query) ||
            p.subcategory.toLowerCase().includes(query) ||
            p.gender.toLowerCase().includes(query)
        ).slice(0, 5);

        if (matches.length === 0) {
            suggestionsBox.innerHTML = `<div style="padding:14px; font-size:0.85rem; color:var(--color-text-secondary);">Produk "${query}" tidak ditemukan.</div>`;
        } else {
            suggestionsBox.innerHTML = matches.map(p => `
                <a href="product.html?id=${p.id}" class="suggestion-item">
                    <img src="${p.images[0]}" alt="${p.name}">
                    <div class="suggestion-info">
                        <h5>${p.name}</h5>
                        <span>${formatIDR(p.discountPrice || p.price)}</span>
                    </div>
                </a>
            `).join('');
        }
        suggestionsBox.classList.add('active');
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
            suggestionsBox.classList.remove('active');
        }
    });
}

/* 8. Initialize Global UI Events */
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    updateNavbarBadges();
    initSearchSuggestions();

    const themeBtn = document.getElementById('themeToggleBtn');
    if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

    // Sticky Navbar Shadow & Back to Top Visibility
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTopBtn');

    window.addEventListener('scroll', () => {
        if (navbar) {
            navbar.classList.toggle('scrolled', window.scrollY > 20);
        }
        if (backToTopBtn) {
            backToTopBtn.classList.toggle('visible', window.scrollY > 400);
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Mobile Drawer Menu
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerBackdrop = document.getElementById('drawerBackdrop');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');

    function closeDrawer() {
        if (mobileDrawer) mobileDrawer.classList.remove('open');
        if (drawerBackdrop) drawerBackdrop.classList.remove('active');
    }

    if (mobileMenuBtn && mobileDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileDrawer.classList.add('open');
            if (drawerBackdrop) drawerBackdrop.classList.add('active');
        });
    }
    if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

    // Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Terima kasih telah berlangganan newsletter WÉDAN! Cek email Anda untuk kode voucher WEDAN10.');
            newsletterForm.reset();
        });
    }
});