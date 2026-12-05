/* ==========================================================================
   WÉDAN SHOPPING CART MODULE (LOCALSTORAGE PERSISTENT)
   ========================================================================== */

const CART_STORAGE_KEY = 'wedan_cart_items';
const VOUCHER_STORAGE_KEY = 'wedan_active_voucher';

const AVAILABLE_VOUCHERS = {
    'WEDAN10': { code: 'WEDAN10', type: 'percent', value: 10, desc: 'Diskon 10% Semua Produk' },
    'WELCOME50': { code: 'WELCOME50', type: 'fixed', value: 50000, desc: 'Potongan Rp 50.000 Pengguna Baru' },
    'FREESHIP': { code: 'FREESHIP', type: 'shipping', value: 25000, desc: 'Gratis Ongkir hingga Rp 25.000' }
};

function getCart() {
    try {
        return JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    updateNavbarBadges();
}

function getActiveVoucher() {
    try {
        return JSON.parse(localStorage.getItem(VOUCHER_STORAGE_KEY)) || null;
    } catch (e) {
        return null;
    }
}

function saveActiveVoucher(voucher) {
    if (voucher) {
        localStorage.setItem(VOUCHER_STORAGE_KEY, JSON.stringify(voucher));
    } else {
        localStorage.removeItem(VOUCHER_STORAGE_KEY);
    }
}

function addToCart(productId, selectedSize = null, selectedColor = null, quantity = 1) {
    const product = getProductById(productId);
    if (!product) return;

    const size = selectedSize || product.sizes[0];
    const color = selectedColor || product.colors[0].name;
    const cart = getCart();

    const existingIndex = cart.findIndex(
        item => item.productId === productId && item.size === size && item.color === color
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity = Math.min(product.stock, cart[existingIndex].quantity + quantity);
    } else {
        cart.push({
            uid: `${productId}-${size}-${color}-${Date.now()}`,
            productId: product.id,
            size: size,
            color: color,
            quantity: Math.min(product.stock, quantity)
        });
    }

    saveCart(cart);
    if (typeof showToast === 'function') {
        showToast(`"${product.name}" (${size}, ${color}) ditambahkan ke keranjang.`);
    }
}

function removeFromCart(uid) {
    const cart = getCart().filter(item => item.uid !== uid);
    saveCart(cart);
}

function updateCartItemQuantity(uid, newQty) {
    const cart = getCart();
    const index = cart.findIndex(item => item.uid === uid);
    if (index > -1) {
        const product = getProductById(cart[index].productId);
        if (newQty <= 0) {
            cart.splice(index, 1);
        } else {
            cart[index].quantity = Math.min(product.stock, newQty);
        }
        saveCart(cart);
    }
}

function updateCartItemVariant(uid, newSize, newColor) {
    const cart = getCart();
    const index = cart.findIndex(item => item.uid === uid);
    if (index > -1) {
        if (newSize) cart[index].size = newSize;
        if (newColor) cart[index].color = newColor;
        saveCart(cart);
        if (typeof showToast === 'function') {
            showToast('Varian ukuran/warna berhasil diperbarui.');
        }
    }
}

function clearCart() {
    localStorage.removeItem(CART_STORAGE_KEY);
    localStorage.removeItem(VOUCHER_STORAGE_KEY);
    updateNavbarBadges();
}

function applyVoucherCode(codeInput) {
    const code = codeInput.trim().toUpperCase();
    const voucher = AVAILABLE_VOUCHERS[code];
    if (!voucher) {
        saveActiveVoucher(null);
        return { success: false, message: 'Kode voucher tidak valid atau sudah kedaluwarsa.' };
    }
    saveActiveVoucher(voucher);
    return { success: true, voucher, message: `Voucher ${voucher.code} berhasil digunakan (${voucher.desc})!` };
}

function calculateCartTotals(shippingCost = 0) {
    const cart = getCart();
    let subtotal = 0;
    let totalItems = 0;

    cart.forEach(item => {
        const product = getProductById(item.productId);
        if (product) {
            const unitPrice = product.discountPrice || product.price;
            subtotal += unitPrice * item.quantity;
            totalItems += item.quantity;
        }
    });

    const voucher = getActiveVoucher();
    let discountAmount = 0;
    let shippingDiscount = 0;

    if (voucher && subtotal > 0) {
        if (voucher.type === 'percent') {
            discountAmount = Math.round((subtotal * voucher.value) / 100);
        } else if (voucher.type === 'fixed') {
            discountAmount = Math.min(subtotal, voucher.value);
        } else if (voucher.type === 'shipping') {
            shippingDiscount = Math.min(shippingCost, voucher.value);
        }
    }

    const finalShipping = Math.max(0, shippingCost - shippingDiscount);
    const grandTotal = Math.max(0, subtotal - discountAmount + finalShipping);

    return {
        totalItems,
        subtotal,
        discountAmount,
        shippingCost,
        shippingDiscount,
        finalShipping,
        grandTotal,
        voucher
    };
}