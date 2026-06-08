'use strict';

/* ============================================================
   PRODUCT DATA — 20 products with real Unsplash images
============================================================ */
const PRODUCTS = [
  { id:1, name:'Sony WH-1000XM5 Headphones', cat:'electronics', img:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80', price:24999, orig:34999, rating:4.8, reviews:312, badge:'hot', desc:'Industry-leading noise cancellation with 30hr battery. Crystal clear audio for music lovers.' },
  { id:2, name:'Apple Smartwatch Series 9', cat:'accessories', img:'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80', price:41999, orig:52999, rating:4.9, reviews:187, badge:'new', desc:'Stay connected, track your fitness, and look great with the most advanced Apple Watch ever.' },
  { id:3, name:'Nike Air Max 270 Sneakers', cat:'footwear', img:'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80', price:8999, orig:12999, rating:4.7, reviews:423, badge:'sale', desc:'Iconic Air Max cushioning with a lifestyle-ready design. Engineered for everyday comfort.' },
  { id:4, name:'Premium Leather Jacket', cat:'clothing', img:'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80', price:5999, orig:9999, rating:4.5, reviews:98, badge:'sale', desc:'Genuine leather biker jacket with quilted lining. Classic style that never goes out of fashion.' },
  { id:5, name:'Samsung 4K QLED Monitor', cat:'electronics', img:'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80', price:32999, orig:44999, rating:4.6, reviews:156, badge:'new', desc:'32-inch 4K QLED display with 144Hz refresh rate. Perfect for work and gaming.' },
  { id:6, name:'Adidas Ultraboost 22', cat:'footwear', img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80', price:11999, orig:15999, rating:4.8, reviews:289, badge:'hot', desc:'Boost midsole returns energy with every stride. The ultimate running shoe for long distances.' },
  { id:7, name:'Levi\'s 511 Slim Jeans', cat:'clothing', img:'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80', price:2999, orig:4499, rating:4.3, reviews:534, badge:null, desc:'Classic slim fit denim with stretch comfort. The perfect everyday jeans for any occasion.' },
  { id:8, name:'JBL Charge 5 Bluetooth Speaker', cat:'electronics', img:'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80', price:11999, orig:16999, rating:4.6, reviews:201, badge:'sale', desc:'Waterproof portable speaker with 20hr playtime. Powerful bass that fills any room.' },
  { id:9, name:'Ray-Ban Aviator Sunglasses', cat:'accessories', img:'https://images.unsplash.com/photo-1473496169904-658ba7574b0d?w=500&q=80', price:7499, orig:9999, rating:4.7, reviews:342, badge:null, desc:'Iconic aviator frame with polarized lenses. Timeless style with 100% UV protection.' },
  { id:10, name:'Sports Running Shoes', cat:'sports', img:'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&q=80', price:4999, orig:7999, rating:4.4, reviews:178, badge:'sale', desc:'Lightweight mesh upper with responsive cushioning. Built for speed on the track or trail.' },
  { id:11, name:'Canon EOS M50 Camera', cat:'electronics', img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500&q=80', price:52999, orig:64999, rating:4.7, reviews:94, badge:'new', desc:'24MP mirrorless camera with 4K video. Perfect for content creators and photography enthusiasts.' },
  { id:12, name:'Protein Whey Powder 2kg', cat:'sports', img:'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80', price:2499, orig:3499, rating:4.5, reviews:267, badge:'hot', desc:'Premium whey protein with 25g protein per serving. Supports muscle growth and recovery.' },
  { id:13, name:'Luxury Leather Handbag', cat:'accessories', img:'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&q=80', price:4999, orig:7999, rating:4.6, reviews:145, badge:null, desc:'Italian genuine leather handbag with gold hardware. Spacious design for the modern woman.' },
  { id:14, name:'Formal Oxford Dress Shirt', cat:'clothing', img:'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=500&q=80', price:1799, orig:2799, rating:4.2, reviews:312, badge:null, desc:'100% cotton Oxford weave shirt. Crisp, professional, and comfortable for office or events.' },
  { id:15, name:'boAt Rockerz 450 Wireless', cat:'electronics', img:'https://images.unsplash.com/photo-1600086827875-a63b01f1335c?w=500&q=80', price:1999, orig:3999, rating:4.3, reviews:891, badge:'sale', desc:'15hr playtime with deep bass. Foldable design for easy portability on the go.' },
  { id:16, name:'Yoga Mat Premium Non-Slip', cat:'sports', img:'https://images.unsplash.com/photo-1601925228403-4f94cdba5e32?w=500&q=80', price:899, orig:1499, rating:4.4, reviews:423, badge:null, desc:'6mm thick eco-friendly TPE mat. Non-slip surface for yoga, pilates and home workouts.' },
  { id:17, name:'Fossil Gen 6 Smartwatch', cat:'accessories', img:'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80', price:18999, orig:25999, rating:4.5, reviews:132, badge:'new', desc:'Wear OS smartwatch with health tracking and Google Assistant built in.' },
  { id:18, name:'Chelsea Boots', cat:'footwear', img:'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80', price:3499, orig:5499, rating:4.4, reviews:198, badge:null, desc:'Classic Chelsea boots in genuine leather. Sleek silhouette that pairs with anything.' },
  { id:19, name:'Graphic Print Hoodie', cat:'clothing', img:'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=500&q=80', price:1299, orig:1999, rating:4.1, reviews:567, badge:'hot', desc:'Heavyweight fleece hoodie with bold graphic print. Cozy, stylish and street-ready.' },
  { id:20, name:'MacBook Pro M3 Sleeve', cat:'accessories', img:'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=500&q=80', price:1299, orig:1999, rating:4.3, reviews:234, badge:null, desc:'Slim felt sleeve with extra pockets. Protects your laptop in style on every commute.' }
];

/* Flash deals (subset with extra discount) */
const DEALS = [
  { ...PRODUCTS[0], dealPrice: 19999, sold: 72 },
  { ...PRODUCTS[2], dealPrice: 6999, sold: 85 },
  { ...PRODUCTS[7], dealPrice: 8999, sold: 60 },
  { ...PRODUCTS[10], dealPrice: 44999, sold: 40 }
];

/* ── STATE ── */
let cart = JSON.parse(localStorage.getItem('nx_cart') || '[]');
let wishlist = JSON.parse(localStorage.getItem('nx_wish') || '[]');
let activeFilter = 'all';
let activeSort = 'default';
let searchQ = '';
let couponApplied = false;

/* ── SAVE ── */
const saveCart = () => localStorage.setItem('nx_cart', JSON.stringify(cart));
const saveWish = () => localStorage.setItem('nx_wish', JSON.stringify(wishlist));

/* ── FORMAT PRICE ── */
const fmt = n => '₹' + n.toLocaleString('en-IN');

/* ── STARS ── */
function stars(r) {
  const f = Math.floor(r), h = r % 1 >= 0.5 ? 1 : 0, e = 5 - f - h;
  return '<i class="fas fa-star"></i>'.repeat(f) +
    (h ? '<i class="fas fa-star-half-alt"></i>' : '') +
    '<i class="far fa-star"></i>'.repeat(e);
}

/* ── DISCOUNT % ── */
const disc = (p, o) => Math.round((1 - p / o) * 100);

/* ── TOAST ── */
function toast(msg, type = 'success') {
  const icons = { success: 'check-circle', error: 'times-circle', info: 'info-circle' };
  const t = document.createElement('div');
  t.className = `toast toast-${type}`;
  t.innerHTML = `<i class="fas fa-${icons[type]}"></i> ${msg}`;
  document.getElementById('toasts').appendChild(t);
  setTimeout(() => { t.classList.add('removing'); setTimeout(() => t.remove(), 300); }, 2800);
}

/* ============================================================
   ANNOUNCEMENT BAR
============================================================ */
document.getElementById('ann-close').addEventListener('click', () => {
  document.getElementById('ann-bar').style.display = 'none';
});

/* ============================================================
   HAMBURGER
============================================================ */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

/* ============================================================
   HERO SLIDER
============================================================ */
const slides = document.querySelectorAll('.slide');
const dotsWrap = document.getElementById('slide-dots');
let current = 0, sliderTimer;

slides.forEach((_, i) => {
  const d = document.createElement('span');
  d.className = 'sdot' + (i === 0 ? ' active' : '');
  d.addEventListener('click', () => goSlide(i));
  dotsWrap.appendChild(d);
});

function goSlide(n) {
  slides[current].classList.remove('active');
  dotsWrap.children[current].classList.remove('active');
  current = (n + slides.length) % slides.length;
  slides[current].classList.add('active');
  dotsWrap.children[current].classList.add('active');
}

function startSlider() {
  clearInterval(sliderTimer);
  sliderTimer = setInterval(() => goSlide(current + 1), 5000);
}

document.getElementById('prev-btn').addEventListener('click', () => { goSlide(current - 1); startSlider(); });
document.getElementById('next-btn').addEventListener('click', () => { goSlide(current + 1); startSlider(); });
startSlider();

/* ============================================================
   COUNTDOWN TIMER
============================================================ */
function startCountdown() {
  const end = Date.now() + 6 * 3600 * 1000 + 30 * 60 * 1000;
  function tick() {
    const diff = Math.max(0, end - Date.now());
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-h').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-m').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-s').textContent = String(s).padStart(2, '0');
  }
  tick();
  setInterval(tick, 1000);
}
startCountdown();

/* ============================================================
   CATEGORY CARDS → FILTER
============================================================ */
document.querySelectorAll('.cat-shop-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cat = btn.closest('.cat-card').dataset.cat;
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => applyFilter(cat), 600);
  });
});

/* ============================================================
   DEALS
============================================================ */
function renderDeals() {
  const grid = document.getElementById('deals-row');
  grid.innerHTML = DEALS.map(d => `
    <div class="deal-card fade-up">
      <div class="dc-img">
        <img src="${d.img}" alt="${d.name}" loading="lazy" />
        <span class="dc-badge">${disc(d.dealPrice, d.orig)}% OFF</span>
      </div>
      <div class="dc-body">
        <div class="dc-name">${d.name}</div>
        <div class="dc-price-row">
          <span class="dc-price">${fmt(d.dealPrice)}</span>
          <span class="dc-orig">${fmt(d.orig)}</span>
          <span class="dc-off">Save ${fmt(d.orig - d.dealPrice)}</span>
        </div>
        <div class="dc-progress"><div class="dc-progress-fill" style="width:${d.sold}%"></div></div>
        <div class="dc-stock">${d.sold}% sold — hurry up!</div>
        <button class="dc-btn" onclick="addToCart(${d.id}, this)">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
  observeFadeUp();
}

/* ============================================================
   PRODUCTS
============================================================ */
function getFiltered() {
  let list = [...PRODUCTS];
  if (activeFilter !== 'all') list = list.filter(p => p.cat === activeFilter);
  if (searchQ) {
    const q = searchQ.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.cat.includes(q) || p.desc.toLowerCase().includes(q));
  }
  switch (activeSort) {
    case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
  }
  return list;
}

function renderProducts() {
  const list = getFiltered();
  const grid = document.getElementById('products-grid');
  const noRes = document.getElementById('no-results');
  const cnt = document.getElementById('result-count');

  grid.innerHTML = '';
  if (!list.length) {
    noRes.classList.remove('hidden');
    cnt.textContent = 'No products found';
    return;
  }
  noRes.classList.add('hidden');
  cnt.textContent = `Showing ${list.length} product${list.length !== 1 ? 's' : ''}`;

  list.forEach(p => {
    const inCart = cart.some(c => c.id === p.id);
    const inWish = wishlist.includes(p.id);
    const d = p.orig ? disc(p.price, p.orig) : 0;

    const card = document.createElement('div');
    card.className = 'p-card fade-up';
    card.innerHTML = `
      <div class="p-img-wrap">
        <img src="${p.img}" alt="${p.name}" loading="lazy" />
        ${p.badge ? `<span class="p-badge b-${p.badge}">${p.badge}</span>` : ''}
        <button class="p-wish ${inWish ? 'wished' : ''}" data-id="${p.id}" title="Wishlist">
          <i class="${inWish ? 'fas' : 'far'} fa-heart"></i>
        </button>
      </div>
      <div class="p-body">
        <div class="p-cat">${p.cat}</div>
        <div class="p-name">${p.name}</div>
        <div class="p-desc">${p.desc.slice(0, 75)}...</div>
        <div class="p-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rev">(${p.reviews})</span>
        </div>
        <div class="p-price-row">
          <span class="p-price">${fmt(p.price)}</span>
          ${p.orig ? `<span class="p-orig">${fmt(p.orig)}</span><span class="p-off">${d}% off</span>` : ''}
        </div>
        <div class="p-actions">
          <button class="btn-atc ${inCart ? 'added' : ''}" data-id="${p.id}">
            <i class="fas fa-${inCart ? 'check' : 'cart-plus'}"></i>
            ${inCart ? 'Added' : 'Add to Cart'}
          </button>
          <button class="btn-qv" data-id="${p.id}" title="Quick View">
            <i class="fas fa-eye"></i>
          </button>
        </div>
      </div>`;
    grid.appendChild(card);
  });

  // events
  grid.querySelectorAll('.btn-atc').forEach(b => b.addEventListener('click', () => addToCart(parseInt(b.dataset.id), b)));
  grid.querySelectorAll('.p-wish').forEach(b => b.addEventListener('click', () => toggleWish(parseInt(b.dataset.id), b)));
  grid.querySelectorAll('.btn-qv').forEach(b => b.addEventListener('click', () => openQV(parseInt(b.dataset.id))));
  observeFadeUp();
}

function applyFilter(f) {
  activeFilter = f;
  document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.filter === f));
  renderProducts();
}

window.resetFilters = function () {
  activeFilter = 'all';
  searchQ = '';
  activeSort = 'default';
  document.getElementById('search-input').value = '';
  document.getElementById('sort-sel').value = 'default';
  document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
  renderProducts();
};

/* ── FILTER PILLS ── */
document.querySelectorAll('.pill').forEach(p => p.addEventListener('click', () => applyFilter(p.dataset.filter)));

/* ── SORT ── */
document.getElementById('sort-sel').addEventListener('change', e => { activeSort = e.target.value; renderProducts(); });

/* ── SEARCH ── */
let searchTimer;
document.getElementById('search-input').addEventListener('input', e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { searchQ = e.target.value.trim(); renderProducts(); }, 300);
});

/* ============================================================
   CART
============================================================ */
function addToCart(id, btn) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(c => c.id === id);
  if (existing) { existing.qty++; toast(`${p.name} quantity updated`); }
  else { cart.push({ id, qty: 1 }); toast(`${p.name} added to cart! 🛒`); }
  saveCart();
  updateCartBadge();
  updateCartUI();
  renderProducts();
  if (btn) { btn.classList.add('added'); btn.innerHTML = '<i class="fas fa-check"></i> Added'; }
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  saveCart(); updateCartBadge(); updateCartUI(); renderProducts();
}

function changeQty(id, delta) {
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveCart(); updateCartUI();
}

function clearCart() {
  cart = []; couponApplied = false;
  saveCart(); updateCartBadge(); updateCartUI(); renderProducts();
  toast('Cart cleared', 'info');
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.getElementById('cart-count').textContent = total;
  document.getElementById('cart-top-count').textContent = `${total} item${total !== 1 ? 's' : ''}`;
}

function updateCartUI() {
  const list = document.getElementById('cart-list');
  const bottom = document.getElementById('cart-bottom');
  const empty = document.getElementById('cart-empty');
  list.innerHTML = '';

  if (!cart.length) {
    list.appendChild(empty);
    empty.style.display = '';
    bottom.style.display = 'none';
    return;
  }

  empty.style.display = 'none';
  bottom.style.display = 'block';

  let sub = 0, saved = 0;
  cart.forEach(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return;
    sub += p.price * item.qty;
    if (p.orig) saved += (p.orig - p.price) * item.qty;

    const el = document.createElement('div');
    el.className = 'cart-item';
    el.innerHTML = `
      <div class="ci-thumb"><img src="${p.img}" alt="${p.name}" loading="lazy" /></div>
      <div class="ci-info">
        <div class="ci-name">${p.name}</div>
        <div class="ci-price">${fmt(p.price * item.qty)}</div>
        <div class="ci-controls">
          <button class="qty-btn" data-id="${p.id}" data-d="-1">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" data-id="${p.id}" data-d="1">+</button>
        </div>
      </div>
      <button class="ci-del" data-id="${p.id}" title="Remove"><i class="fas fa-trash-alt"></i></button>`;
    list.appendChild(el);
  });

  list.querySelectorAll('.qty-btn').forEach(b => b.addEventListener('click', () => changeQty(parseInt(b.dataset.id), parseInt(b.dataset.d))));
  list.querySelectorAll('.ci-del').forEach(b => b.addEventListener('click', () => removeFromCart(parseInt(b.dataset.id))));

  const discount = couponApplied ? Math.round(sub * 0.1) : saved;
  const delivery = sub > 999 ? 0 : 99;
  const total = sub - (couponApplied ? Math.round(sub * 0.1) : 0) + delivery;

  document.getElementById('ct-sub').textContent = fmt(sub + (couponApplied ? 0 : saved));
  document.getElementById('ct-disc').textContent = `−${fmt(couponApplied ? Math.round(sub * 0.1) : saved)}`;
  document.getElementById('ct-del').textContent = delivery === 0 ? 'FREE' : fmt(delivery);
  document.getElementById('ct-total').textContent = fmt(total);
  document.getElementById('co-review-total') && (document.getElementById('co-review-total').textContent = fmt(total));
}

/* COUPON */
document.getElementById('coupon-btn').addEventListener('click', () => {
  const val = document.getElementById('coupon-inp').value.trim().toUpperCase();
  if (val === 'SAVE10') {
    couponApplied = true;
    toast('Coupon SAVE10 applied! 10% off 🎉');
    updateCartUI();
  } else {
    toast('Invalid coupon code', 'error');
  }
});

/* OPEN/CLOSE CART */
function openCart() {
  document.getElementById('cart-sidebar').classList.add('open');
  document.getElementById('backdrop').classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('backdrop').classList.remove('on');
  document.body.style.overflow = '';
}
document.getElementById('cart-open-btn').addEventListener('click', openCart);
document.getElementById('cart-close-btn').addEventListener('click', closeCart);
document.getElementById('backdrop').addEventListener('click', closeCart);
document.getElementById('clear-cart-btn').addEventListener('click', () => { if (confirm('Clear cart?')) clearCart(); });

/* ============================================================
   WISHLIST
============================================================ */
function toggleWish(id, btn) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    if (btn) { btn.classList.remove('wished'); btn.querySelector('i').className = 'far fa-heart'; }
    toast(`${p.name} removed from wishlist`, 'info');
  } else {
    wishlist.push(id);
    if (btn) { btn.classList.add('wished'); btn.querySelector('i').className = 'fas fa-heart'; }
    toast(`${p.name} added to wishlist ❤️`);
  }
  saveWish();
  document.getElementById('wishlist-count').textContent = wishlist.length;
}
document.getElementById('wishlist-btn').addEventListener('click', () => {
  toast(`You have ${wishlist.length} item${wishlist.length !== 1 ? 's' : ''} in your wishlist ❤️`, 'info');
});

/* ============================================================
   QUICK VIEW MODAL
============================================================ */
function openQV(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const d = p.orig ? disc(p.price, p.orig) : 0;
  const inCart = cart.some(c => c.id === id);

  document.getElementById('qv-body').innerHTML = `
    <div class="qv-inner">
      <div class="qv-img"><img src="${p.img}" alt="${p.name}" /></div>
      <div class="qv-details">
        <div class="qv-cat">${p.cat}</div>
        <div class="qv-name">${p.name}</div>
        <div class="p-rating" style="margin-bottom:.75rem">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rev">(${p.reviews} reviews)</span>
        </div>
        <div class="qv-desc">${p.desc}</div>
        <div class="qv-price-row">
          <span class="qv-price">${fmt(p.price)}</span>
          ${p.orig ? `<span class="qv-orig">${fmt(p.orig)}</span><span class="qv-save">Save ${d}%</span>` : ''}
        </div>
        <button class="qv-btn ${inCart ? 'added' : ''}" onclick="addToCart(${id}); this.innerHTML='<i class=\\'fas fa-check\\'></i> Added'; this.classList.add(\\'added\\');">
          <i class="fas fa-${inCart ? 'check' : 'cart-plus'}"></i> ${inCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>`;

  document.getElementById('qv-modal-wrap').classList.add('open');
  document.body.style.overflow = 'hidden';
}
document.getElementById('qv-close').addEventListener('click', () => { document.getElementById('qv-modal-wrap').classList.remove('open'); document.body.style.overflow = ''; });
document.getElementById('qv-modal-wrap').addEventListener('click', e => { if (e.target === e.currentTarget) { document.getElementById('qv-modal-wrap').classList.remove('open'); document.body.style.overflow = ''; } });

/* ============================================================
   CHECKOUT
============================================================ */
document.getElementById('checkout-open-btn').addEventListener('click', () => {
  if (!cart.length) { toast('Your cart is empty!', 'error'); return; }
  closeCart();
  renderReview();
  document.getElementById('co-modal-wrap').classList.add('open');
  document.body.style.overflow = 'hidden';
});

function renderReview() {
  const list = document.getElementById('co-review-list');
  let total = 0;
  list.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    total += p.price * item.qty;
    return `<div class="co-review-item">
      <img src="${p.img}" alt="${p.name}" />
      <div style="flex:1">
        <div class="ri-name">${p.name} ×${item.qty}</div>
        <div class="ri-price">${fmt(p.price * item.qty)}</div>
      </div>
    </div>`;
  }).join('');
  document.getElementById('co-review-total').textContent = fmt(total);
}

window.coStep = function (n) {
  // Validate step 1
  if (n > 1) {
    const fn = document.getElementById('co-fn').value.trim();
    const em = document.getElementById('co-em').value.trim();
    const ph = document.getElementById('co-ph').value.trim();
    const ad = document.getElementById('co-ad').value.trim();
    let ok = true;
    [['co-fn','err-co-fn','Name required'],['co-ad','err-co-ad','Address required']].forEach(([id, err, msg]) => {
      const el = document.getElementById(id); const errEl = document.getElementById(err);
      if (!el.value.trim()) { el.classList.add('err'); errEl.textContent = msg; ok = false; }
      else { el.classList.remove('err'); errEl.textContent = ''; }
    });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { document.getElementById('co-em').classList.add('err'); document.getElementById('err-co-em').textContent = 'Valid email required'; ok = false; }
    else { document.getElementById('co-em').classList.remove('err'); document.getElementById('err-co-em').textContent = ''; }
    if (!/^[6-9]\d{9}$/.test(ph.replace(/\s/g, ''))) { document.getElementById('co-ph').classList.add('err'); document.getElementById('err-co-ph').textContent = 'Valid 10-digit number'; ok = false; }
    else { document.getElementById('co-ph').classList.remove('err'); document.getElementById('err-co-ph').textContent = ''; }
    if (!ok && n === 2) return;
  }

  document.querySelectorAll('.co-step').forEach((s, i) => s.classList.toggle('active', i < n));
  document.querySelectorAll('.co-content').forEach((c, i) => c.classList.toggle('active', i === n - 1));

  // Show/hide UPI field
  if (n === 2) {
    const updateUPI = () => document.getElementById('upi-row').style.display = document.querySelector('input[name=pay]:checked').value === 'upi' ? 'block' : 'none';
    document.querySelectorAll('input[name=pay]').forEach(r => r.addEventListener('change', updateUPI));
    updateUPI();
  }
};

document.getElementById('place-order-btn').addEventListener('click', () => {
  const name = document.getElementById('co-fn').value.trim();
  const orderId = '#NX' + Math.floor(10000 + Math.random() * 90000);
  document.getElementById('co-modal-wrap').classList.remove('open');
  document.getElementById('succ-modal-wrap').classList.add('open');
  document.getElementById('succ-order-id').textContent = orderId;
  document.getElementById('succ-msg').textContent = `Thank you${name ? ', ' + name : ''}! Your order has been confirmed.`;
  clearCart();
  coStep(1);
  document.getElementById('co-fn').value = '';
  document.getElementById('co-ln').value = '';
  document.getElementById('co-em').value = '';
  document.getElementById('co-ph').value = '';
  document.getElementById('co-ad').value = '';
});

document.getElementById('co-close').addEventListener('click', () => { document.getElementById('co-modal-wrap').classList.remove('open'); document.body.style.overflow = ''; });
document.getElementById('co-modal-wrap').addEventListener('click', e => { if (e.target === e.currentTarget) { document.getElementById('co-modal-wrap').classList.remove('open'); document.body.style.overflow = ''; } });

/* ── SUCCESS ── */
document.getElementById('succ-close').addEventListener('click', () => { document.getElementById('succ-modal-wrap').classList.remove('open'); document.body.style.overflow = ''; });

/* ============================================================
   CONTACT FORM
============================================================ */
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  let ok = true;
  const name = document.getElementById('ct-name').value.trim();
  const email = document.getElementById('ct-email').value.trim();
  const msg = document.getElementById('ct-msg').value.trim();
  if (!name) { document.getElementById('ct-name').classList.add('err'); document.getElementById('err-ct-name').textContent = 'Name required'; ok = false; } else { document.getElementById('ct-name').classList.remove('err'); document.getElementById('err-ct-name').textContent = ''; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { document.getElementById('ct-email').classList.add('err'); document.getElementById('err-ct-email').textContent = 'Valid email required'; ok = false; } else { document.getElementById('ct-email').classList.remove('err'); document.getElementById('err-ct-email').textContent = ''; }
  if (!msg) { document.getElementById('ct-msg').classList.add('err'); document.getElementById('err-ct-msg').textContent = 'Message required'; ok = false; } else { document.getElementById('ct-msg').classList.remove('err'); document.getElementById('err-ct-msg').textContent = ''; }
  if (ok) { toast('Message sent! We\'ll get back to you soon 🎉'); e.target.reset(); }
});

/* ============================================================
   NEWSLETTER
============================================================ */
document.getElementById('nl-form').addEventListener('submit', e => {
  e.preventDefault();
  toast('Subscribed! Check your email for 15% off 🎉');
  e.target.reset();
});

/* ============================================================
   BACK TO TOP + NAVBAR SCROLL
============================================================ */
const btt = document.getElementById('btt');
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  btt.classList.toggle('show', window.scrollY > 400);
  navbar.style.boxShadow = window.scrollY > 50 ? '0 4px 30px rgba(0,0,0,0.4)' : '';
});
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============================================================
   FADE-UP INTERSECTION OBSERVER
============================================================ */
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.1 });

function observeFadeUp() {
  document.querySelectorAll('.fade-up:not(.visible)').forEach(el => io.observe(el));
}

/* ============================================================
   INIT
============================================================ */
function init() {
  renderDeals();
  renderProducts();
  updateCartBadge();
  updateCartUI();
  document.getElementById('wishlist-count').textContent = wishlist.length;
  observeFadeUp();
}

document.addEventListener('DOMContentLoaded', init);
