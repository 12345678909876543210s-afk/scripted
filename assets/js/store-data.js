/* ============================================================
   Scripted — product data
   Edit this file to change the store. Everything reads from here.
   ============================================================ */
const PRODUCTS = [
  { id: 'rust-frost',      game: 'Rust',              name: 'Frost',     cat: 'Survival',      g1: '#7f1d1d', g2: '#450a0a', badges: ['hot'],       rating: 4.8, reviews: 412, price: 7.99,  desc: 'Full ESP, aimbot, and no-recoil for Rust. The flagship build — tested against EAC daily and kept current through every patch.' },
  { id: 'apex-hydra',      game: 'Apex Legends',       name: 'Hydra',     cat: 'Battle Royale', g1: '#b91c1c', g2: '#7f1d1d', badges: ['safe'],      rating: 4.7, reviews: 288, price: 8.99,  desc: 'Skeleton ESP, aimbot, and radar for Apex. Clean visuals and configurable smoothing that looks human in a fight.' },
  { id: 'siege-inferno',   game: 'Rainbow Six Siege',  name: 'Inferno',   cat: 'FPS',           g1: '#1e3a8a', g2: '#0c4a6e', badges: ['pop'],       rating: 4.6, reviews: 193, price: 7.99,  desc: 'Wallhack, aimbot, and player ESP for Siege. Simple, effective, and beginner-friendly — the one we hand to new buyers.' },
  { id: 'cod-frost',       game: 'Call of Duty',       name: 'Frost',     cat: 'FPS',           g1: '#374151', g2: '#111827', badges: ['hot','pop'], rating: 4.7, reviews: 356, price: 9.99,  desc: 'Aimbot, ESP, and unlock tools for Warzone and multiplayer. Undetected and updated within hours of a game patch.' },
  { id: 'fortnite-arcane', game: 'Fortnite',           name: 'Arcane',    cat: 'Battle Royale', g1: '#6d28d9', g2: '#3b0764', badges: ['safe'],      rating: 4.5, reviews: 141, price: 8.99,  desc: 'Player ESP, aimbot, and loot ESP for Fortnite. Built to stay quiet on stream — no flashy effects, no obvious snaps.' },
  { id: 'tarkov-hydra',    game: 'Escape from Tarkov', name: 'Hydra',     cat: 'Survival',      g1: '#4d7c0f', g2: '#1a2e05', badges: ['pop'],       rating: 4.6, reviews: 122, price: 9.99,  desc: 'Player and loot ESP, aimbot, and extract radar for Tarkov. See everything on the map before they see you.' },
  { id: 'pubg-arcane',     game: 'PUBG',               name: 'Arcane',    cat: 'Battle Royale', g1: '#92400e', g2: '#451a03', badges: ['safe'],      rating: 4.4, reviews: 98,  price: 7.99,  desc: 'ESP, aimbot, and recoil control for PUBG. Tuned for smooth, natural-looking aim that holds up to spectating.' },
  { id: 'valorant-vortex', game: 'Valorant',           name: 'Vortex',    cat: 'FPS',           g1: '#be123c', g2: '#4c0519', badges: ['safe'],      rating: 4.7, reviews: 231, price: 9.99,  desc: 'Aimbot and ESP for Valorant. Built around Vanguard — the one we spent the longest on, and it shows.' },
  { id: 'mw3-ghost',       game: 'Modern Warfare III', name: 'Ghost',     cat: 'FPS',           g1: '#334155', g2: '#0f172a', badges: ['pop'],       rating: 4.6, reviews: 174, price: 8.99,  desc: 'Aimbot, ESP, and no-recoil for MW3 multiplayer. Clean overlay, full config, instant delivery.' },
  { id: 'hwid-spoofer',    game: 'Utility',            name: 'Trace 2.0', cat: 'Utility',       g1: '#0e7490', g2: '#083344', badges: ['hot'],       rating: 4.9, reviews: 507, price: 12.99, desc: 'Hardware ID spoofer. Resets your fingerprint so a hardware ban does not follow you to a new account.' }
];

const DURATIONS = [
  { label: '1 Day',   mult: 1,   save: null },
  { label: '1 Week',  mult: 3.5, save: '25%' },
  { label: '1 Month', mult: 9,   save: '40%' }
];

const BADGE_LABEL = { hot: 'Hot', safe: 'Safest', pop: 'Popular' };

/* ============================================================
   Currencies — static approximate rates against USD.
   These are display rates for the demo; swap for a live feed.
   ============================================================ */
const CURRENCIES = {
  USD: { name: 'US Dollar',          rate: 1 },
  EUR: { name: 'Euro',               rate: 0.92 },
  GBP: { name: 'British Pound',      rate: 0.79 },
  CAD: { name: 'Canadian Dollar',    rate: 1.36 },
  AUD: { name: 'Australian Dollar',  rate: 1.52 },
  NZD: { name: 'New Zealand Dollar', rate: 1.65 },
  JPY: { name: 'Japanese Yen',       rate: 155 },
  CNY: { name: 'Chinese Yuan',       rate: 7.24 },
  HKD: { name: 'Hong Kong Dollar',   rate: 7.82 },
  SGD: { name: 'Singapore Dollar',   rate: 1.35 },
  KRW: { name: 'South Korean Won',   rate: 1340 },
  INR: { name: 'Indian Rupee',       rate: 83.4 },
  PKR: { name: 'Pakistani Rupee',    rate: 278 },
  IDR: { name: 'Indonesian Rupiah',  rate: 15800 },
  PHP: { name: 'Philippine Peso',    rate: 56.5 },
  VND: { name: 'Vietnamese Dong',    rate: 25400 },
  THB: { name: 'Thai Baht',          rate: 36.5 },
  MYR: { name: 'Malaysian Ringgit',  rate: 4.72 },
  BRL: { name: 'Brazilian Real',     rate: 5.05 },
  MXN: { name: 'Mexican Peso',       rate: 17.2 },
  ARS: { name: 'Argentine Peso',     rate: 880 },
  CLP: { name: 'Chilean Peso',       rate: 950 },
  COP: { name: 'Colombian Peso',     rate: 3900 },
  RUB: { name: 'Russian Ruble',      rate: 92 },
  UAH: { name: 'Ukrainian Hryvnia',  rate: 39.5 },
  PLN: { name: 'Polish Zloty',       rate: 3.98 },
  CZK: { name: 'Czech Koruna',       rate: 23.2 },
  HUF: { name: 'Hungarian Forint',   rate: 360 },
  RON: { name: 'Romanian Leu',       rate: 4.58 },
  SEK: { name: 'Swedish Krona',      rate: 10.6 },
  NOK: { name: 'Norwegian Krone',    rate: 10.8 },
  DKK: { name: 'Danish Krone',       rate: 6.87 },
  CHF: { name: 'Swiss Franc',        rate: 0.89 },
  TRY: { name: 'Turkish Lira',       rate: 32.5 },
  ILS: { name: 'Israeli Shekel',     rate: 3.72 },
  AED: { name: 'UAE Dirham',         rate: 3.67 },
  SAR: { name: 'Saudi Riyal',        rate: 3.75 },
  ZAR: { name: 'South African Rand', rate: 18.6 },
  NGN: { name: 'Nigerian Naira',     rate: 1500 },
  EGP: { name: 'Egyptian Pound',     rate: 47 }
};

/* ============================================================
   Status board
   ============================================================ */
const STATUS = [
  { game: 'Rust',               cheat: 'Frost',     state: 'ok',   updated: '4 min ago',  note: 'All features live' },
  { game: 'Apex Legends',       cheat: 'Hydra',     state: 'ok',   updated: '12 min ago', note: 'All features live' },
  { game: 'Rainbow Six Siege',  cheat: 'Inferno',   state: 'ok',   updated: '26 min ago', note: 'All features live' },
  { game: 'Call of Duty',       cheat: 'Frost',     state: 'warn', updated: '1 hr ago',   note: 'Updating for patch — ETA 2h' },
  { game: 'Fortnite',           cheat: 'Arcane',    state: 'ok',   updated: '18 min ago', note: 'All features live' },
  { game: 'Escape from Tarkov', cheat: 'Hydra',     state: 'ok',   updated: '35 min ago', note: 'All features live' },
  { game: 'PUBG',               cheat: 'Arcane',    state: 'ok',   updated: '48 min ago', note: 'All features live' },
  { game: 'Valorant',           cheat: 'Vortex',    state: 'ok',   updated: '8 min ago',  note: 'All features live' },
  { game: 'Modern Warfare III', cheat: 'Ghost',     state: 'ok',   updated: '22 min ago', note: 'All features live' },
  { game: 'HWID Spoofer',       cheat: 'Trace 2.0', state: 'ok',   updated: '1 min ago',  note: 'All builds online' }
];
