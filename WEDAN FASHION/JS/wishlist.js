/* ==========================================================================
   WÉDAN WISHLIST MODULE (LOCALSTORAGE PERSISTENT)
   ========================================================================== */

const WISHLIST_STORAGE_KEY = 'wedan_wishlist_ids';

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem(WISHLIST_STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveWishlist(ids) {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
    updateNavbarBadges();
}

function isInWishlist(productId) {
    return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
    const list = getWishlist();
    const product = getProductById(productId);
    const index = list.indexOf(productId);

    if (index > -1) {
        list.splice(index, 1);
        saveWishlist(list);
        if (typeof showToast === 'function') {
            showToast(`"${product.name}" dihapus dari Wishlist.`);
        }
        return false;
    } else {
        list.push(productId);
        saveWishlist(list);
        if (typeof showToast === 'function') {
            showToast(`"${product.name}" disimpan ke Wishlist.`);
        }
        return true;
    }
}

function moveWishlistItemToCart(productId) {
    const product = getProductById(productId);
    if (!product) return;
    addToCart(productId, product.sizes[0], product.colors[0].name, 1);
    const updated = getWishlist().filter(id => id !== productId);
    saveWishlist(updated);
}