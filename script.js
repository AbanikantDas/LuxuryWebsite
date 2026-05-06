/* ═══════════════════════════════════════════════════════════════
   LUMIÈRE JEWELS — script.js
   Luxury eCommerce Frontend | Final Year Project
   Developer: Shubhangi Kardile
═══════════════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════════════
   1. PRODUCT DATA
══════════════════════════════════════════════ */
const PRODUCTS = [
    {
        id: 1, category: 'Rings',
        name: 'Celestial Solitaire', subtitle: '22K Gold · Diamond',
        price: 85000, oldPrice: 110000,
        emoji: '💍', badge: 'Bestseller', stars: 5,
        description: 'A radiant solitaire diamond set in 22K gold.'
    },
    {
        id: 2, category: 'Rings',
        name: 'Aurora Eternity Band', subtitle: '18K Gold · Emerald',
        price: 62000, oldPrice: 78000,
        emoji: '💍', badge: 'New', stars: 4,
        description: 'An eternity band adorned with emerald stones.'
    },
    {
        id: 3, category: 'Necklaces',
        name: 'Lumière Diamond Drop', subtitle: '22K Gold · Diamond',
        price: 145000, oldPrice: 180000,
        emoji: '📿', badge: 'Limited', stars: 5,
        description: 'A cascading diamond pendant in polished gold.'
    },
    {
        id: 4, category: 'Necklaces',
        name: 'Opulent Pearl Strand', subtitle: '18K Gold · Pearl',
        price: 95000, oldPrice: 120000,
        emoji: '📿', badge: null, stars: 4,
        description: 'South Sea pearls strung on an 18K gold chain.'
    },
    {
        id: 5, category: 'Earrings',
        name: 'Stardust Chandeliers', subtitle: '22K Gold · Diamond',
        price: 72000, oldPrice: 90000,
        emoji: '✨', badge: 'Bestseller', stars: 5,
        description: 'Cascading diamond chandeliers in yellow gold.'
    },
    {
        id: 6, category: 'Earrings',
        name: 'Rose Bloom Drops', subtitle: '18K Rose Gold · Ruby',
        price: 48000, oldPrice: 60000,
        emoji: '✨', badge: 'New', stars: 4,
        description: 'Blooming ruby drops in delicate rose gold.'
    },
    {
        id: 7, category: 'Bracelets',
        name: 'Sovereign Gold Cuff', subtitle: '22K Gold · Solid',
        price: 110000, oldPrice: 140000,
        emoji: '🔮', badge: 'Limited', stars: 5,
        description: 'A bold 22K solid gold cuff, cast and polished.'
    },
    {
        id: 8, category: 'Bracelets',
        name: 'Diamond Tennis Chain', subtitle: '18K White Gold · Diamond',
        price: 198000, oldPrice: 245000,
        emoji: '🔮', badge: 'Exclusive', stars: 5,
        description: 'Classic tennis bracelet in white gold diamonds.'
    },
    {
        id: 9, category: 'Rings',
        name: 'Midnight Sapphire Halo', subtitle: '22K Gold · Sapphire',
        price: 74000, oldPrice: 95000,
        emoji: '💍', badge: 'New', stars: 5,
        description: 'Sapphire surrounded by a halo of tiny diamonds.'
    },
    {
        id: 10, category: 'Necklaces',
        name: 'Royal Jadau Pendant', subtitle: '22K Gold · Polki',
        price: 125000, oldPrice: 155000,
        emoji: '📿', badge: 'Heritage', stars: 5,
        description: 'Traditional Jadau craftsmanship meets modern design.'
    },
    {
        id: 11, category: 'Earrings',
        name: 'Golden Jhumka Royale', subtitle: '22K Gold · Traditional',
        price: 38000, oldPrice: 48000,
        emoji: '✨', badge: 'Heritage', stars: 4,
        description: 'Intricate gold jhumkas with enamel detailing.'
    },
    {
        id: 12, category: 'Bracelets',
        name: 'Emerald Bangle Set', subtitle: '22K Gold · Emerald',
        price: 88000, oldPrice: 110000,
        emoji: '🔮', badge: 'Curated', stars: 4,
        description: 'Set of three gold bangles with emerald inserts.'
    },
];

/* ══════════════════════════════════════════════
   2. TESTIMONIALS DATA
══════════════════════════════════════════════ */
const TESTIMONIALS = [
    {
        name: 'Priya Mehta', location: 'Mumbai, Maharashtra', stars: 5,
        text: 'The Celestial Solitaire ring is beyond anything I could have imagined. Every glance at my hand is a reminder of true craftsmanship. Lumière has earned a lifelong customer.',
        initials: 'PM'
    },
    {
        name: 'Ananya Sharma', location: 'New Delhi', stars: 5,
        text: 'I gifted the Lumière Diamond Drop necklace to my mother on her anniversary. She was moved to tears. The packaging, the quality, the weight — everything speaks of genuine luxury.',
        initials: 'AS'
    },
    {
        name: 'Kavitha Reddy', location: 'Hyderabad, Telangana', stars: 5,
        text: 'The Sovereign Gold Cuff is a statement piece. Impeccable finish, perfect weight and the customer service was outstanding. I receive compliments wherever I go.',
        initials: 'KR'
    },
    {
        name: 'Ritika Joshi', location: 'Pune, Maharashtra', stars: 4,
        text: 'Ordered the Golden Jhumka Royale for my sister\'s wedding. The craftsmanship is deeply rooted in tradition yet feels absolutely timeless. Delivered two days early — very impressed.',
        initials: 'RJ'
    },
    {
        name: 'Sneha Nair', location: 'Kochi, Kerala', stars: 5,
        text: 'The Diamond Tennis Bracelet gleams beautifully in every light. Every stone sits perfectly aligned. This is what a real luxury purchase feels like — completely worth every rupee.',
        initials: 'SN'
    },
];

/* ══════════════════════════════════════════════
   3. CART STATE
══════════════════════════════════════════════ */
let cart = [];

function saveCart() {
    try { localStorage.setItem('lumiere_cart', JSON.stringify(cart)); } catch (e) { }
}

function loadCart() {
    try {
        const saved = localStorage.getItem('lumiere_cart');
        cart = saved ? JSON.parse(saved) : [];
    } catch (e) { cart = []; }
}

function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    if (!product) return;
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ id, name: product.name, price: product.price, emoji: product.emoji, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`◆ ${product.name} added to cart`);
    highlightCartBtn();
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    saveCart();
    updateCartUI();
}

function updateQuantity(id, change) {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    item.qty += change;
    if (item.qty <= 0) {
        removeFromCart(id);
        return;
    }
    saveCart();
    updateCartUI();
}

function calculateTotal() {
    return cart.reduce((sum, c) => sum + c.price * c.qty, 0);
}

function formatPrice(n) {
    return '₹' + n.toLocaleString('en-IN');
}

/* ── Cart UI ────────────────────────────────── */
function updateCartUI() {
    const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) {
        countEl.textContent = totalItems;
        countEl.classList.toggle('visible', totalItems > 0);
    }
    renderCartItems();
    updateCartTotal();
}

function renderCartItems() {
    const list = document.getElementById('cart-items-list');
    const empty = document.getElementById('cart-empty');
    const footer = document.getElementById('cart-footer');
    if (!list) return;

    if (cart.length === 0) {
        list.innerHTML = '';
        empty && empty.classList.remove('hidden');
        footer && footer.classList.add('hidden');
        return;
    }
    empty && empty.classList.add('hidden');
    footer && footer.classList.remove('hidden');

    list.innerHTML = cart.map(item => `
    <li class="cart-item" data-id="${item.id}">
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-details">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-controls">
          <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" aria-label="Remove ${item.name}">×</button>
    </li>
  `).join('');
}

function updateCartTotal() {
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = formatPrice(calculateTotal());
}

function highlightCartBtn() {
    const btn = document.getElementById('cart-toggle-btn');
    if (!btn) return;
    btn.style.transform = 'scale(1.2)';
    btn.style.color = 'var(--gold)';
    setTimeout(() => { btn.style.transform = ''; btn.style.color = ''; }, 350);
}

/* ── Cart Drawer ────────────────────────────── */
function openCart() {
    document.getElementById('cart-drawer').classList.add('open');
    document.getElementById('cart-overlay').classList.add('open');
    document.getElementById('cart-drawer').setAttribute('aria-hidden', 'false');
    document.getElementById('cart-toggle-btn').setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
}
function closeCart() {
    document.getElementById('cart-drawer').classList.remove('open');
    document.getElementById('cart-overlay').classList.remove('open');
    document.getElementById('cart-drawer').setAttribute('aria-hidden', 'true');
    document.getElementById('cart-toggle-btn').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
}

/* ══════════════════════════════════════════════
   4. PRODUCT RENDERING
══════════════════════════════════════════════ */
function renderStars(count) {
    return Array.from({ length: 5 }, (_, i) =>
        `<span class="star${i < count ? ' filled' : ''}">★</span>`
    ).join('');
}

function renderProducts(filter = 'All') {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    const filtered = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);
    grid.innerHTML = filtered.map((p, idx) => `
    <article class="product-card reveal" role="listitem" style="animation-delay:${idx * 0.07}s">
      <div class="product-img-wrap">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist" onclick="toggleWishlist(this)" aria-label="Add to wishlist">♡</button>
        <div class="product-img-emoji">${p.emoji}</div>
      </div>
      <div class="product-info">
        <p class="product-category">${p.category}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-subtitle">${p.subtitle}</p>
        <div class="product-stars">${renderStars(p.stars)}</div>
        <div class="product-footer">
          <div>
            <span class="product-price-old">${formatPrice(p.oldPrice)}</span>
            <span class="product-price">${formatPrice(p.price)}</span>
          </div>
          <button class="add-to-cart-btn ripple" onclick="handleAddToCart(this, ${p.id})" aria-label="Add ${p.name} to cart">
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  `).join('');
    addTiltListeners();
}

function handleAddToCart(btn, id) {
    addToCart(id);
    btn.textContent = '✓ Added';
    btn.classList.add('added');
    setTimeout(() => {
        btn.textContent = 'Add to Cart';
        btn.classList.remove('added');
    }, 1400);
}

function toggleWishlist(btn) {
    btn.classList.toggle('liked');
    btn.textContent = btn.classList.contains('liked') ? '♥' : '♡';
}

/* ══════════════════════════════════════════════
   5. FILTERS
══════════════════════════════════════════════ */
function initFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            btns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });

    // Collection cards also filter
    document.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.dataset.category;
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                const target = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
                if (target) target.classList.add('active');
                renderProducts(cat);
            }, 600);
        });
        card.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') card.click();
        });
    });
}

/* ══════════════════════════════════════════════
   6. TESTIMONIALS SLIDER
══════════════════════════════════════════════ */
let testiIndex = 0;
let testiTimer = null;

function renderTestimonials() {
    const slider = document.getElementById('testimonials-slider');
    const dots = document.getElementById('slider-dots');
    if (!slider || !dots) return;

    slider.innerHTML = TESTIMONIALS.map((t, i) => `
    <div class="testimonial-slide${i === 0 ? ' active' : ''}" id="testi-${i}" role="tabpanel">
      <div class="testimonial-card">
        <div class="testi-stars">${'★'.repeat(t.stars)}</div>
        <p class="testi-text">${t.text}</p>
        <div class="testi-author">
          <div class="testi-avatar">${t.initials}</div>
          <div>
            <p class="testi-name">${t.name}</p>
            <p class="testi-location">${t.location}</p>
          </div>
        </div>
      </div>
    </div>
  `).join('');

    dots.innerHTML = TESTIMONIALS.map((_, i) =>
        `<button class="slider-dot${i === 0 ? ' active' : ''}" data-index="${i}" role="tab" aria-label="Testimonial ${i + 1}"></button>`
    ).join('');

    dots.querySelectorAll('.slider-dot').forEach(dot => {
        dot.addEventListener('click', () => goToTesti(+dot.dataset.index));
    });
}

function goToTesti(idx) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dot');
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    testiIndex = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    slides[testiIndex] && slides[testiIndex].classList.add('active');
    dots[testiIndex] && dots[testiIndex].classList.add('active');
}

function startAutoSlide() {
    clearInterval(testiTimer);
    testiTimer = setInterval(() => goToTesti(testiIndex + 1), 5000);
}

function initSlider() {
    renderTestimonials();
    document.getElementById('testi-prev')?.addEventListener('click', () => {
        goToTesti(testiIndex - 1);
        startAutoSlide();
    });
    document.getElementById('testi-next')?.addEventListener('click', () => {
        goToTesti(testiIndex + 1);
        startAutoSlide();
    });
    startAutoSlide();

    // Touch / swipe support
    const wrapper = document.getElementById('testimonials-slider');
    if (!wrapper) return;
    let startX = 0;
    wrapper.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    wrapper.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) {
            goToTesti(dx < 0 ? testiIndex + 1 : testiIndex - 1);
            startAutoSlide();
        }
    });
}

/* ══════════════════════════════════════════════
   7. NAVBAR BEHAVIOR
══════════════════════════════════════════════ */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });

    hamburger?.addEventListener('click', () => {
        const open = mobileMenu.classList.toggle('open');
        hamburger.classList.toggle('active', open);
        hamburger.setAttribute('aria-expanded', String(open));
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            hamburger.classList.remove('active');
            hamburger.setAttribute('aria-expanded', 'false');
        });
    });
}

/* ══════════════════════════════════════════════
   8. SCROLL REVEAL (IntersectionObserver)
══════════════════════════════════════════════ */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal-up, .reveal-fade, .reveal-left, .reveal-right')
        .forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════
   9. STATS COUNTER ANIMATION
══════════════════════════════════════════════ */
function animateCounter(el, target, duration = 1800) {
    const start = performance.now();
    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString('en-IN');
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target.toLocaleString('en-IN');
    };
    requestAnimationFrame(update);
}

function initCounters() {
    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                animateCounter(el, +el.dataset.target);
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number').forEach(el => counterObserver.observe(el));
}

/* ══════════════════════════════════════════════
   10. SCROLL PROGRESS BAR
══════════════════════════════════════════════ */
function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        bar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : '0%';
    }, { passive: true });
}

/* ══════════════════════════════════════════════
   11. PARALLAX HERO
══════════════════════════════════════════════ */
function initHeroParallax() {
    const bg = document.getElementById('hero-bg');
    const content = document.getElementById('hero-content');
    if (!bg) return;

    window.addEventListener('scroll', () => {
        const sy = window.scrollY;
        if (sy < window.innerHeight) {
            bg.style.transform = `translateY(${sy * 0.4}px)`;
            if (content) content.style.transform = `translateY(${sy * 0.2}px)`;
        }
    }, { passive: true });
}

/* ══════════════════════════════════════════════
   12. 3D CARD TILT
══════════════════════════════════════════════ */
function addTiltListeners() {
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            const rotX = -dy * 8;
            const rotY = dx * 8;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.03)`;
            card.style.boxShadow = `${-dx * 10}px ${-dy * 10}px 40px rgba(201,164,76,0.15), 0 20px 60px rgba(0,0,0,0.5)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.boxShadow = '';
        });
    });
}

function initCollectionTilt() {
    document.querySelectorAll('.collection-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / (rect.width / 2);
            const dy = (e.clientY - cy) / (rect.height / 2);
            card.style.transform = `perspective(800px) rotateX(${-dy * 6}deg) rotateY(${dx * 6}deg) scale(1.02)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
}

/* ══════════════════════════════════════════════
   13. HERO PARTICLES
══════════════════════════════════════════════ */
function initParticles() {
    const container = document.getElementById('hero-particles');
    if (!container) return;
    const count = 30;
    for (let i = 0; i < count; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      --dur: ${Math.random() * 6 + 6}s;
      --delay: ${Math.random() * 4}s;
      opacity: ${Math.random() * 0.5 + 0.1};
    `;
        container.appendChild(p);
    }
}

/* ══════════════════════════════════════════════
   14. CUSTOM CURSOR
══════════════════════════════════════════════ */
function initCursor() {
    let cx = -100, cy = -100;
    let lx = -100, ly = -100;
    let raf;

    document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; });
    document.addEventListener('mouseleave', () => { cx = -100; cy = -100; });

    const lerp = (a, b, t) => a + (b - a) * t;

    function animate() {
        lx = lerp(lx, cx, 0.18);
        ly = lerp(ly, cy, 0.18);
        document.documentElement.style.setProperty('--cx', `${cx}px`);
        document.documentElement.style.setProperty('--cy', `${cy}px`);

        // After element styled in CSS, update trailing cursor
        const trail = document.querySelector('body::after');
        document.body.style.setProperty('--lx', `${lx}px`);
        document.body.style.setProperty('--ly', `${ly}px`);
        raf = requestAnimationFrame(animate);
    }
    animate();

    // Scale on hover
    const hoverEls = 'a, button, [role="button"], .filter-btn, .collection-card, .product-wishlist';
    document.querySelectorAll(hoverEls).forEach(el => {
        el.addEventListener('mouseenter', () => document.documentElement.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.documentElement.classList.remove('cursor-hover'));
    });
}

/* ══════════════════════════════════════════════
   15. RIPPLE EFFECT
══════════════════════════════════════════════ */
function initRipples() {
    document.addEventListener('click', e => {
        const btn = e.target.closest('.ripple');
        if (!btn) return;
        const wave = document.createElement('span');
        wave.className = 'ripple-wave';
        const rect = btn.getBoundingClientRect();
        wave.style.left = `${e.clientX - rect.left}px`;
        wave.style.top = `${e.clientY - rect.top}px`;
        btn.appendChild(wave);
        wave.addEventListener('animationend', () => wave.remove());
    });
}

/* ══════════════════════════════════════════════
   16. TOAST NOTIFICATION
══════════════════════════════════════════════ */
let toastTimer;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.innerHTML = `<span class="toast-gem">◆</span> ${message}`;
    toast.classList.add('show');
    toast.setAttribute('aria-hidden', 'false');
    toastTimer = setTimeout(() => {
        toast.classList.remove('show');
        toast.setAttribute('aria-hidden', 'true');
    }, 2800);
}

/* ══════════════════════════════════════════════
   17. BACK TO TOP
══════════════════════════════════════════════ */
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* ══════════════════════════════════════════════
   18. HERO CONTENT REVEAL
══════════════════════════════════════════════ */
function revealHero() {
    const preTitles = document.querySelectorAll('.hero-pre-title');
    const titles = document.querySelectorAll('.hero-title');
    const taglines = document.querySelectorAll('.hero-tagline');
    const ctaGroups = document.querySelectorAll('.hero-cta-group');

    const animate = (els, delay) => {
        els.forEach(el => {
            setTimeout(() => {
                el.style.transition = 'opacity 0.9s cubic-bezier(0.4,0,0.2,1), transform 0.9s cubic-bezier(0.4,0,0.2,1)';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, delay);
        });
    };

    // Initial states set by CSS (opacity:0, transforms)
    preTitles.forEach(el => el.style.transform = 'translateY(20px)');
    titles.forEach(el => el.style.transform = 'translateY(40px)');
    taglines.forEach(el => el.style.transform = 'translateY(30px)');
    ctaGroups.forEach(el => el.style.transform = 'translateY(25px)');

    animate(preTitles, 200);
    animate(titles, 500);
    animate(taglines, 800);
    animate(ctaGroups, 1100);
}

/* ══════════════════════════════════════════════
   19. LOADING SCREEN
══════════════════════════════════════════════ */
function initLoading() {
    const screen = document.getElementById('loading-screen');
    const bar = document.getElementById('loader-bar');
    if (!screen || !bar) { revealHero(); return; }

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 18 + 4;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            bar.style.width = '100%';
            setTimeout(() => {
                screen.classList.add('hidden');
                document.body.style.overflow = '';
                revealHero();
                initScrollReveal();
                initCounters();
            }, 600);
        } else {
            bar.style.width = progress + '%';
        }
    }, 80);

    document.body.style.overflow = 'hidden';
}

/* ══════════════════════════════════════════════
   20. SMOOTH SECTION SCROLL LINKS
══════════════════════════════════════════════ */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 80;
            const top = target.getBoundingClientRect().top + window.scrollY - navH;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });
}

/* ══════════════════════════════════════════════
   21. 3D SCROLL DEPTH EFFECT
══════════════════════════════════════════════ */
function init3DScroll() {
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;
            if (rect.top < vh && rect.bottom > 0) {
                const progress = 1 - (rect.top / vh);
                const clampedP = Math.max(0, Math.min(1, progress));
                // Subtle Z depth on section enter
                section.style.transform = `perspective(1200px) rotateX(${(0.5 - clampedP) * 1.5}deg)`;
            }
        });
    }, { passive: true });
}

/* ══════════════════════════════════════════════
   22. CHECKOUT BUTTON
══════════════════════════════════════════════ */
function initCheckout() {
    const btn = document.getElementById('checkout-btn');
    if (!btn) return;
    btn.addEventListener('click', () => {
        if (cart.length === 0) {
            showToast('◆ Your cart is empty');
            return;
        }
        showToast(`◆ Order placed! Total: ${formatPrice(calculateTotal())}`);
        cart = [];
        saveCart();
        updateCartUI();
        setTimeout(closeCart, 1500);
    });
}

/* ══════════════════════════════════════════════
   23. CART SHOP LINK (close cart on click)
══════════════════════════════════════════════ */
function initCartShopLink() {
    const link = document.getElementById('cart-shop-link');
    link?.addEventListener('click', closeCart);
}

/* ══════════════════════════════════════════════
   24. KEYBOARD ACCESSIBILITY
══════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeCart();
});

/* ══════════════════════════════════════════════
   INIT — DOMContentLoaded
══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    // Cart
    loadCart();
    updateCartUI();

    // Cart toggle
    document.getElementById('cart-toggle-btn')?.addEventListener('click', openCart);
    document.getElementById('cart-close-btn')?.addEventListener('click', closeCart);
    document.getElementById('cart-overlay')?.addEventListener('click', closeCart);

    // Render core content
    renderProducts('All');
    initFilters();
    initSlider();
    initCounters();

    // UI interactions
    initNavbar();
    initSmoothScroll();
    initRipples();
    initBackToTop();
    initScrollProgress();
    initCheckout();
    initCartShopLink();

    // Visual effects
    initParticles();
    initHeroParallax();
    initCursor();
    initCollectionTilt();
    init3DScroll();

    // Loading screen kicks off hero reveal and scroll reveal
    initLoading();
});