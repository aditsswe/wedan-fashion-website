/* ==========================================================================
   WÉDAN USER AUTHENTICATION & ORDER HISTORY MODULE (LOCALSTORAGE)
   ========================================================================== */

const USERS_STORAGE_KEY = 'wedan_users_db';
const CURRENT_USER_KEY = 'wedan_current_user';
const ORDERS_STORAGE_KEY = 'wedan_orders_db';

function getUsersDB() {
    try {
        return JSON.parse(localStorage.getItem(USERS_STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function saveUsersDB(users) {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
}

function getCurrentUser() {
    try {
        return JSON.parse(localStorage.getItem(CURRENT_USER_KEY)) || null;
    } catch (e) {
        return null;
    }
}

function registerUser({ fullName, email, phone, password }) {
    const users = getUsersDB();
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
        return { success: false, message: 'Email sudah terdaftar. Silakan gunakan email lain atau masuk.' };
    }

    const newUser = {
        id: 'usr-' + Date.now(),
        fullName,
        email,
        phone: phone || '',
        address: '',
        city: '',
        postalCode: '',
        password,
        joinedAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    };

    users.push(newUser);
    saveUsersDB(users);

    const { password: _, ...safeUser } = newUser;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { success: true, user: safeUser };
}

function loginUser(email, password) {
    const users = getUsersDB();
    const found = users.find(
        u => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (!found) {
        return { success: false, message: 'Email atau kata sandi tidak sesuai.' };
    }

    const { password: _, ...safeUser } = found;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    return { success: true, user: safeUser };
}

function updateUserProfile(updatedFields) {
    const current = getCurrentUser();
    if (!current) return null;

    const users = getUsersDB();
    const index = users.findIndex(u => u.id === current.id);
    if (index > -1) {
        users[index] = { ...users[index], ...updatedFields };
        saveUsersDB(users);
    }

    const updatedSafeUser = { ...current, ...updatedFields };
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(updatedSafeUser));
    return updatedSafeUser;
}

function logoutUser() {
    localStorage.removeItem(CURRENT_USER_KEY);
    window.location.href = 'login.html';
}

/* Order Management Functions */
function getAllOrders() {
    try {
        return JSON.parse(localStorage.getItem(ORDERS_STORAGE_KEY)) || [];
    } catch (e) {
        return [];
    }
}

function getUserOrders() {
    const user = getCurrentUser();
    const allOrders = getAllOrders();
    if (!user) return allOrders;
    return allOrders.filter(order => order.userId === user.id || order.userId === 'guest');
}

function createOrderRecord(orderData) {
    const allOrders = getAllOrders();
    const user = getCurrentUser();
    const newOrder = {
        orderId: 'WDN-' + Math.floor(100000 + Math.random() * 900000),
        userId: user ? user.id : 'guest',
        createdAt: new Date().toLocaleDateString('id-ID', {
            day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
        }),
        status: 'Processing',
        ...orderData
    };

    allOrders.unshift(newOrder);
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(allOrders));
    return newOrder;
}

function cancelOrderById(orderId) {
    const allOrders = getAllOrders();
    const index = allOrders.findIndex(o => o.orderId === orderId);
    if (index > -1 && (allOrders[index].status === 'Pending' || allOrders[index].status === 'Processing')) {
        allOrders[index].status = 'Cancelled';
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(allOrders));
        return true;
    }
    return false;
}