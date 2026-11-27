/* ============================================================
   Scripted — shared site logic
   Injects chrome, runs the cart, handles currency.
   Depends on: store-data.js
   ============================================================ */

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

const LOGO_IMG = `<img class="logo-mascot" src="assets/img/mascot.svg" alt="" aria-hidden="true">`;

/* ---------- currency ---------- */
const CUR_KEY = 'scripted_currency';
const state = {
  currency: (() => {
    try {
      const c = localStorage.getItem(CUR_KEY);
      return c && CURRENCIES[c] ? c : 'USD';
    } catch { return 'USD'; }
  })()
};

function money(usd) {
  const code = state.currency;
  const rate = (CURRENCIES[code] || CURRENCIES.USD).rate;
  const val = usd * rate;
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency', currency: code, maximumFractionDigits: 2
    }).format(val);
  } catch {
    return code + ' ' + val.toFixed(2);
  }
}

function setCurrency(code) {
  if (!CURRENCIES[code]) return;
  state.currency = code;
  try { localStorage.setItem(CUR_KEY, code); } catch {}
  if (typeof window.__repaint === 'function') window.__repaint();
  renderDrawer();
  syncCartUI();
}

/* ---------- cart ---------- */
const CART_KEY = 'scripted_cart_v1';
function loadCart() {
  try { const r = localStorage.getItem(CART_KEY); return r ? JSON.parse(r) : []; }
  catch { return []; }
}
let cart = loadCart();
function saveCart() { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} }

function cartCount() { return cart.reduce((n, c) => n + c.qty, 0); }
function cartTotal() { return cart.reduce((n, c) => n + c.price * c.qty, 0); }

function addToCart(product, duration) {
  const key = product.id + '|' + duration.label;
  const line = cart.find(c => c.key === key);
  if (line) line.qty += 1;
  else cart.push({
    key, id: product.id, game: product.game, name: product.name,
    dur: duration.label, price: product.price * duration.mult,   /* stored in USD */
    g1: product.g1, g2: product.g2, qty: 1
  });
  saveCart(); syncCartUI(); renderDrawer();
}

function removeLine(key) {
  cart = cart.filter(c => c.key !== key);
  saveCart(); syncCartUI(); renderDrawer();
}

function syncCartUI() {
  const badge = $('#cartCount');
  if (badge) badge.textContent = cartCount();
  const sub = $('#cartSubtotal');
  if (sub) sub.textContent = money(cartTotal());
}

/* ---------- chrome ---------- */
function currencyOptions() {
  return Object.entries(CURRENCIES)
    .map(([code, c]) => `<option value="${code}">${code} — ${c.name}</option>`)
    .join('');
}

function injectChrome() {
  const active = p => page === p ? 'active' : '';

  const topbar = document.createElement('div');
  topbar.className = 'topbar';
  topbar.innerHTML = `
    <div class="wrap">
      <span class="live"><span class="dot pulse"></span><span id="onlineCount">—</span> online now</span>
      <div class="right">
        <span class="ticker">Instant key delivery · 24/7 live support</span>
        <span class="cur-wrap">
          <select id="currencySelect" aria-label="Currency">${currencyOptions()}</select>
        </span>
      </div>
    </div>`;

  const header = document.createElement('header');
  header.className = 'nav';
  header.innerHTML = `
    <div class="wrap">
      <nav class="main">
        <a href="index.html" class="logo">${LOGO_IMG}<span class="word">Scripted</span></a>
        <div class="navlinks" id="navlinks">
          <a href="index.html" class="${active('index.html')}">Home</a>
          <a href="store.html" class="${active('store.html')}">Store</a>
          <a href="status.html" class="${active('status.html')}">Status</a>
          <a href="faq.html" class="${active('faq.html')}">FAQ</a>
        </div>
        <div class="nav-actions">
          <a href="store.html" class="btn btn-ghost">Browse</a>
          <button class="cart-btn" id="cartBtn" aria-label="Open cart">
            <span>Cart</span><span class="cart-count" id="cartCount">0</span>
          </button>
          <button class="hamburger" id="hamburger" aria-label="Menu">☰</button>
        </div>
      </nav>
    </div>`;

  const marquee = document.createElement('div');
  marquee.className = 'marquee';
  const items = ['Undetected cheats', 'Instant delivery', 'HWID spoofers', 'Live status board', '24/7 support', '10,000+ customers'];
  const strip = items.map(t => `<span>${t}</span>`).join('');
  marquee.innerHTML = `<div class="track">${strip}${strip}</div>`;

  const footer = document.createElement('footer');
  footer.className = 'site';
  footer.innerHTML = `
    <div class="wrap">
      <div class="foot-grid">
        <div class="foot-brand">
          <a href="index.html" class="logo">${LOGO_IMG}<span class="word">Scripted</span></a>
          <p>Premium undetected cheats, instant delivery, and a support team that actually replies.</p>
          <div class="pays"><span class="pay">VISA</span><span class="pay">MC</span><span class="pay">AMEX</span><span class="pay">BTC</span><span class="pay">LTC</span></div>
        </div>
        <div class="foot-col"><h4>Store</h4><a href="store.html">All cheats</a><a href="store.html?cat=Utility">HWID spoofers</a><a href="store.html">NFA accounts</a><a href="faq.html">Setup guide</a></div>
        <div class="foot-col"><h4>Company</h4><a href="status.html">Status</a><a href="index.html#reviews">Reviews</a><a href="faq.html">FAQ</a><a href="faq.html">Support</a></div>
        <div class="foot-col"><h4>Legal</h4><a href="#">Terms of service</a><a href="#">Privacy policy</a><a href="#">Refund policy</a><a href="#">Contact</a></div>
      </div>
      <div class="foot-bottom">
        <span>© <span id="year"></span> Scripted. All rights reserved.</span>
        <span>Made for players. Not affiliated with any game publisher.</span>
      </div>
    </div>`;

  const drawer = document.createElement('div');
  drawer.className = 'drawer-wrap';
  drawer.id = 'drawerWrap';
  drawer.innerHTML = `
    <div class="scrim" id="drawerScrim"></div>
    <aside class="drawer" role="dialog" aria-label="Cart">
      <header><h3>Your cart</h3><button class="btn btn-ghost" id="drawerClose" style="padding:8px 13px">Close ✕</button></header>
      <div class="items" id="cartItems"></div>
      <footer>
        <div class="sub-row"><span>Subtotal</span><b id="cartSubtotal">$0.00</b></div>
        <button class="btn btn-primary btn-block" id="checkoutBtn">Checkout</button>
        <div class="secure">🔒 Secure checkout · Instant delivery</div>
      </footer>
    </aside>`;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.id = 'toast';

  const top = document.getElementById('chrome-top');
  const bottom = document.getElementById('chrome-bottom');
  if (!top || !bottom) return;
  top.append(topbar, header, marquee);
  bottom.append(footer, drawer, toast);
  document.getElementById('year').textContent = new Date().getFullYear();

  wireChrome();
}

function wireChrome() {
  const navlinks = $('#navlinks');
  $('#hamburger').onclick = () => navlinks.classList.toggle('open');
  $$('#navlinks a').forEach(a => a.onclick = () => navlinks.classList.remove('open'));

  const sel = $('#currencySelect');
  if (sel) {
    sel.value = state.currency;
    sel.onchange = () => setCurrency(sel.value);
  }

  $('#cartBtn').onclick = openDrawer;
  $('#drawerClose').onclick = closeDrawer;
  $('#drawerScrim').onclick = closeDrawer;
  $('#checkoutBtn').onclick = () => {
    if (!cart.length) { toast('Your cart is empty'); return; }
    console.log('checkout payload', { lines: cart, total: cartTotal(), currency: state.currency });
    toast(`Checkout ready — <b>${money(cartTotal())}</b>. Wire a processor to complete.`);
  };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

  syncCartUI();
  renderDrawer();
  tickOnline();
  setInterval(tickOnline, 5000);
}

function tickOnline() {
  const el = $('#onlineCount');
  if (el) el.textContent = 160 + Math.floor(Math.random() * 90);
}

function openDrawer() { const w = $('#drawerWrap'); if (w) { renderDrawer(); w.classList.add('open'); } }
function closeDrawer() { const w = $('#drawerWrap'); if (w) w.classList.remove('open'); }

function renderDrawer() {
  const items = $('#cartItems');
  if (!items) return;
  if (!cart.length) {
    items.innerHTML = `<div class="empty">Your cart is empty.<br><a href="store.html" style="color:var(--accent-2)">Browse the store →</a></div>`;
    syncCartUI();
    return;
  }
  items.innerHTML = cart.map(c => `
    <div class="citem">
      <div class="thumb" style="background:linear-gradient(135deg,${c.g1},${c.g2})">${c.game.slice(0,2).toUpperCase()}</div>
      <div class="ci-body">
        <div class="ci-name">${c.name} · ${c.dur}</div>
        <div class="ci-sub">${c.game}${c.qty > 1 ? ' · ×' + c.qty : ''}</div>
        <div class="ci-row">
          <span class="ci-price">${money(c.price * c.qty)}</span>
          <button class="rm" data-key="${c.key}">Remove</button>
        </div>
      </div>
    </div>`).join('');
  $$('.rm', items).forEach(b => b.onclick = () => removeLine(b.dataset.key));
  syncCartUI();
}

/* ---------- toast ---------- */
let _toastTimer;
function toast(html) {
  const t = $('#toast');
  if (!t) return;
  t.innerHTML = html;
  t.classList.add('show');
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ---------- reveal ---------- */
function wireReveal() {
  const els = $$('.reveal');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { threshold: 0.1 });
  els.forEach(el => io.observe(el));
}

/* ---------- card markup (shared) ---------- */
function gameCard(p) {
  return `
    <article class="game reveal" data-id="${p.id}">
      <div class="cover" style="background:linear-gradient(135deg,${p.g1},${p.g2})">
        ${p.badges.map(b => `<span class="badge ${b}">${BADGE_LABEL[b]}</span>`).join('')}
        <span class="initials">${p.game.slice(0,2).toUpperCase()}</span>
      </div>
      <div class="body">
        <span class="game-name">${p.game}</span>
        <span class="prod">${p.name}</span>
        <span class="rating"><span class="star">★</span> ${p.rating.toFixed(1)} (${p.reviews})</span>
        <div class="foot">
          <span class="price"><small>from</small> ${money(p.price)}</span>
          <span class="view">View →</span>
        </div>
      </div>
    </article>`;
}

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  injectChrome();
  wireReveal();
});
