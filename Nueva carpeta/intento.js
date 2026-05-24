let products = PRODUCTS_DB;
const cart = JSON.parse(localStorage.getItem('cart')) || [];
const orderHistory = JSON.parse(localStorage.getItem('orderHistory')) || [];
const activeFilters = { category: 'Todos', search: '', sort: 'featured' };

const DOM = {
    productGrid: document.getElementById('productGrid'),
    offerGrid: document.getElementById('offerGrid'),
    cartItems: document.getElementById('cartItems'),
    cartCountModal: document.getElementById('cartCountModal'),
    cartTotalModal: document.getElementById('cartTotalModal'),
    cartCountHeader: document.getElementById('headerCartCount'),
    cartCountHero: document.getElementById('heroCartCount'),
    cartTotalHero: document.getElementById('heroCartTotal'),
    checkoutBtn: document.getElementById('checkoutBtn'),
    clearCartBtn: document.getElementById('clearCartBtn'),
    productCount: document.getElementById('productCount'),
    searchInput: document.getElementById('searchInput'),
    sortSelect: document.getElementById('sortSelect'),
    categoryButtons: document.getElementById('categoryButtons'),
    orderHistoryEl: document.getElementById('orderHistory'),
    openOffersBtn: document.getElementById('openOffers'),
    openOffersHeroBtn: document.getElementById('openOffersHero'),
    openCartBtn: document.getElementById('openCartBtn'),
    openCartBtnMobile: document.getElementById('openCartBtnMobile'),
    closeCartBtn: document.getElementById('closeCartBtn'),
    cartModal: document.getElementById('cartModal'),
    detailModal: document.getElementById('detailModal'),
    closeDetailBtn: document.getElementById('closeDetailBtn'),
    detailContent: document.getElementById('detailContent'),
    pedidoForm: document.getElementById('pedidoForm'),
    orderStatus: document.getElementById('orderStatus'),
    statusBanner: document.getElementById('statusBanner'),
    summaryProducts: document.getElementById('summaryProducts'),
    summaryCategories: document.getElementById('summaryCategories'),
    summaryOrders: document.getElementById('summaryOrders'),
};

const {
    productGrid,
    offerGrid,
    cartItems,
    cartCountModal,
    cartTotalModal,
    cartCountHeader,
    cartCountHero,
    cartTotalHero,
    checkoutBtn,
    clearCartBtn,
    productCount,
    searchInput,
    sortSelect,
    categoryButtons,
    orderHistoryEl,
    openOffersBtn,
    openOffersHeroBtn,
    openCartBtn,
    openCartBtnMobile,
    closeCartBtn,
    cartModal,
    detailModal,
    detailContent,
    pedidoForm,
    orderStatus,
    statusBanner,
} = DOM;

function saveState() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
}

function formatPrice(value) {
    return `$${value.toFixed(2)}`;
}

function formatRating(value) {
    const stars = Math.round(value);
    return '★'.repeat(stars) + '☆'.repeat(5 - stars);
}

function getFilteredProducts() {
    return products.filter(product => {
        const matchesCategory = activeFilters.category === 'Todos' || product.category === activeFilters.category;
        const searchTerm = activeFilters.search.toLowerCase();
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        return matchesCategory && matchesSearch;
    });
}

function getSortedProducts(items) {
    const sorted = [...items];
    if (activeFilters.sort === 'price_low') {
        sorted.sort((a, b) => a.price - b.price);
    } else if (activeFilters.sort === 'price_high') {
        sorted.sort((a, b) => b.price - a.price);
    } else if (activeFilters.sort === 'rating') {
        sorted.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return sorted;
}

function renderCategories() {
    const categories = ['Todos', ...new Set(products.map(product => product.category))];
    categoryButtons.innerHTML = categories.map(category => `
        <button class="pill ${category === activeFilters.category ? 'active' : ''}" data-category="${category}">${category}</button>
    `).join('');
}

function renderProducts() {
    const filtered = getFilteredProducts();
    const sorted = getSortedProducts(filtered);
    productCount.textContent = `${sorted.length} artículos disponibles`;

    if (sorted.length === 0) {
        productGrid.innerHTML = '<p class="empty-grid">No se encontraron productos para esa búsqueda.</p>';
        return;
    }

    productGrid.innerHTML = sorted.map(product => `
        <article class="product">
            <img src="${product.image}" alt="${product.name}">
            <div class="product-body">
                <h3>${product.name}</h3>
                <p>${product.description}</p>
                <div class="product-tags">
                    <span class="product-tag">${product.category}</span>
                    <span class="product-tag">${product.location}</span>
                </div>
                <div class="product-footer">
                    <span>${formatPrice(product.price)}</span>
                    <div class="product-actions">
                        <button class="btn btn-secondary" data-detail="${product.id}">Detalles</button>
                        <button class="btn btn-primary" data-id="${product.id}">Agregar</button>
                    </div>
                </div>
            </div>
        </article>
    `).join('');
}

function renderOffers() {
    offerGrid.innerHTML = FEATURED_OFFERS.map(offer => `
        <article class="offer-card">
            <h3>${offer.title}</h3>
            <p>${offer.text}</p>
        </article>
    `).join('');
}

function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="empty">Carrito vacío</li>';
        cartCountHeader.textContent = '0';
        cartCountHero.textContent = '0';
        cartCountModal.textContent = '0 productos';
        cartTotalHero.textContent = formatPrice(0);
        cartTotalModal.textContent = formatPrice(0);
        checkoutBtn.disabled = true;
        clearCartBtn.disabled = true;
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <li class="cart-item">
            <div>
                <strong>${item.name}</strong>
                <span>${item.quantity} × ${formatPrice(item.price)}</span>
                <div class="quantity-controls">
                    <button class="btn btn-secondary" data-decrement="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="btn btn-secondary" data-increment="${item.id}">+</button>
                </div>
            </div>
            <button class="btn btn-secondary" data-remove="${item.id}">Eliminar</button>
        </li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountHeader.textContent = `${count}`;
    cartCountHero.textContent = `${count}`;
    cartCountModal.textContent = `${count} productos`;
    cartTotalHero.textContent = formatPrice(total);
    cartTotalModal.textContent = formatPrice(total);
    checkoutBtn.disabled = false;
    clearCartBtn.disabled = false;
}

function renderOrderHistory() {
    if (orderHistory.length === 0) {
        orderHistoryEl.innerHTML = '<p class="empty">Aún no has realizado ninguna compra.</p>';
        return;
    }

    orderHistoryEl.innerHTML = orderHistory.map(order => `
        <article class="history-card">
            <div class="history-header">
                <h3>Pedido ${order.id}</h3>
                <span>${new Date(order.date).toLocaleDateString()}</span>
            </div>
            <p>Total: <strong>${formatPrice(order.total)}</strong></p>
            <ul>${order.items.map(item => `<li>${item.quantity} × ${item.name}</li>`).join('')}</ul>
        </article>
    `).join('');
}

function renderProductDetail(product) {
    detailContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}">
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="product-detail-meta">
            <span>Precio: <strong>${formatPrice(product.price)}</strong></span>
            <span class="product-rating">${formatRating(product.rating)} <em>(${product.rating.toFixed(1)})</em></span>
            <span>Stock: <strong>${product.stock}</strong></span>
            <span>Ubicación: <strong>${product.location}</strong></span>
            <span>Entrega estimada: <strong>${product.deliveryDays} días</strong></span>
        </div>
        <div class="product-actions">
            <button class="btn btn-secondary" id="closeDetailButton">Cerrar</button>
            <button class="btn btn-primary" data-id="${product.id}">Agregar al carrito</button>
        </div>
    `;
    detailModal.classList.remove('hidden');
}

function openProductDetail(productId) {
    const product = products.find(item => item.id === productId);
    if (!product) return;
    renderProductDetail(product);
}

function closeProductDetail() {
    detailModal.classList.add('hidden');
}

function addToCart(productId, quantity = 1) {
    const item = products.find(product => product.id === productId);
    if (!item) return;

    const existing = cart.find(entry => entry.id === productId);
    if (existing) existing.quantity += quantity;
    else cart.push({ ...item, quantity });

    saveState();
    renderCart();
}

function removeFromCart(productId) {
    const index = cart.findIndex(item => item.id === productId);
    if (index === -1) return;
    cart.splice(index, 1);
    saveState();
    renderCart();
}

function clearCart() {
    cart.length = 0;
    saveState();
    renderCart();
}

function closeCartModal() {
    cartModal.classList.add('hidden');
}

function openCartModal() {
    renderCart();
    cartModal.classList.remove('hidden');
}

function checkout() {
    if (cart.length === 0) return;
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const order = {
        id: orderHistory.length + 1,
        date: Date.now(),
        total,
        items: cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity })),
    };
    orderHistory.unshift(order);
    cart.length = 0;
    saveState();
    renderCart();
    renderOrderHistory();
    closeCartModal();
    alert('Gracias por tu compra. Pedido procesado con éxito.');
}

function handleOrderForm(event) {
    event.preventDefault();
    const name = document.getElementById('customerName').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const message = document.getElementById('customerMessage').value.trim();

    if (!name || !email || !phone || !message) {
        orderStatus.textContent = 'Completa todos los campos para enviar tu solicitud.';
        orderStatus.className = 'form-note error';
        return;
    }

    pedidoForm.reset();
    orderStatus.textContent = 'Solicitud enviada. Te contactaremos pronto.';
    orderStatus.className = 'form-note success';
}

function updateStatusBanner() {
    const items = cart.reduce((sum, item) => sum + item.quantity, 0);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    if (!statusBanner) return;
    statusBanner.textContent = items === 0
        ? 'Añade productos al carrito y comienza a disfrutar de nuestras ofertas.'
        : `${items} artículo(s) en el carrito · Total parcial ${formatPrice(total)} · Envío estimado 2-4 días`;
    updateSummaryCards();
}

function updateSummaryCards() {
    if (DOM.summaryProducts) DOM.summaryProducts.textContent = products.length;
    if (DOM.summaryCategories) DOM.summaryCategories.textContent = [...new Set(products.map(product => product.category))].length;
    if (DOM.summaryOrders) DOM.summaryOrders.textContent = orderHistory.length;
}

function bindUiEvents() {
    searchInput.addEventListener('input', event => {
        activeFilters.search = event.target.value.trim().toLowerCase();
        renderProducts();
    });

    sortSelect.addEventListener('change', event => {
        activeFilters.sort = event.target.value;
        renderProducts();
    });

    categoryButtons.addEventListener('click', event => {
        const button = event.target.closest('[data-category]');
        if (!button) return;
        activeFilters.category = button.dataset.category;
        renderCategories();
        renderProducts();
    });

    productGrid.addEventListener('click', event => {
        const addButton = event.target.closest('button[data-id]');
        if (addButton) {
            addToCart(Number(addButton.dataset.id));
            updateStatusBanner();
            return;
        }
        const detailButton = event.target.closest('button[data-detail]');
        if (detailButton) {
            openProductDetail(Number(detailButton.dataset.detail));
        }
    });

    detailModal.addEventListener('click', event => {
        if (event.target === detailModal) closeProductDetail();
    });

    detailContent.addEventListener('click', event => {
        const closeButton = event.target.closest('#closeDetailButton');
        if (closeButton) {
            closeProductDetail();
            return;
        }
        const addButton = event.target.closest('button[data-id]');
        if (addButton) {
            addToCart(Number(addButton.dataset.id));
            closeProductDetail();
            updateStatusBanner();
        }
    });

    cartItems.addEventListener('click', event => {
        const removeButton = event.target.closest('button[data-remove]');
        if (removeButton) {
            removeFromCart(Number(removeButton.dataset.remove));
            updateStatusBanner();
            return;
        }
        const decrementButton = event.target.closest('button[data-decrement]');
        if (decrementButton) {
            const id = Number(decrementButton.dataset.decrement);
            const item = cart.find(entry => entry.id === id);
            if (!item) return;
            item.quantity = Math.max(1, item.quantity - 1);
            saveState();
            renderCart();
            updateStatusBanner();
            return;
        }
        const incrementButton = event.target.closest('button[data-increment]');
        if (incrementButton) {
            const id = Number(incrementButton.dataset.increment);
            const item = cart.find(entry => entry.id === id);
            if (!item) return;
            item.quantity += 1;
            saveState();
            renderCart();
            updateStatusBanner();
        }
    });

    openOffersBtn.addEventListener('click', () => {
        document.getElementById('ofertas').scrollIntoView({ behavior: 'smooth' });
    });
    openOffersHeroBtn && openOffersHeroBtn.addEventListener('click', () => {
        document.getElementById('ofertas').scrollIntoView({ behavior: 'smooth' });
    });

    openCartBtn.addEventListener('click', () => {
        openCartModal();
        updateStatusBanner();
    });
    openCartBtnMobile && openCartBtnMobile.addEventListener('click', () => {
        openCartModal();
        updateStatusBanner();
    });
    closeCartBtn.addEventListener('click', closeCartModal);
    cartModal.addEventListener('click', event => {
        if (event.target === cartModal) closeCartModal();
    });

    checkoutBtn.addEventListener('click', () => {
        checkout();
        updateStatusBanner();
    });
    clearCartBtn.addEventListener('click', () => {
        clearCart();
        updateStatusBanner();
    });
    pedidoForm.addEventListener('submit', handleOrderForm);
    window.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
            if (!cartModal.classList.contains('hidden')) closeCartModal();
            if (!detailModal.classList.contains('hidden')) closeProductDetail();
        }
    });
}


async function init() {
    try {
        const resp = await fetch('/api/products');
        if (resp.ok) {
            const apiData = await resp.json();
            products = products.map(p => {
                const a = apiData.find(x => x.id === p.id);
                return a ? { ...p, image: a.image || p.image, price: typeof a.realPrice === 'number' ? a.realPrice : p.price, location: a.location || p.location } : p;
            });
        }
    } catch (e) {
        console.warn('API no disponible, usando datos locales:', e && e.message);
    }

    bindUiEvents();
    renderCategories();
    renderProducts();
    renderOffers();
    renderCart();
    renderOrderHistory();
    updateStatusBanner();
}

init();
