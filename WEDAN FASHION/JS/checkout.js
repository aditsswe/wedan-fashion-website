/* ==========================================================================
   WÉDAN CHECKOUT SIMULATION MODULE
   ========================================================================== */

const SHIPPING_OPTIONS = [
    { id: 'reg', name: 'Reguler (2 - 4 Hari Kerja)', cost: 20000 },
    { id: 'exp', name: 'Ekspres Next-Day (1 Hari Kerja)', cost: 38000 },
    { id: 'eco', name: 'Hemat Kargo (4 - 6 Hari Kerja)', cost: 12000 }
];

document.addEventListener('DOMContentLoaded', () => {
    const checkoutForm = document.getElementById('checkoutForm');
    if (!checkoutForm) return;

    const cart = getCart();
    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    // Isi otomatis data pengguna jika sudah login
    const currentUser = getCurrentUser();
    if (currentUser) {
        const nameInput = document.getElementById('recipientName');
        const phoneInput = document.getElementById('recipientPhone');
        const addressInput = document.getElementById('shippingAddress');
        const cityInput = document.getElementById('shippingCity');
        const postalInput = document.getElementById('shippingPostal');

        if (nameInput && currentUser.fullName) nameInput.value = currentUser.fullName;
        if (phoneInput && currentUser.phone) phoneInput.value = currentUser.phone;
        if (addressInput && currentUser.address) addressInput.value = currentUser.address;
        if (cityInput && currentUser.city) cityInput.value = currentUser.city;
        if (postalInput && currentUser.postalCode) postalInput.value = currentUser.postalCode;
    }

    let selectedShippingCost = SHIPPING_OPTIONS[0].cost;

    function renderCheckoutSummary() {
        const itemsContainer = document.getElementById('checkoutItemsList');
        const totalsContainer = document.getElementById('checkoutTotalsSummary');
        if (!itemsContainer || !totalsContainer) return;

        const currentCart = getCart();
        itemsContainer.innerHTML = currentCart.map(item => {
            const product = getProductById(item.productId);
            const price = product.discountPrice || product.price;
            return `
                <div style="display:flex; gap:12px; align-items:center; padding-bottom:12px; margin-bottom:12px; border-bottom:1px solid var(--color-border);">
                    <img src="${product.images[0]}" alt="${product.name}" style="width:54px; height:68px; border-radius:6px;">
                    <div style="flex:1;">
                        <h5 style="font-size:0.875rem; font-weight:600;">${product.name}</h5>
                        <p class="text-muted" style="font-size:0.75rem;">Ukuran: ${item.size} • Warna: ${item.color}</p>
                        <p style="font-size:0.8125rem; font-weight:600; margin-top:2px;">${item.quantity} x ${formatIDR(price)}</p>
                    </div>
                </div>
            `;
        }).join('');

        const totals = calculateCartTotals(selectedShippingCost);
        totalsContainer.innerHTML = `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.9rem;">
                <span class="text-muted">Subtotal (${totals.totalItems} produk)</span>
                <span>${formatIDR(totals.subtotal)}</span>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.9rem;">
                <span class="text-muted">Ongkos Kirim</span>
                <span>${formatIDR(totals.shippingCost)}</span>
            </div>
            ${totals.discountAmount > 0 ? `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.9rem; color:var(--color-primary);">
                <span>Diskon Voucher (${totals.voucher.code})</span>
                <span>-${formatIDR(totals.discountAmount)}</span>
            </div>` : ''}
            ${totals.shippingDiscount > 0 ? `
            <div style="display:flex; justify-content:space-between; margin-bottom:8px; font-size:0.9rem; color:var(--color-primary);">
                <span>Potongan Ongkir (${totals.voucher.code})</span>
                <span>-${formatIDR(totals.shippingDiscount)}</span>
            </div>` : ''}
            <div style="display:flex; justify-content:space-between; padding-top:14px; margin-top:10px; border-top:1px solid var(--color-border); font-size:1.1rem; font-weight:700;">
                <span>Total Pembayaran</span>
                <span class="text-primary">${formatIDR(totals.grandTotal)}</span>
            </div>
        `;
    }

    // Listener Perubahan Kurir Pengiriman
    document.querySelectorAll('input[name="shippingMethod"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            selectedShippingCost = Number(e.target.value);
            renderCheckoutSummary();
        });
    });

    // Listener Apply Voucher di Halaman Checkout
    const applyVoucherBtn = document.getElementById('checkoutApplyVoucher');
    if (applyVoucherBtn) {
        applyVoucherBtn.addEventListener('click', () => {
            const codeInput = document.getElementById('checkoutVoucherInput');
            const msgEl = document.getElementById('checkoutVoucherMsg');
            if (!codeInput) return;

            const result = applyVoucherCode(codeInput.value);
            if (msgEl) {
                msgEl.textContent = result.message;
                msgEl.style.color = result.success ? 'var(--color-primary)' : 'var(--color-danger)';
            }
            renderCheckoutSummary();
        });
    }

    // Submit Pesanan
    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const recipientName = document.getElementById('recipientName').value.trim();
        const recipientPhone = document.getElementById('recipientPhone').value.trim();
        const shippingAddress = document.getElementById('shippingAddress').value.trim();
        const shippingCity = document.getElementById('shippingCity').value.trim();
        const shippingPostal = document.getElementById('shippingPostal').value.trim();

        const shippingRadio = document.querySelector('input[name="shippingMethod"]:checked');
        const paymentRadio = document.querySelector('input[name="paymentMethod"]:checked');

        const shippingLabel = shippingRadio ? shippingRadio.dataset.label : 'Reguler';
        const paymentLabel = paymentRadio ? paymentRadio.value : 'Bank Transfer';
        const totals = calculateCartTotals(selectedShippingCost);

        const itemsSnapshot = getCart().map(item => {
            const prod = getProductById(item.productId);
            return {
                productId: prod.id,
                name: prod.name,
                image: prod.images[0],
                size: item.size,
                color: item.color,
                quantity: item.quantity,
                price: prod.discountPrice || prod.price
            };
        });

        const order = createOrderRecord({
            recipientName,
            recipientPhone,
            fullAddress: `${shippingAddress}, ${shippingCity} ${shippingPostal}`,
            shippingMethod: shippingLabel,
            paymentMethod: paymentLabel,
            items: itemsSnapshot,
            subtotal: totals.subtotal,
            shippingCost: totals.finalShipping,
            discount: totals.discountAmount + totals.shippingDiscount,
            grandTotal: totals.grandTotal
        });

        clearCart();

        // Tampilkan Modal Konfirmasi Pesanan Berhasil
        const successModal = document.getElementById('orderSuccessModal');
        const orderIdSpan = document.getElementById('confirmedOrderId');
        const orderTotalSpan = document.getElementById('confirmedOrderTotal');
        const orderPaymentSpan = document.getElementById('confirmedOrderPayment');

        if (successModal) {
            if (orderIdSpan) orderIdSpan.textContent = order.orderId;
            if (orderTotalSpan) orderTotalSpan.textContent = formatIDR(order.grandTotal);
            if (orderPaymentSpan) orderPaymentSpan.textContent = order.paymentMethod;
            successModal.classList.add('active');
        } else {
            alert(`Pesanan ${order.orderId} berhasil dibuat!`);
            window.location.href = 'account.html';
        }
    });

    renderCheckoutSummary();
});