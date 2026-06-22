/* ===================================
   FoodSaver — Interactive JavaScript
   =================================== */

/* ===== SAMPLE FOOD LISTINGS DATA ===== */
const foodData = [
    { id: 1, emoji: "🍔", name: "Gourmet Beef Burger", store: "Burger Junction", category: "restaurant", originalPrice: 25, discountedPrice: 8, quantity: 5, pickupTime: "5:00 PM - 8:00 PM", location: "Alor Setar City", expiry: "Today", distance: "1.2 km", rating: 4.8, desc: "Juicy beef patty with fresh vegetables, melted cheese, and our special sauce. Made fresh today!" },
    { id: 2, emoji: "🥐", name: "Fresh Butter Croissant", store: "Sunrise Bakery", category: "bakery", originalPrice: 12, discountedPrice: 4, quantity: 12, pickupTime: "6:00 PM - 9:00 PM", location: "Pekan Rabu", expiry: "Tomorrow", distance: "0.8 km", rating: 4.9, desc: "Flaky, buttery croissants baked fresh this morning. Perfect for breakfast tomorrow!" },
    { id: 3, emoji: "🍱", name: "Japanese Bento Set", store: "Sakura Restaurant", category: "restaurant", originalPrice: 18, discountedPrice: 6, quantity: 3, pickupTime: "7:00 PM - 9:30 PM", location: "Aman Central", expiry: "Today", distance: "2.1 km", rating: 4.7, desc: "Complete bento with rice, teriyaki chicken, tempura, and miso soup. A full meal!" },
    { id: 4, emoji: "🍰", name: "Chocolate Cake Slice", store: "Sweet Dreams Café", category: "cafe", originalPrice: 15, discountedPrice: 5, quantity: 8, pickupTime: "4:00 PM - 7:00 PM", location: "Jalan Sultan Badlishah", expiry: "Today", distance: "1.5 km", rating: 4.9, desc: "Rich, moist chocolate cake with ganache topping. A dessert lover's dream!" },
    { id: 5, emoji: "🍕", name: "Margherita Pizza", store: "Pizza Palace", category: "restaurant", originalPrice: 30, discountedPrice: 10, quantity: 4, pickupTime: "8:00 PM - 10:00 PM", location: "Alor Setar Mall", expiry: "Today", distance: "1.8 km", rating: 4.6, desc: "Classic Margherita with fresh basil, mozzarella, and tomato sauce. Large size!" },
    { id: 6, emoji: "🥗", name: "Fresh Garden Salad", store: "Green Bowl Café", category: "cafe", originalPrice: 16, discountedPrice: 5, quantity: 6, pickupTime: "11:00 AM - 2:00 PM", location: "Jalan Putera", expiry: "Today", distance: "0.5 km", rating: 4.5, desc: "Crisp greens, cherry tomatoes, cucumber, and house dressing. Healthy and fresh!" },
    { id: 7, emoji: "🍜", name: "Spicy Ramen Bowl", store: "Noodle House", category: "restaurant", originalPrice: 22, discountedPrice: 7, quantity: 5, pickupTime: "12:00 PM - 3:00 PM", location: "Pekan Rabu", expiry: "Today", distance: "1.0 km", rating: 4.8, desc: "Authentic spicy ramen with soft-boiled egg, chashu, and fresh noodles." },
    { id: 8, emoji: "🍞", name: "Artisan Sourdough Loaf", store: "The Baker's Table", category: "bakery", originalPrice: 20, discountedPrice: 7, quantity: 10, pickupTime: "5:00 PM - 8:00 PM", location: "Jalan Sultan Badlishah", expiry: "3 days", distance: "1.3 km", rating: 4.9, desc: "Hand-crafted sourdough with crispy crust and soft interior. Fermented for 24 hours." },
    { id: 9, emoji: "🥛", name: "Fresh Milk (1L) - Near Expiry", store: "FreshMart Supermarket", category: "supermarket", originalPrice: 8, discountedPrice: 2, quantity: 20, pickupTime: "All Day", location: "Aman Central", expiry: "2 days", distance: "2.0 km", rating: 4.4, desc: "Fresh full-cream milk, 2 days before expiry. Still perfectly good to consume!" },
    { id: 10, emoji: "🍪", name: "Assorted Cookies Pack", store: "QuickStop Convenience", category: "convenience", originalPrice: 10, discountedPrice: 3, quantity: 15, pickupTime: "All Day", location: "Jalan Putera", expiry: "1 week", distance: "0.6 km", rating: 4.3, desc: "Variety pack of chocolate chip, oatmeal, and butter cookies. Great for snacking!" },
    { id: 11, emoji: "🍣", name: "Sushi Platter (12 pcs)", store: "Sakura Restaurant", category: "restaurant", originalPrice: 35, discountedPrice: 12, quantity: 3, pickupTime: "7:00 PM - 9:30 PM", location: "Aman Central", expiry: "Today", distance: "2.1 km", rating: 4.8, desc: "Assorted fresh sushi including salmon, tuna, and california rolls. Made today!" },
    { id: 12, emoji: "🧁", name: "Cupcake Box (6 pcs)", store: "Sweet Dreams Café", category: "cafe", originalPrice: 24, discountedPrice: 8, quantity: 7, pickupTime: "4:00 PM - 7:00 PM", location: "Jalan Sultan Badlishah", expiry: "Tomorrow", distance: "1.5 km", rating: 4.7, desc: "Six beautifully decorated cupcakes with various flavours and toppings." },
];

/* ===== STATE ===== */
let currentFilter = 'all';
let currentSort = 'popular';
let currentSearch = '';
let visibleCount = 8;
let cart = [];
let selectedDonationAmount = 3;
let currentProductId = null;
let currentQty = 1;
let checkoutStep = 1;
let testimonialIndex = 0;
let testimonialInterval;

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        initParticles();
        animateCounters();
    }, 1800);
});

/* ===== PARTICLES ===== */
function initParticles() {
    const bg = document.getElementById('particles-bg');
    const emojis = ['🍎', '🍕', '🥗', '🍰', '🍜', '🍔', '🥐', '🍱', '🍪', '🍣'];
    const colors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#A8E6CF', '#DDA0DD', '#87CEEB'];

    for (let i = 0; i < 18; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const isEmoji = Math.random() > 0.5;
        if (isEmoji) {
            particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            particle.style.fontSize = (Math.random() * 20 + 15) + 'px';
            particle.style.background = 'transparent';
        } else {
            const size = Math.random() * 25 + 10;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        }
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 15 + 12) + 's';
        particle.style.animationDelay = Math.random() * 15 + 's';
        bg.appendChild(particle);
    }
}

/* ===== NAVBAR SCROLL EFFECT ===== */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }

    // Active nav highlight
    const sections = document.querySelectorAll('section');
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 150;
        if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

/* ===== MOBILE NAV ===== */
function toggleMobileNav() {
    const nav = document.getElementById('navLinks');
    const burger = document.getElementById('hamburger');
    nav.classList.toggle('mobile-active');
    burger.classList.toggle('active');
}

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        const nav = document.getElementById('navLinks');
        const burger = document.getElementById('hamburger');
        nav.classList.remove('mobile-active');
        burger.classList.remove('active');
    });
});

/* ===== SCROLL TO SECTION ===== */
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        const offset = 80;
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

/* ===== COUNTER ANIMATION ===== */
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = +counter.dataset.target;
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        const update = () => {
            current += step;
            if (current < target) {
                counter.textContent = formatNumber(Math.floor(current));
                requestAnimationFrame(update);
            } else {
                counter.textContent = formatNumber(target);
            }
        };
        update();
    });
}

function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K+';
    return num + '+';
}

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

/* ===== RENDER LISTINGS ===== */
function renderListings() {
    const grid = document.getElementById('listingsGrid');
    let filtered = foodData.filter(item => {
        const matchFilter = currentFilter === 'all' || item.category === currentFilter;
        const matchSearch = currentSearch === '' ||
            item.name.toLowerCase().includes(currentSearch.toLowerCase()) ||
            item.store.toLowerCase().includes(currentSearch.toLowerCase());
        return matchFilter && matchSearch;
    });

    // Sort
    switch(currentSort) {
        case 'price-low': filtered.sort((a,b) => a.discountedPrice - b.discountedPrice); break;
        case 'price-high': filtered.sort((a,b) => b.discountedPrice - a.discountedPrice); break;
        case 'discount': filtered.sort((a,b) => discountPct(b) - discountPct(a)); break;
        case 'newest': filtered.sort((a,b) => b.id - a.id); break;
    }

    const toShow = filtered.slice(0, visibleCount);

    if (toShow.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#636E72;"><div style="font-size:4rem;margin-bottom:15px;">🔍</div><h3>No deals found</h3><p>Try different filters or search terms</p></div>';
        return;
    }

    grid.innerHTML = toShow.map((item, i) => {
        const discount = discountPct(item);
        const categoryLabel = getCategoryLabel(item.category);
        return `
            <div class="deal-card" style="animation-delay:${i * 0.05}s" onclick="showProductDetail(${item.id})">
                <div class="deal-card-image">
                    <div class="discount-badge">-${discount}% OFF</div>
                    <div class="category-tag">${categoryLabel}</div>
                    <span class="deal-card-emoji">${item.emoji}</span>
                </div>
                <div class="deal-card-body">
                    <div class="deal-store-name"><i class="fas fa-store"></i> ${item.store}</div>
                    <h3>${item.name}</h3>
                    <div class="deal-card-meta">
                        <span><i class="fas fa-map-marker-alt"></i> ${item.distance}</span>
                        <span><i class="fas fa-star"></i> ${item.rating}</span>
                    </div>
                    <div class="deal-card-prices">
                        <span class="original-price">RM${item.originalPrice}</span>
                        <span class="discounted-price">RM${item.discountedPrice}</span>
                    </div>
                    <div class="deal-card-footer">
                        <span class="qty-left"><strong>${item.quantity}</strong> left</span>
                        <button class="add-cart-btn" onclick="event.stopPropagation(); quickAddToCart(${item.id}, this)">
                            <i class="fas fa-cart-plus"></i> Add
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function discountPct(item) {
    return Math.round((1 - item.discountedPrice / item.originalPrice) * 100);
}

function getCategoryLabel(cat) {
    const map = {
        restaurant: '🍽️ Restaurant',
        cafe: '☕ Café',
        bakery: '🥐 Bakery',
        supermarket: '🏪 Supermarket',
        convenience: '🏪 Convenience'
    };
    return map[cat] || cat;
}

function setFilter(btn, filter) {
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = filter;
    visibleCount = 8;
    renderListings();
}

function filterListings() {
    currentSearch = document.getElementById('searchInput').value;
    visibleCount = 8;
    renderListings();
}

function sortListings() {
    currentSort = document.getElementById('sortFilter').value;
    renderListings();
}

function loadMoreDeals() {
    visibleCount += 4;
    renderListings();
    showToast('success', 'More Deals!', 'Loaded additional deals for you');
}

/* ===== PRODUCT DETAIL ===== */
function showProductDetail(id) {
    const item = foodData.find(p => p.id === id);
    if (!item) return;
    currentProductId = id;
    currentQty = 1;
    document.getElementById('qtyDisplay').textContent = 1;

    const discount = discountPct(item);
    document.getElementById('productDetailEmoji').textContent = item.emoji;
    document.getElementById('productDetailDiscount').textContent = `-${discount}% OFF`;
    document.getElementById('productDetailStore').textContent = `🏪 ${item.store} • ${getCategoryLabel(item.category)}`;
    document.getElementById('productDetailName').textContent = item.name;
    document.getElementById('productDetailOrigPrice').textContent = `RM${item.originalPrice}`;
    document.getElementById('productDetailDiscPrice').textContent = `RM${item.discountedPrice}`;
    document.getElementById('productDetailPickup').textContent = item.pickupTime;
    document.getElementById('productDetailLocation').textContent = item.location;
    document.getElementById('productDetailQty').textContent = item.quantity;
    document.getElementById('productDetailExpiry').textContent = item.expiry;
    document.getElementById('productDetailDesc').textContent = item.desc;
    document.getElementById('cartItemPrice').textContent = `RM${item.discountedPrice.toFixed(2)}`;

    // Set background based on category
    const imgEl = document.getElementById('productDetailImage');
    const gradients = ['var(--gradient-1)', 'var(--gradient-2)', 'var(--gradient-3)', 'var(--gradient-4)', 'var(--gradient-5)'];
    imgEl.style.background = gradients[id % gradients.length];

    openModal('productModal');
}

function changeQty(delta) {
    currentQty = Math.max(1, currentQty + delta);
    document.getElementById('qtyDisplay').textContent = currentQty;
    const item = foodData.find(p => p.id === currentProductId);
    document.getElementById('cartItemPrice').textContent = `RM${(item.discountedPrice * currentQty).toFixed(2)}`;
}

function addToCart() {
    const item = foodData.find(p => p.id === currentProductId);
    if (!item) return;
    addCartItem(item, currentQty);
    closeModal('productModal');
    showToast('success', 'Added to Cart!', `${item.name} added to your cart`);
    toggleCart(true);
}

function quickAddToCart(id, btn) {
    const item = foodData.find(p => p.id === id);
    if (!item) return;
    addCartItem(item, 1);
    btn.classList.add('added');
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
    setTimeout(() => {
        btn.classList.remove('added');
        btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add';
    }, 1500);
    showToast('success', 'Added to Cart!', `${item.name} added to your cart`);
}

function addCartItem(item, qty) {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ ...item, qty });
    }
    updateCart();
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartBadge = document.getElementById('cartBadge');

    const totalQty = cart.reduce((s, c) => s + c.qty, 0);
    cartBadge.textContent = totalQty;
    cartBadge.classList.add('bump');
    setTimeout(() => cartBadge.classList.remove('bump'), 400);

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Your cart is empty</p>
                <small>Browse deals and add items to your cart</small>
            </div>
        `;
        cartFooter.style.display = 'none';
        return;
    }

    const gradients = ['var(--gradient-1)', 'var(--gradient-2)', 'var(--gradient-3)', 'var(--gradient-4)', 'var(--gradient-5)'];
    cartItems.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <div class="cart-item-img" style="background:${gradients[i % gradients.length]}">${item.emoji}</div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-store">${item.store}</div>
                <div class="cart-item-price">RM${(item.discountedPrice * item.qty).toFixed(2)}</div>
            </div>
            <div class="cart-item-controls">
                <div class="cart-qty">
                    <button onclick="changeCartItem(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button onclick="changeCartItem(${item.id}, 1)">+</button>
                </div>
                <button class="cart-remove" onclick="removeCartItem(${item.id})"><i class="fas fa-trash"></i></button>
            </div>
        </div>
    `).join('');

    cartFooter.style.display = 'block';
    const subtotal = cart.reduce((s, c) => s + (c.discountedPrice * c.qty), 0);
    const originalTotal = cart.reduce((s, c) => s + (c.originalPrice * c.qty), 0);
    document.getElementById('cartSubtotal').textContent = `RM${subtotal.toFixed(2)}`;
    document.getElementById('cartSavings').textContent = `RM${(originalTotal - subtotal).toFixed(2)}`;
}

function changeCartItem(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(c => c.id !== id);
    }
    updateCart();
}

function removeCartItem(id) {
    cart = cart.filter(c => c.id !== id);
    updateCart();
    showToast('info', 'Removed', 'Item removed from cart');
}

/* ===== CART SIDEBAR ===== */
function toggleCart(forceOpen) {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    if (forceOpen === true) {
        sidebar.classList.add('active');
        overlay.classList.add('active');
    } else if (forceOpen === false) {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    } else {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

function toggleMealshare() {
    // Just visual for now
}

/* ===== MODALS ===== */
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});

// Close on Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
        document.getElementById('cartSidebar').classList.remove('active');
        document.getElementById('cartOverlay').classList.remove('active');
        document.body.style.overflow = '';
    }
});

/* ===== PASSWORD TOGGLE ===== */
function togglePassword(id) {
    const input = document.getElementById(id);
    const btn = input.nextElementSibling;
    if (input.type === 'password') {
        input.type = 'text';
        btn.innerHTML = '<i class="fas fa-eye-slash"></i>';
    } else {
        input.type = 'password';
        btn.innerHTML = '<i class="fas fa-eye"></i>';
    }
}

/* ===== AUTH HANDLERS ===== */
function handleLogin(e) {
    e.preventDefault();
    closeModal('loginModal');
    showToast('success', 'Welcome Back!', 'You have successfully logged in');
}

function handleRegister(e) {
    e.preventDefault();
    const pw = document.getElementById('regPassword').value;
    const cpw = document.getElementById('regConfirmPassword').value;
    if (pw !== cpw) {
        showToast('error', 'Password Mismatch', 'Passwords do not match');
        return;
    }
    closeModal('registerModal');
    showToast('success', 'Account Created!', 'Welcome to FoodSaver 🎉');
}

function socialLogin(provider) {
    showToast('info', `${provider} Login`, `Connecting to ${provider}...`);
    setTimeout(() => {
        closeModal('loginModal');
        closeModal('registerModal');
        showToast('success', 'Welcome!', `Logged in with ${provider}`);
    }, 1500);
}

/* ===== CHECKOUT ===== */
function proceedToCheckout() {
    if (cart.length === 0) return;
    checkoutStep = 1;
    openModal('checkoutModal');
    renderCheckout();
}

function renderCheckout() {
    const body = document.getElementById('checkoutBody');
    const steps = document.querySelectorAll('.checkout-step');
    const lines = document.querySelectorAll('.checkout-line');

    steps.forEach((s, i) => {
        s.classList.remove('active', 'completed');
        if (i + 1 < checkoutStep) s.classList.add('completed');
        else if (i + 1 === checkoutStep) s.classList.add('active');
    });

    const subtotal = cart.reduce((s, c) => s + (c.discountedPrice * c.qty), 0);
    const originalTotal = cart.reduce((s, c) => s + (c.originalPrice * c.qty), 0);
    const savings = originalTotal - subtotal;
    const msDonation = document.getElementById('cartMealshare').checked ? 3 : 0;
    const total = subtotal + msDonation;

    if (checkoutStep === 1) {
        body.innerHTML = `
            <h3 style="margin-bottom:20px;color:var(--dark);">Order Summary</h3>
            ${cart.map(item => `
                <div class="checkout-summary-item">
                    <span>${item.emoji} ${item.name} × ${item.qty}</span>
                    <strong>RM${(item.discountedPrice * item.qty).toFixed(2)}</strong>
                </div>
            `).join('')}
            <div class="checkout-summary-item">
                <span style="color:#2ecc71;">💰 You Save</span>
                <strong style="color:#2ecc71;">RM${savings.toFixed(2)}</strong>
            </div>
            ${msDonation > 0 ? `<div class="checkout-summary-item"><span>❤️ MealShare Donation</span><strong>RM${msDonation.toFixed(2)}</strong></div>` : ''}
            <div class="checkout-summary-item" style="border-bottom:none;font-size:1.2rem;">
                <strong>Total</strong>
                <strong style="color:var(--primary);">RM${total.toFixed(2)}</strong>
            </div>
            <p style="color:var(--gray);font-size:0.85rem;margin:10px 0;">🎁 You'll earn <strong style="color:var(--primary);">${Math.floor(total)} reward points</strong> from this purchase!</p>
            <div class="checkout-nav">
                <button class="btn btn-outline" onclick="closeModal('checkoutModal')"><i class="fas fa-arrow-left"></i> Back</button>
                <button class="btn btn-gradient" onclick="nextCheckoutStep()">Continue to Payment <i class="fas fa-arrow-right"></i><span class="btn-shine"></span></button>
            </div>
        `;
    } else if (checkoutStep === 2) {
        body.innerHTML = `
            <h3 style="margin-bottom:20px;color:var(--dark);">Select Payment Method</h3>
            <div class="payment-methods">
                <div class="payment-method selected" onclick="selectPayment(this)"><span class="pm-icon">💳</span>Credit / Debit Card</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">📱</span>FPX Online Banking</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">💵</span>Touch n Go eWallet</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">🟣</span>GrabPay</div>
            </div>
            <div style="background:var(--light);padding:20px;border-radius:16px;margin:20px 0;">
                <h4 style="margin-bottom:15px;">Card Details</h4>
                <div class="form-group" style="margin-bottom:12px;">
                    <input type="text" placeholder="Card Number (1234 5678 9012 3456)">
                </div>
                <div class="form-row">
                    <div class="form-group"><input type="text" placeholder="MM/YY"></div>
                    <div class="form-group"><input type="text" placeholder="CVV"></div>
                </div>
            </div>
            <div class="checkout-summary-item" style="border:none;font-size:1.2rem;">
                <strong>Total to Pay</strong>
                <strong style="color:var(--primary);">RM${total.toFixed(2)}</strong>
            </div>
            <div class="checkout-nav">
                <button class="btn btn-outline" onclick="prevCheckoutStep()"><i class="fas fa-arrow-left"></i> Back</button>
                <button class="btn btn-gradient" onclick="nextCheckoutStep()">Pay RM${total.toFixed(2)} <i class="fas fa-lock"></i><span class="btn-shine"></span></button>
            </div>
        `;
    } else if (checkoutStep === 3) {
        const orderId = 'FS-2024-' + Math.floor(Math.random() * 9000 + 1000);
        body.innerHTML = `
            <div class="success-screen">
                <div class="success-icon">✓</div>
                <h2>Payment Successful! 🎉</h2>
                <p>Your order has been confirmed. Show your QR code at pickup!</p>
                <div style="background:var(--light);padding:20px;border-radius:16px;margin-bottom:20px;text-align:left;">
                    <div class="checkout-summary-item" style="border:none;"><span>Order ID</span><strong>${orderId}</strong></div>
                    <div class="checkout-summary-item" style="border:none;"><span>Total Paid</span><strong>RM${total.toFixed(2)}</strong></div>
                    <div class="checkout-summary-item" style="border:none;"><span>Reward Points Earned</span><strong style="color:var(--primary);">+${Math.floor(total)} pts</strong></div>
                </div>
                <div class="success-qr">
                    <p style="font-weight:600;margin-bottom:10px;">📱 Your Pickup QR Code</p>
                    <div id="checkoutQr" style="display:flex;justify-content:center;"></div>
                </div>
                <button class="btn btn-large btn-gradient" style="width:100%;justify-content:center;" onclick="completeOrder()">
                    <i class="fas fa-check"></i> Done
                    <span class="btn-shine"></span>
                </button>
            </div>
        `;
        // Generate QR for checkout
        setTimeout(() => generateQR('checkoutQr'), 100);
    }
}

function selectPayment(el) {
    document.querySelectorAll('.payment-method').forEach(p => p.classList.remove('selected'));
    el.classList.add('selected');
}

function nextCheckoutStep() {
    if (checkoutStep === 2) {
        showToast('info', 'Processing Payment', 'Securing your transaction...');
        setTimeout(() => {
            checkoutStep++;
            renderCheckout();
        }, 1200);
        return;
    }
    checkoutStep++;
    renderCheckout();
}

function prevCheckoutStep() {
    checkoutStep--;
    renderCheckout();
}

function completeOrder() {
    closeModal('checkoutModal');
    cart = [];
    updateCart();
    toggleCart(false);
    showToast('success', 'Order Complete!', 'Enjoy your food and earned rewards! 🎉');
}

/* ===== QR CODE GENERATION ===== */
function generateQR(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    container.className = 'qr-pattern';
    const size = 15;
    for (let i = 0; i < size * size; i++) {
        const dot = document.createElement('div');
        dot.className = 'qr-dot';
        if (Math.random() > 0.55) dot.classList.add('empty');
        container.appendChild(dot);
    }
    // Add position markers
    addQRMarker(container, size, 0, 0);
    addQRMarker(container, size, size - 3, 0);
    addQRMarker(container, size, 0, size - 3);
}

function addQRMarker(container, size, row, col) {
    const dots = container.children;
    for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
            const idx = (row + r) * size + (col + c);
            if (dots[idx]) {
                if (r === 0 || r === 2 || c === 0 || c === 2 || (r === 1 && c === 1)) {
                    dots[idx].classList.remove('empty');
                } else {
                    dots[idx].classList.add('empty');
                }
            }
        }
    }
}

/* ===== QR PICKUP TIMER ===== */
function startQRTimer() {
    let time = 45 * 60;
    const timerEl = document.getElementById('qrTimer');
    if (!timerEl) return;
    const tick = () => {
        if (time <= 0) return;
        const m = Math.floor(time / 60);
        const s = time % 60;
        timerEl.textContent = `${m}:${s.toString().padStart(2,'0')}`;
        time--;
    };
    tick();
    setInterval(tick, 1000);
}

/* ===== DONATION ===== */
function selectDonation(amount) {
    selectedDonationAmount = amount;
    document.querySelectorAll('.donate-btn').forEach(b => b.classList.remove('active'));
    document.querySelector(`.donate-btn[data-amount="${amount}"]`).classList.add('active');
    document.getElementById('customDonation').value = '';
}

function customDonationChange() {
    const val = document.getElementById('customDonation').value;
    if (val) {
        selectedDonationAmount = parseFloat(val);
        document.querySelectorAll('.donate-btn').forEach(b => b.classList.remove('active'));
    }
}

function processDonation() {
    const msg = document.getElementById('donateMessage');
    msg.textContent = `❤️ Thank you! Your RM${selectedDonationAmount} donation will provide meals for those in need.`;
    msg.style.color = '#2ecc71';
    showToast('success', 'Donation Received!', `Thank you for donating RM${selectedDonationAmount} to MealShare ❤️`);
    setTimeout(() => { msg.textContent = ''; }, 5000);
}

/* ===== TESTIMONIALS SLIDER ===== */
function initTestimonials() {
    const cards = document.querySelectorAll('.testimonial-card');
    const dotsContainer = document.getElementById('testimonialDots');
    if (cards.length === 0) return;

    cards[0].classList.add('active');

    cards.forEach((_, i) => {
        const dot = document.createElement('div');
        dot.className = 't-dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToTestimonial(i);
        dotsContainer.appendChild(dot);
    });

    testimonialInterval = setInterval(() => {
        testimonialIndex = (testimonialIndex + 1) % cards.length;
        goToTestimonial(testimonialIndex);
    }, 5000);
}

function goToTestimonial(idx) {
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.t-dot');
    cards.forEach(c => c.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    cards[idx].classList.add('active');
    if (dots[idx]) dots[idx].classList.add('active');
    testimonialIndex = idx;
}

/* ===== FORM HANDLERS ===== */
function handleContact(e) {
    e.preventDefault();
    showToast('success', 'Message Sent!', 'We will get back to you within 24 hours');
    e.target.reset();
}

function handleNewsletter(e) {
    e.preventDefault();
    showToast('success', 'Subscribed!', 'You are now subscribed to our newsletter 📬');
    e.target.reset();
}

/* ===== TOAST NOTIFICATIONS ===== */
function showToast(type, title, message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    toast.innerHTML = `
        <div class="toast-icon">${icons[type] || 'ℹ'}</div>
        <div class="toast-content">
            <div class="toast-title">${title}</div>
            <div class="toast-msg">${message}</div>
        </div>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.classList.add('removing');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

/* ===== SMOOTH ANCHOR SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* ===== INIT ON DOM READY ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderListings();
    initTestimonials();
    generateQR('qrPattern');
    startQRTimer();
    updateCart();

    // Welcome toast
    setTimeout(() => {
        showToast('info', '🍜 Welcome to FoodSaver!', 'Check out today\'s amazing food deals');
    }, 2500);
});

/* ===== EASTER EGG: KONAMI CODE ===== */
let konamiIdx = 0;
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === konami.length) {
            konamiIdx = 0;
            celebrate();
        }
    } else {
        konamiIdx = 0;
    }
});

function celebrate() {
    const emojis = ['🎉','🎊','✨','🌟','💫','🎈','🍔','🍕','🍰'];
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `position:fixed;top:50%;left:50%;font-size:${Math.random()*30+20}px;z-index:9999;pointer-events:none;transition:all 2s ease-out;`;
        document.body.appendChild(el);
        setTimeout(() => {
            el.style.transform = `translate(${(Math.random()-0.5)*800}px, ${(Math.random()-0.5)*800}px) rotate(${Math.random()*720}deg)`;
            el.style.opacity = '0';
        }, 10);
        setTimeout(() => el.remove(), 2000);
    }
    showToast('success', '🎉 Easter Egg Found!', 'You discovered the FoodSaver celebration!');
}
