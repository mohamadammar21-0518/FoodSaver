/* ===================================
   FoodSaver — Interactive JavaScript
   KFC-style: real photos, carousels,
   countdowns, favorites, recently viewed
   =================================== */

/* ===== IMAGE HELPER ===== */
// Real food photos from Unsplash with emoji fallback on error
function foodImg(id, emoji, w, h) {
    w = w || 600; h = h || 400;
    return {
        url: `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&auto=format&q=80`,
        emoji: emoji
    };
}

/* ===== HERO SLIDES DATA ===== */
const heroSlides = [
    {
        bg: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1600&h=900&fit=crop&auto=format&q=80',
        tag: '🍔 BURGER DEALS',
        title: 'Gourmet Burgers Up to 60% OFF',
        subtitle: 'Juicy, fresh, and delicious. Save premium burgers from going to waste — your wallet and the planet will thank you.',
        cta: 'Grab Burger Deals'
    },
    {
        bg: 'https://images.unsplash.com/photo-1509722747041-616f39b57569?w=1600&h=900&fit=crop&auto=format&q=80',
        tag: '🥗 HEALTHY OPTIONS',
        title: 'Fresh Salads & Healthy Bowls',
        subtitle: 'Eat well and save more. Rescue nutritious meals from cafés near you at unbeatable prices.',
        cta: 'Browse Healthy Deals'
    },
    {
        bg: 'https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=1600&h=900&fit=crop&auto=format&q=80',
        tag: '🥐 BAKERY FRESH',
        title: 'Freshly Baked, Half the Price',
        subtitle: 'Croissants, breads, and pastries baked this morning — rescue them before they go to waste.',
        cta: 'Shop Bakery Deals'
    },
    {
        bg: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&h=900&fit=crop&auto=format&q=80',
        tag: '🍰 SWEET TREATS',
        title: 'Desserts & Cakes You\'ll Love',
        subtitle: 'Indulge in cakes, pastries, and sweet treats from your favourite cafés at up to 70% off.',
        cta: 'See Sweet Deals'
    }
];

/* ===== FOOD LISTINGS DATA (with real photos) ===== */
const foodData = [
    { id: 1, emoji: "🍔", name: "Gourmet Beef Burger", store: "Burger Junction", category: "restaurant", originalPrice: 25, discountedPrice: 8, quantity: 5, pickupTime: "5:00 PM - 8:00 PM", location: "Alor Setar City", expiry: "Today", distance: "1.2 km", rating: 4.8, sold: 42, trending: 1, desc: "Juicy beef patty with fresh vegetables, melted cheese, and our special sauce. Made fresh today!", img: foodImg('1568901346375-23c9450c58cd', '🍔') },
    { id: 2, emoji: "🥐", name: "Fresh Butter Croissant", store: "Sunrise Bakery", category: "bakery", originalPrice: 12, discountedPrice: 4, quantity: 12, pickupTime: "6:00 PM - 9:00 PM", location: "Pekan Rabu", expiry: "Tomorrow", distance: "0.8 km", rating: 4.9, sold: 88, trending: 2, desc: "Flaky, buttery croissants baked fresh this morning. Perfect for breakfast tomorrow!", img: foodImg('1555507036-ab1f4038808a', '🥐') },
    { id: 3, emoji: "🍱", name: "Japanese Bento Set", store: "Sakura Restaurant", category: "restaurant", originalPrice: 18, discountedPrice: 6, quantity: 3, pickupTime: "7:00 PM - 9:30 PM", location: "Aman Central", expiry: "Today", distance: "2.1 km", rating: 4.7, sold: 25, trending: 5, desc: "Complete bento with rice, teriyaki chicken, tempura, and miso soup. A full meal!", img: foodImg('1582450724150-9d44dbb5d3b8', '🍱') },
    { id: 4, emoji: "🍰", name: "Chocolate Cake Slice", store: "Sweet Dreams Café", category: "cafe", originalPrice: 15, discountedPrice: 5, quantity: 8, pickupTime: "4:00 PM - 7:00 PM", location: "Jalan Sultan Badlishah", expiry: "Today", distance: "1.5 km", rating: 4.9, sold: 65, trending: 3, desc: "Rich, moist chocolate cake with ganache topping. A dessert lover's dream!", img: foodImg('1578985545062-69928b1d9587', '🍰') },
    { id: 5, emoji: "🍕", name: "Margherita Pizza", store: "Pizza Palace", category: "restaurant", originalPrice: 30, discountedPrice: 10, quantity: 4, pickupTime: "8:00 PM - 10:00 PM", location: "Alor Setar Mall", expiry: "Today", distance: "1.8 km", rating: 4.6, sold: 31, trending: 6, desc: "Classic Margherita with fresh basil, mozzarella, and tomato sauce. Large size!", img: foodImg('1565299624946-b28f40a0ae38', '🍕') },
    { id: 6, emoji: "🥗", name: "Fresh Garden Salad", store: "Green Bowl Café", category: "cafe", originalPrice: 16, discountedPrice: 5, quantity: 6, pickupTime: "11:00 AM - 2:00 PM", location: "Jalan Putera", expiry: "Today", distance: "0.5 km", rating: 4.5, sold: 19, trending: 0, desc: "Crisp greens, cherry tomatoes, cucumber, and house dressing. Healthy and fresh!", img: foodImg('1512621776951-a57141f2eeefd', '🥗') },
    { id: 7, emoji: "🍜", name: "Spicy Ramen Bowl", store: "Noodle House", category: "restaurant", originalPrice: 22, discountedPrice: 7, quantity: 5, pickupTime: "12:00 PM - 3:00 PM", location: "Pekan Rabu", expiry: "Today", distance: "1.0 km", rating: 4.8, sold: 54, trending: 4, desc: "Authentic spicy ramen with soft-boiled egg, chashu, and fresh noodles.", img: foodImg('1569718212165-3a8278d5f624', '🍜') },
    { id: 8, emoji: "🍞", name: "Artisan Sourdough Loaf", store: "The Baker's Table", category: "bakery", originalPrice: 20, discountedPrice: 7, quantity: 10, pickupTime: "5:00 PM - 8:00 PM", location: "Jalan Sultan Badlishah", expiry: "3 days", distance: "1.3 km", rating: 4.9, sold: 40, trending: 0, desc: "Hand-crafted sourdough with crispy crust and soft interior. Fermented for 24 hours.", img: foodImg('1509440159596-0249088772ff', '🍞') },
    { id: 9, emoji: "🥛", name: "Fresh Milk (1L)", store: "FreshMart Supermarket", category: "supermarket", originalPrice: 8, discountedPrice: 2, quantity: 20, pickupTime: "All Day", location: "Aman Central", expiry: "2 days", distance: "2.0 km", rating: 4.4, sold: 12, trending: 0, desc: "Fresh full-cream milk, 2 days before expiry. Still perfectly good to consume!", img: foodImg('1563636619-e9143da7973b', '🥛') },
    { id: 10, emoji: "🍪", name: "Assorted Cookies Pack", store: "QuickStop Convenience", category: "convenience", originalPrice: 10, discountedPrice: 3, quantity: 15, pickupTime: "All Day", location: "Jalan Putera", expiry: "1 week", distance: "0.6 km", rating: 4.3, sold: 8, trending: 0, desc: "Variety pack of chocolate chip, oatmeal, and butter cookies. Great for snacking!", img: foodImg('1499636136210-6f4ee915583e', '🍪') },
    { id: 11, emoji: "🍣", name: "Sushi Platter (12 pcs)", store: "Sakura Restaurant", category: "restaurant", originalPrice: 35, discountedPrice: 12, quantity: 3, pickupTime: "7:00 PM - 9:30 PM", location: "Aman Central", expiry: "Today", distance: "2.1 km", rating: 4.8, sold: 37, trending: 7, desc: "Assorted fresh sushi including salmon, tuna, and california rolls. Made today!", img: foodImg('1579584425555-c3ce17fd4351', '🍣') },
    { id: 12, emoji: "🧁", name: "Cupcake Box (6 pcs)", store: "Sweet Dreams Café", category: "cafe", originalPrice: 24, discountedPrice: 8, quantity: 7, pickupTime: "4:00 PM - 7:00 PM", location: "Jalan Sultan Badlishah", expiry: "Tomorrow", distance: "1.5 km", rating: 4.7, sold: 22, trending: 0, desc: "Six beautifully decorated cupcakes with various flavours and toppings.", img: foodImg('1486427944299-d1955d23e34d', '🧁') }
];

/* ===== CATEGORIES DATA ===== */
const categories = [
    { name: "Restaurants", icon: "🍽️", count: 120, img: '1517248135467-4c7edcad34c4' },
    { name: "Cafés", icon: "☕", count: 85, img: '1554118814-1e3eae3f4d9c' },
    { name: "Bakeries", icon: "🥐", count: 64, img: '1509440159596-0249088772ff' },
    { name: "Supermarkets", icon: "🏪", count: 92, img: '1542838132-92c53300491e' },
    { name: "Convenience", icon: "🛒", count: 48, img: '1534723452864-764d96e3cff3' },
    { name: "Desserts", icon: "🍰", count: 56, img: '1488477181946-6428a0291777' },
    { name: "Healthy", icon: "🥗", count: 38, img: '1512621776951-a57141f2eeef' },
    { name: "Drinks", icon: "🥤", count: 42, img: '1544145945-f90425340c7e' }
];

/* ===== STATE ===== */
let currentFilter = 'all';
let currentSort = 'popular';
let currentSearch = '';
let visibleCount = 8;
let cart = [];
let favorites = [];
let recentlyViewed = [];
let selectedDonationAmount = 3;
let currentProductId = null;
let currentQty = 1;
let checkoutStep = 1;
let testimonialIndex = 0;
let heroIndex = 0;
let heroInterval;
let dealOfDay = null;

/* ===== PRELOADER ===== */
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        initParticles();
        animateCounters();
        animateMealshareCounters();
    }, 1800);
});

/* ===== PARTICLES ===== */
function initParticles() {
    const bg = document.getElementById('particles-bg');
    if (!bg) return;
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

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    if (window.scrollY > 500) backToTop.classList.add('visible');
    else backToTop.classList.remove('visible');
    const sections = document.querySelectorAll('section');
    let current = '';
    sections.forEach(section => {
        const top = section.offsetTop - 200;
        if (window.scrollY >= top) current = section.id;
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) link.classList.add('active');
    });
});

/* ===== MOBILE NAV ===== */
function toggleMobileNav() {
    document.getElementById('navLinks').classList.toggle('mobile-active');
    document.getElementById('hamburger').classList.toggle('active');
}
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        document.getElementById('navLinks').classList.remove('mobile-active');
        document.getElementById('hamburger').classList.remove('active');
    });
});

/* ===== SCROLL TO SECTION ===== */
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 80;
        window.scrollTo({ top, behavior: 'smooth' });
    }
}

/* ===== HERO CAROUSEL ===== */
function renderHero() {
    const container = document.getElementById('heroSlides');
    const dots = document.getElementById('heroDots');
    container.innerHTML = heroSlides.map((slide, i) => `
        <div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${slide.bg}')">
            <div class="hero-slide-content">
                <span class="hero-slide-tag">${slide.tag}</span>
                <h1 class="hero-slide-title">${slide.title}</h1>
                <p class="hero-slide-subtitle">${slide.subtitle}</p>
                <div class="hero-slide-cta">
                    <button class="btn btn-large btn-gradient" onclick="scrollToSection('listings')">
                        ${slide.cta} <i class="fas fa-arrow-right"></i><span class="btn-shine"></span>
                    </button>
                    <button class="btn btn-large btn-light" onclick="scrollToSection('deal-of-day')">
                        <i class="fas fa-bolt"></i> Deal of the Day
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    dots.innerHTML = heroSlides.map((_, i) => `<div class="hero-dot ${i === 0 ? 'active' : ''}" onclick="goToHeroSlide(${i})"></div>`).join('');
    startHeroAutoplay();
}

function changeHeroSlide(delta) {
    heroIndex = (heroIndex + delta + heroSlides.length) % heroSlides.length;
    updateHeroSlide();
}
function goToHeroSlide(idx) {
    heroIndex = idx;
    updateHeroSlide();
}
function updateHeroSlide() {
    document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === heroIndex));
    document.querySelectorAll('.hero-dot').forEach((d, i) => d.classList.toggle('active', i === heroIndex));
}
function startHeroAutoplay() {
    heroInterval = setInterval(() => {
        heroIndex = (heroIndex + 1) % heroSlides.length;
        updateHeroSlide();
    }, 5500);
}

/* ===== SEARCH BAR ===== */
function toggleSearch() {
    const bar = document.getElementById('navSearchBar');
    bar.classList.toggle('active');
    if (bar.classList.contains('active')) {
        setTimeout(() => document.getElementById('globalSearch').focus(), 300);
    }
}
function handleGlobalSearch(val) {
    const suggestions = document.getElementById('searchSuggestions');
    if (!val || val.length < 1) { suggestions.classList.remove('active'); return; }
    const matches = foodData.filter(item =>
        item.name.toLowerCase().includes(val.toLowerCase()) ||
        item.store.toLowerCase().includes(val.toLowerCase())
    ).slice(0, 5);
    if (matches.length === 0) {
        suggestions.innerHTML = '<div class="suggestion-item">No results found</div>';
    } else {
        suggestions.innerHTML = matches.map(item => `
            <div class="suggestion-item" onclick="showProductDetail(${item.id}); toggleSearch();">
                <span style="font-size:1.5rem">${item.emoji}</span>
                <div>
                    <div style="font-weight:500">${item.name}</div>
                    <div style="font-size:0.8rem;color:var(--gray)">${item.store} • RM${item.discountedPrice}</div>
                </div>
            </div>
        `).join('');
    }
    suggestions.classList.add('active');
}

/* ===== COUNTER ANIMATIONS ===== */
function animateCounters() {
    const counters = document.querySelectorAll('.hero-stat .stat-number, [data-target]');
    counters.forEach(counter => {
        if (counter.closest('.ms-impact-card')) return; // handled separately
        const target = +counter.dataset.target;
        if (!target) return;
        animateNum(counter, target);
    });
}
function animateMealshareCounters() {
    document.querySelectorAll('.ms-impact-card .ms-number').forEach(counter => {
        const target = +counter.dataset.target;
        if (target) animateNum(counter, target);
    });
}
function animateNum(counter, target) {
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
}
function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M+';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K+';
    return num.toLocaleString() + '+';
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

/* ===== CATEGORIES ===== */
function renderCategories() {
    const grid = document.getElementById('categoryGrid');
    grid.innerHTML = categories.map((cat, i) => `
        <div class="category-card scroll-reveal" style="--delay:${i * 0.05}s" onclick="filterByCategory('${cat.name}')">
            <div class="category-card-img" style="background-image:url('https://images.unsplash.com/photo-${cat.img}?w=200&h=200&fit=crop&auto=format&q=70')">${cat.icon}</div>
            <h4>${cat.name}</h4>
            <p>${cat.count} stores</p>
        </div>
    `).join('');
    document.querySelectorAll('.category-card.scroll-reveal').forEach(el => revealObserver.observe(el));
}
function filterByCategory(name) {
    scrollToSection('listings');
    const map = { 'Restaurants': 'restaurant', 'Cafés': 'cafe', 'Bakeries': 'bakery', 'Supermarkets': 'supermarket', 'Convenience': 'convenience' };
    const filter = map[name];
    if (filter) {
        const chip = document.querySelector(`.chip[data-filter="${filter}"]`);
        if (chip) setFilter(chip, filter);
    }
}

/* ===== DEAL OF THE DAY ===== */
function renderDealOfDay() {
    // Pick the highest-discount item
    dealOfDay = [...foodData].sort((a, b) => discountPct(b) - discountPct(a))[0];
    const imgEl = document.getElementById('dodImage');
    imgEl.style.backgroundImage = `url('${dealOfDay.img.url}')`;
    imgEl.innerHTML = '';
    document.getElementById('dodPct').textContent = discountPct(dealOfDay) + '%';
    document.getElementById('dodTitle').textContent = dealOfDay.name;
    document.getElementById('dodStore').textContent = '🏪 ' + dealOfDay.store;
    document.getElementById('dodDesc').textContent = dealOfDay.desc;
    document.getElementById('dodOriginal').textContent = 'RM' + dealOfDay.originalPrice;
    document.getElementById('dodPrice').textContent = 'RM' + dealOfDay.discountedPrice;
    const soldPct = Math.min(95, (dealOfDay.sold / (dealOfDay.sold + dealOfDay.quantity)) * 100);
    document.getElementById('dodSold').textContent = dealOfDay.sold + ' sold';
    setTimeout(() => { document.getElementById('dodProgressFill').style.width = soldPct + '%'; }, 500);
    startCountdown();
}
function grabDealOfDay() {
    if (!dealOfDay) return;
    addCartItem(dealOfDay, 1);
    showProductDetail(dealOfDay.id);
    showToast('success', '⚡ Deal of the Day!', `${dealOfDay.name} added — hurry!`);
}
function startCountdown() {
    // Countdown to end of day
    const end = new Date();
    end.setHours(23, 59, 59);
    const tick = () => {
        const now = new Date();
        let diff = Math.max(0, end - now);
        const h = Math.floor(diff / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        const s = Math.floor((diff % 60000) / 1000);
        const hEl = document.getElementById('cdH');
        const mEl = document.getElementById('cdM');
        const sEl = document.getElementById('cdS');
        if (hEl) hEl.textContent = String(h).padStart(2, '0');
        if (mEl) mEl.textContent = String(m).padStart(2, '0');
        if (sEl) sEl.textContent = String(s).padStart(2, '0');
    };
    tick();
    setInterval(tick, 1000);
}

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
    switch (currentSort) {
        case 'price-low': filtered.sort((a, b) => a.discountedPrice - b.discountedPrice); break;
        case 'price-high': filtered.sort((a, b) => b.discountedPrice - a.discountedPrice); break;
        case 'discount': filtered.sort((a, b) => discountPct(b) - discountPct(a)); break;
    }
    const toShow = filtered.slice(0, visibleCount);
    if (toShow.length === 0) {
        grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:60px;color:#636E72;"><div style="font-size:4rem;margin-bottom:15px;">🔍</div><h3>No deals found</h3><p>Try different filters or search terms</p></div>';
        return;
    }
    grid.innerHTML = toShow.map((item, i) => buildDealCard(item, i)).join('');
}
function buildDealCard(item, i) {
    const discount = discountPct(item);
    const categoryLabel = getCategoryLabel(item.category);
    const isFav = favorites.includes(item.id);
    return `
        <div class="deal-card" style="animation-delay:${i * 0.05}s" onclick="showProductDetail(${item.id})">
            <div class="deal-card-image">
                <span class="deal-card-emoji">${item.emoji}</span>
                <img class="deal-card-img-top" src="${item.img.url}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">
                <div class="discount-badge">-${discount}% OFF</div>
                <div class="category-tag">${categoryLabel}</div>
                <button class="fav-btn ${isFav ? 'active' : ''}" onclick="event.stopPropagation(); toggleFavorite(${item.id}, this)">
                    <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
                </button>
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
}
function discountPct(item) {
    return Math.round((1 - item.discountedPrice / item.originalPrice) * 100);
}
function getCategoryLabel(cat) {
    const map = { restaurant: '🍽️ Restaurant', cafe: '☕ Café', bakery: '🥐 Bakery', supermarket: '🏪 Supermarket', convenience: '🏪 Convenience' };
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

/* ===== TRENDING CAROUSEL ===== */
function renderTrending() {
    const carousel = document.getElementById('trendingCarousel');
    const trending = foodData.filter(f => f.trending > 0).sort((a, b) => a.trending - b.trending);
    carousel.innerHTML = trending.map((item) => `
        <div class="trending-card" onclick="showProductDetail(${item.id})">
            <div class="deal-card-image" style="height:170px">
                <span class="deal-card-emoji">${item.emoji}</span>
                <img class="deal-card-img-top" src="${item.img.url}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">
                <div class="trending-rank">#${item.trending}</div>
                <div class="discount-badge">-${discountPct(item)}%</div>
            </div>
            <div style="padding:16px">
                <div class="deal-store-name"><i class="fas fa-store"></i> ${item.store}</div>
                <h3 style="font-size:1.05rem;margin:5px 0">${item.name}</h3>
                <div class="deal-card-meta"><span><i class="fas fa-fire"></i> ${item.sold} sold</span><span><i class="fas fa-star"></i> ${item.rating}</span></div>
                <div class="deal-card-prices">
                    <span class="original-price">RM${item.originalPrice}</span>
                    <span class="discounted-price">RM${item.discountedPrice}</span>
                </div>
            </div>
        </div>
    `).join('');
}
function scrollTrending(dir) {
    const carousel = document.getElementById('trendingCarousel');
    carousel.scrollBy({ left: dir * 300, behavior: 'smooth' });
}

/* ===== RECENTLY VIEWED ===== */
function renderRecentlyViewed() {
    const section = document.getElementById('recent');
    const carousel = document.getElementById('recentCarousel');
    if (recentlyViewed.length === 0) { section.style.display = 'none'; return; }
    section.style.display = 'block';
    carousel.innerHTML = recentlyViewed.map(item => `
        <div class="trending-card" style="flex:0 0 240px" onclick="showProductDetail(${item.id})">
            <div class="deal-card-image" style="height:150px">
                <span class="deal-card-emoji">${item.emoji}</span>
                <img class="deal-card-img-top" src="${item.img.url}" alt="${item.name}" loading="lazy" onerror="this.style.display='none'">
                <div class="discount-badge">-${discountPct(item)}%</div>
            </div>
            <div style="padding:14px">
                <h3 style="font-size:1rem;margin-bottom:5px">${item.name}</h3>
                <div class="discounted-price" style="font-size:1.2rem">RM${item.discountedPrice}</div>
            </div>
        </div>
    `).join('');
    // re-observe for animation
    section.classList.add('visible');
}
function addToRecentlyViewed(item) {
    recentlyViewed = recentlyViewed.filter(i => i.id !== item.id);
    recentlyViewed.unshift(item);
    recentlyViewed = recentlyViewed.slice(0, 8);
    renderRecentlyViewed();
}

/* ===== FAVORITES ===== */
function toggleFavorite(id, btn) {
    const idx = favorites.indexOf(id);
    if (idx > -1) {
        favorites.splice(idx, 1);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
        showToast('info', 'Removed', 'Removed from favorites');
    } else {
        favorites.push(id);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast('success', '❤️ Favorited!', 'Added to your favorites');
    }
    updateFavBadge();
}
function updateFavBadge() {
    document.getElementById('favBadge').textContent = favorites.length;
}
function scrollToFavorites() {
    if (favorites.length === 0) {
        showToast('info', 'No Favorites Yet', 'Tap the heart on any deal to save it');
        return;
    }
    // Filter to favorites
    const allChip = document.querySelector('.chip[data-filter="all"]');
    setFilter(allChip, 'all');
    // Show only favorites
    const grid = document.getElementById('listingsGrid');
    const favItems = foodData.filter(f => favorites.includes(f.id));
    grid.innerHTML = favItems.map((item, i) => buildDealCard(item, i)).join('');
    scrollToSection('listings');
    showToast('info', '❤️ Your Favorites', `Showing ${favorites.length} saved deal(s)`);
}

/* ===== PRODUCT DETAIL ===== */
function showProductDetail(id) {
    const item = foodData.find(p => p.id === id);
    if (!item) return;
    currentProductId = id;
    currentQty = 1;
    document.getElementById('qtyDisplay').textContent = 1;
    const discount = discountPct(item);
    const imgEl = document.getElementById('productDetailImage');
    imgEl.style.background = '';
    imgEl.innerHTML = `
        <span class="product-emoji-fallback">${item.emoji}</span>
        <img src="${item.img.url}" alt="${item.name}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">
        <div class="discount-badge">-${discount}% OFF</div>
        <button class="pd-fav-btn ${favorites.includes(id) ? 'active' : ''}" id="pdFavBtn" onclick="toggleProductFavorite()"><i class="${favorites.includes(id) ? 'fas' : 'far'} fa-heart"></i></button>
    `;
    document.getElementById('productDetailStore').textContent = `🏪 ${item.store} • ${getCategoryLabel(item.category)}`;
    document.getElementById('productDetailName').textContent = item.name;
    document.getElementById('pdRating').innerHTML = `<span class="stars">★★★★★</span> ${item.rating} • ${item.sold}+ sold`;
    document.getElementById('productDetailOrigPrice').textContent = 'RM' + item.originalPrice;
    document.getElementById('productDetailDiscPrice').textContent = 'RM' + item.discountedPrice;
    document.getElementById('productDetailPickup').textContent = item.pickupTime;
    document.getElementById('productDetailLocation').textContent = item.location;
    document.getElementById('productDetailQty').textContent = item.quantity;
    document.getElementById('productDetailExpiry').textContent = item.expiry;
    document.getElementById('productDetailDesc').textContent = item.desc;
    document.getElementById('cartItemPrice').textContent = 'RM' + item.discountedPrice.toFixed(2);
    openModal('productModal');
    addToRecentlyViewed(item);
}
function toggleProductFavorite() {
    if (!currentProductId) return;
    const id = currentProductId;
    const btn = document.getElementById('pdFavBtn');
    const idx = favorites.indexOf(id);
    if (idx > -1) {
        favorites.splice(idx, 1);
        btn.classList.remove('active');
        btn.innerHTML = '<i class="far fa-heart"></i>';
    } else {
        favorites.push(id);
        btn.classList.add('active');
        btn.innerHTML = '<i class="fas fa-heart"></i>';
        showToast('success', '❤️ Favorited!', 'Added to your favorites');
    }
    updateFavBadge();
    renderListings();
}
function changeQty(delta) {
    currentQty = Math.max(1, currentQty + delta);
    document.getElementById('qtyDisplay').textContent = currentQty;
    const item = foodData.find(p => p.id === currentProductId);
    document.getElementById('cartItemPrice').textContent = 'RM' + (item.discountedPrice * currentQty).toFixed(2);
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
    if (existing) existing.qty += qty;
    else cart.push({ ...item, qty });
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
        cartItems.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p><small>Browse deals and add items to your cart</small></div>`;
        cartFooter.style.display = 'none';
        return;
    }
    cartItems.innerHTML = cart.map((item, i) => `
        <div class="cart-item">
            <div class="cart-item-img" style="background-image:url('${item.img.url}')">${item.emoji}</div>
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
    document.getElementById('cartSubtotal').textContent = 'RM' + subtotal.toFixed(2);
    document.getElementById('cartSavings').textContent = 'RM' + (originalTotal - subtotal).toFixed(2);
}
function changeCartItem(id, delta) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(c => c.id !== id);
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
    if (forceOpen === true) { sidebar.classList.add('active'); overlay.classList.add('active'); }
    else if (forceOpen === false) { sidebar.classList.remove('active'); overlay.classList.remove('active'); }
    else { sidebar.classList.toggle('active'); overlay.classList.toggle('active'); }
}
function toggleMealshare() { /* visual only */ }

/* ===== MODALS ===== */
function openModal(id) {
    document.getElementById(id).classList.add('active');
    document.body.style.overflow = 'hidden';
}
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
    document.body.style.overflow = '';
}
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
});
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
    if (input.type === 'password') { input.type = 'text'; btn.innerHTML = '<i class="fas fa-eye-slash"></i>'; }
    else { input.type = 'password'; btn.innerHTML = '<i class="fas fa-eye"></i>'; }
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
    if (pw !== cpw) { showToast('error', 'Password Mismatch', 'Passwords do not match'); return; }
    closeModal('registerModal');
    showToast('success', 'Account Created!', 'Welcome to FoodSaver 🎉 +500 bonus points!');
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
            <h3 style="margin-bottom:20px;color:var(--dark)">Order Summary</h3>
            ${cart.map(item => `<div class="checkout-summary-item"><span>${item.emoji} ${item.name} × ${item.qty}</span><strong>RM${(item.discountedPrice * item.qty).toFixed(2)}</strong></div>`).join('')}
            <div class="checkout-summary-item"><span style="color:#2ecc71">💰 You Save</span><strong style="color:#2ecc71">RM${savings.toFixed(2)}</strong></div>
            ${msDonation > 0 ? `<div class="checkout-summary-item"><span>❤️ MealShare Donation</span><strong>RM${msDonation.toFixed(2)}</strong></div>` : ''}
            <div class="checkout-summary-item" style="border-bottom:none;font-size:1.2rem"><strong>Total</strong><strong style="color:var(--primary)">RM${total.toFixed(2)}</strong></div>
            <p style="color:var(--gray);font-size:0.85rem;margin:10px 0">🎁 You'll earn <strong style="color:var(--primary)">${Math.floor(total)} reward points</strong> from this purchase!</p>
            <div class="checkout-nav">
                <button class="btn btn-outline" onclick="closeModal('checkoutModal')"><i class="fas fa-arrow-left"></i> Back</button>
                <button class="btn btn-gradient" onclick="nextCheckoutStep()">Continue to Payment <i class="fas fa-arrow-right"></i><span class="btn-shine"></span></button>
            </div>
        `;
    } else if (checkoutStep === 2) {
        body.innerHTML = `
            <h3 style="margin-bottom:20px;color:var(--dark)">Select Payment Method</h3>
            <div class="payment-methods">
                <div class="payment-method selected" onclick="selectPayment(this)"><span class="pm-icon">💳</span>Credit / Debit Card</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">🏦</span>FPX Online Banking</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">📱</span>Touch n Go eWallet</div>
                <div class="payment-method" onclick="selectPayment(this)"><span class="pm-icon">🟣</span>GrabPay</div>
            </div>
            <div style="background:var(--light);padding:20px;border-radius:16px;margin:20px 0">
                <h4 style="margin-bottom:15px">Card Details</h4>
                <div class="form-group" style="margin-bottom:12px"><input type="text" placeholder="Card Number (1234 5678 9012 3456)"></div>
                <div class="form-row">
                    <div class="form-group"><input type="text" placeholder="MM/YY"></div>
                    <div class="form-group"><input type="text" placeholder="CVV"></div>
                </div>
            </div>
            <div class="checkout-summary-item" style="border:none;font-size:1.2rem"><strong>Total to Pay</strong><strong style="color:var(--primary)">RM${total.toFixed(2)}</strong></div>
            <div class="checkout-nav">
                <button class="btn btn-outline" onclick="prevCheckoutStep()"><i class="fas fa-arrow-left"></i> Back</button>
                <button class="btn btn-gradient" onclick="nextCheckoutStep()">Pay RM${total.toFixed(2)} <i class="fas fa-lock"></i><span class="btn-shine"></span></button>
            </div>
        `;
    } else if (checkoutStep === 3) {
        const orderId = 'FS-2026-' + Math.floor(Math.random() * 9000 + 1000);
        body.innerHTML = `
            <div class="success-screen">
                <div class="success-icon">✓</div>
                <h2>Payment Successful! 🎉</h2>
                <p>Your order has been confirmed. Show your QR code at pickup!</p>
                <div style="background:var(--light);padding:20px;border-radius:16px;margin-bottom:20px;text-align:left">
                    <div class="checkout-summary-item" style="border:none"><span>Order ID</span><strong>${orderId}</strong></div>
                    <div class="checkout-summary-item" style="border:none"><span>Total Paid</span><strong>RM${total.toFixed(2)}</strong></div>
                    <div class="checkout-summary-item" style="border:none"><span>Reward Points Earned</span><strong style="color:var(--primary)">+${Math.floor(total)} pts</strong></div>
                </div>
                <div class="success-qr">
                    <p style="font-weight:600;margin-bottom:10px">📱 Your Pickup QR Code</p>
                    <div id="checkoutQr" style="display:flex;justify-content:center"></div>
                </div>
                <button class="btn btn-large btn-gradient" style="width:100%;justify-content:center" onclick="completeOrder()">
                    <i class="fas fa-check"></i> Done<span class="btn-shine"></span>
                </button>
            </div>
        `;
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
        setTimeout(() => { checkoutStep++; renderCheckout(); }, 1200);
        return;
    }
    checkoutStep++;
    renderCheckout();
}
function prevCheckoutStep() { checkoutStep--; renderCheckout(); }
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
                if (r === 0 || r === 2 || c === 0 || c === 2 || (r === 1 && c === 1)) dots[idx].classList.remove('empty');
                else dots[idx].classList.add('empty');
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
        timerEl.textContent = `${m}:${s.toString().padStart(2, '0')}`;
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
    setInterval(() => {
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

/* ===== TOAST ===== */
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
            const top = target.getBoundingClientRect().top + window.scrollY - 80;
            window.scrollTo({ top, behavior: 'smooth' });
        }
    });
});

/* ===== EASTER EGG: KONAMI CODE ===== */
let konamiIdx = 0;
const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
document.addEventListener('keydown', (e) => {
    if (e.key === konami[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === konami.length) { konamiIdx = 0; celebrate(); }
    } else { konamiIdx = 0; }
});
function celebrate() {
    const emojis = ['🎉','🎊','✨','🌟','💫','🎈','🍔','🍕','🍰'];
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        el.style.cssText = `position:fixed;top:50%;left:50%;font-size:${Math.random() * 30 + 20}px;z-index:9999;pointer-events:none;transition:all 2s ease-out`;
        document.body.appendChild(el);
        setTimeout(() => {
            el.style.transform = `translate(${(Math.random() - 0.5) * 800}px, ${(Math.random() - 0.5) * 800}px) rotate(${Math.random() * 720}deg)`;
            el.style.opacity = '0';
        }, 10);
        setTimeout(() => el.remove(), 2000);
    }
    showToast('success', '🎉 Easter Egg Found!', 'You discovered the FoodSaver celebration!');
}

/* ===== IMAGE ERROR FALLBACK ===== */
// If any food image fails to load, replace with emoji gradient background
document.addEventListener('error', (e) => {
    const target = e.target;
    if (target.tagName === 'IMG' && target.classList.contains('food-img')) {
        target.style.display = 'none';
    }
}, true);

/* ===== INIT ON DOM READY ===== */
document.addEventListener('DOMContentLoaded', () => {
    renderHero();
    renderCategories();
    renderDealOfDay();
    renderListings();
    renderTrending();
    initTestimonials();
    generateQR('qrPattern');
    startQRTimer();
    updateCart();
    updateFavBadge();
    setTimeout(() => {
        showToast('info', '🍜 Welcome to FoodSaver!', "Check out today's amazing food deals");
    }, 2500);
});
