/* SQLite data layer for the Zayen Phone shop. */
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const {DatabaseSync} = require('node:sqlite');
const catalog = require('./public/js/catalog.js');

/* Resolve a configured path; a leading "~/" is relative to the user's home directory. */
function resolvePath(p) {
  p = String(p || '').trim();
  if (!p) return null;
  if (p === '~') return os.homedir();
  if (p.startsWith('~/') || p.startsWith('~\\')) return path.join(os.homedir(), p.slice(2));
  return path.resolve(p);
}
/* Data folder: DATA_DIR (supports "~/") or, in production, the app's .data/ folder
   (persistent on hosts like noconfig; ignored by git). Local dev keeps ./shop.db. */
const DATA_DIR = resolvePath(process.env.DATA_DIR) ||
  (process.env.NODE_ENV === 'production' ? path.join(__dirname, '.data') : null);
const DB_PATH = resolvePath(process.env.DB_PATH) || path.join(DATA_DIR || __dirname, 'shop.db');
fs.mkdirSync(path.dirname(DB_PATH), {recursive: true});
const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

/* ------------------------------ schema ------------------------------ */
db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    price INTEGER NOT NULL,
    old_price INTEGER NOT NULL DEFAULT 0,
    hidden INTEGER NOT NULL DEFAULT 0,
    position INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    created_at INTEGER NOT NULL,
    status INTEGER NOT NULL DEFAULT 0,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    wilaya INTEGER NOT NULL,
    commune TEXT NOT NULL,
    address TEXT NOT NULL DEFAULT '',
    type TEXT NOT NULL,
    pay TEXT NOT NULL,
    sub INTEGER NOT NULL,
    disc INTEGER NOT NULL DEFAULT 0,
    fee INTEGER NOT NULL DEFAULT 0,
    total INTEGER NOT NULL,
    promo TEXT
  );
  CREATE TABLE IF NOT EXISTS order_items (
    order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
    product_id TEXT NOT NULL,
    color INTEGER NOT NULL DEFAULT 0,
    storage INTEGER NOT NULL DEFAULT 0,
    qty INTEGER NOT NULL,
    price INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS admin_users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);
`);

/* ------------------------------ seed ------------------------------ */
const DEFAULT_SETTINGS = {
  freeShip: 15000,
  promoCode: 'ZAYEN10',
  promoPct: 10,
  wa: '213550001234',
  fees: {1: {home: 400, desk: 250}, 2: {home: 550, desk: 350}, 3: {home: 700, desk: 450}, 4: {home: 1000, desk: 600}}
};

(function seed() {
  if (!db.prepare('SELECT COUNT(*) AS n FROM products').get().n) {
    const ins = db.prepare('INSERT INTO products (id, data, price, old_price, hidden, position) VALUES (?, ?, ?, ?, 0, ?)');
    catalog.PHONES.concat(catalog.ACCS).forEach((p, i) => ins.run(p.id, JSON.stringify(p), p.p, p.o || 0, i));
  }
  const insSet = db.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) insSet.run(k, JSON.stringify(v));
  /* The storefront pivoted to accessories, whose baskets are much smaller than the old 80,000 DZD
     phone-era free-delivery threshold; migrate only the untouched legacy default. */
  db.prepare('UPDATE settings SET value = ? WHERE key = ? AND value = ?')
    .run(JSON.stringify(DEFAULT_SETTINGS.freeShip), 'freeShip', JSON.stringify(80000));
  if (!db.prepare('SELECT COUNT(*) AS n FROM admin_users').get().n) {
    const pw = process.env.ADMIN_PASSWORD || 'zayen2025';
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
    db.prepare('INSERT INTO admin_users (username, salt, hash) VALUES (?, ?, ?)').run('admin', salt, hash);
  }
})();

/* ------------------------------ products ------------------------------ */
const PRODUCT_DEFAULTS = {
  cat: 'phone', p: 0, o: 0, stock: 0, fl: [], r: 4.5, rv: 0, sold: 0, year: new Date().getFullYear(),
  st: [['128GB', 0]],
  c: [['#1d1f23', {ar: 'أسود', fr: 'Noir', en: 'Black'}]],
  wall: ['#2563eb', '#7c3aed', '#ec4899'],
  camS: 'island', imgs: [],
  s: {scr: '6.5" AMOLED', chip: '', ram: 8, bat: 5000, cam: '50MP', front: '13MP', os: 'Android 14', g5: false, w: 190, chg: '33W', x: ''},
  type: 'charger', watt: '25W',
  chips: {ar: ['أصلي'], fr: ['Authentique'], en: ['Original']},
  sp: [],
  kw: {ar: '', fr: '', en: ''}, desc: {ar: '', fr: '', en: ''}
};
const LANG_KEYS = ['ar', 'fr', 'en'];
function normalizeProduct(input) {
  const src = input || {};
  const d = Object.assign({}, PRODUCT_DEFAULTS, src);
  delete d.b; // brand removed
  d.cat = d.cat === 'acc' ? 'acc' : 'phone';
  d.stock = Math.max(0, Math.round(+d.stock || 0));
  d.s = Object.assign({}, PRODUCT_DEFAULTS.s, src.s || {});
  d.desc = Object.assign({}, PRODUCT_DEFAULTS.desc, src.desc || {});
  d.kw = Object.assign({}, PRODUCT_DEFAULTS.kw, src.kw || {});
  if (d.cat === 'acc' && (!Array.isArray(d.st) || !d.st.length || (d.st.length === 1 && d.st[0][0] === '128GB'))) d.st = [['-', 0]];
  if (!Array.isArray(d.st) || !d.st.length) d.st = PRODUCT_DEFAULTS.st;
  if (!Array.isArray(d.c) || !d.c.length) d.c = PRODUCT_DEFAULTS.c;
  if (!Array.isArray(d.wall) || d.wall.length < 3) d.wall = PRODUCT_DEFAULTS.wall;
  if (!Array.isArray(d.imgs)) d.imgs = [];
  if (!Array.isArray(d.fl)) d.fl = [];
  if (d.cat === 'acc') {
    if (!catalog.ACC_TYPES.some(t => t.key === d.type)) d.type = 'charger';
    d.watt = String(d.watt || '').trim().slice(0, 12);
  } else {
    delete d.type;
    delete d.watt;
  }
  const chipsSrc = d.chips && typeof d.chips === 'object' ? d.chips : {};
  const chipsArr = k => Array.isArray(chipsSrc[k]) ? chipsSrc[k].map(x => String(x).trim()).filter(Boolean).slice(0, 4) : [];
  const chips = {ar: chipsArr('ar'), fr: chipsArr('fr'), en: chipsArr('en')};
  if (!chips.ar.length) chips.ar = chips.fr.length ? chips.fr.slice() : (chips.en.length ? chips.en.slice() : PRODUCT_DEFAULTS.chips.ar.slice());
  if (!chips.fr.length) chips.fr = chips.ar.slice();
  if (!chips.en.length) chips.en = chips.ar.slice();
  d.chips = chips;
  d.sp = Array.isArray(src.sp)
    ? src.sp.filter(x => Array.isArray(x) && x.length >= 2).slice(0, 8).map(([k, v]) => [
        String(typeof k === 'object' && k ? (k.ar || k.en || '') : (k ?? '')).slice(0, 40),
        String(typeof v === 'object' && v ? (v.ar || v.en || '') : (v ?? '')).slice(0, 80)
      ])
    : (Array.isArray(d.sp) ? d.sp : []);
  LANG_KEYS.forEach(l => { d.desc[l] = String(d.desc[l] || '').slice(0, 600); d.kw[l] = String(d.kw[l] || '').slice(0, 160); });
  return d;
}
function createProduct(input) {
  const data = normalizeProduct(input);
  const slug = String(data.n || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24);
  let id = String(data.id || slug || 'product').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 24) || 'product';
  if (db.prepare('SELECT 1 FROM products WHERE id = ?').get(id)) {
    let n = 1;
    while (db.prepare('SELECT 1 FROM products WHERE id = ?').get(id + '-' + n)) n++;
    id = id + '-' + n;
  }
  data.id = id;
  const pos = db.prepare('SELECT COALESCE(MAX(position), 0) + 1 AS p FROM products').get().p;
  db.prepare('INSERT INTO products (id, data, price, old_price, hidden, position) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, JSON.stringify(data), data.p | 0, data.o | 0, data.hidden ? 1 : 0, pos);
  return data;
}
function listProducts(includeHidden) {
  return db.prepare('SELECT data, hidden FROM products ORDER BY position, id').all()
    .filter(r => includeHidden || !r.hidden)
    .map(r => Object.assign(JSON.parse(r.data), {hidden: !!r.hidden}));
}
function getProductRaw(id) {
  const row = db.prepare('SELECT data, hidden FROM products WHERE id = ?').get(id);
  return row ? Object.assign(JSON.parse(row.data), {hidden: !!row.hidden}) : null;
}
function updateProduct(id, patch) {
  const cur = getProductRaw(id);
  if (!cur) return null;
  if (patch.s) patch = Object.assign({}, patch, {s: Object.assign({}, cur.s, patch.s)});
  const data = Object.assign(cur, patch);
  db.prepare('UPDATE products SET data = ?, price = ?, old_price = ?, hidden = ? WHERE id = ?')
    .run(JSON.stringify(data), data.p | 0, data.o | 0, data.hidden ? 1 : 0, id);
  return data;
}
function duplicateProduct(id) {
  const cur = getProductRaw(id);
  if (!cur) return null;
  let nid, n = 1;
  do { nid = id + '-copy' + (n > 1 ? n : ''); n++; } while (db.prepare('SELECT 1 FROM products WHERE id = ?').get(nid));
  const data = Object.assign({}, cur, {id: nid, n: cur.n + ' (نسخة)', hidden: true});
  const pos = db.prepare('SELECT COALESCE(MAX(position), 0) + 1 AS p FROM products').get().p;
  db.prepare('INSERT INTO products (id, data, price, old_price, hidden, position) VALUES (?, ?, ?, ?, 1, ?)')
    .run(nid, JSON.stringify(data), data.p | 0, data.o | 0, pos);
  return data;
}
function addProductImage(id, url) {
  const p = getProductRaw(id);
  if (!p) return null;
  p.imgs = (p.imgs || []).concat(url).slice(-4);
  db.prepare('UPDATE products SET data = ? WHERE id = ?').run(JSON.stringify(p), id);
  return p;
}
function removeProductImage(id, index) {
  const p = getProductRaw(id);
  if (!p || !p.imgs || !p.imgs[index]) return null;
  const [url] = p.imgs.splice(index, 1);
  db.prepare('UPDATE products SET data = ? WHERE id = ?').run(JSON.stringify(p), id);
  return {product: p, url: unreferencedImageUrls([url], id)[0] || null};
}
/* Uploaded files can be shared by duplicated products, so only files no remaining product references are returned. */
function unreferencedImageUrls(urls, excludeId) {
  const used = new Set();
  for (const row of db.prepare('SELECT data FROM products WHERE id <> ?').all(excludeId || '')) {
    try { for (const u of JSON.parse(row.data).imgs || []) used.add(u); } catch (e) {}
  }
  return (urls || []).filter(u => u && !used.has(u));
}
function deleteProduct(id) {
  const product = getProductRaw(id);
  if (!product) return null;
  const r = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  if (!r.changes) return null;
  return {product, files: unreferencedImageUrls(product.imgs, id)};
}

/* ------------------------------ orders ------------------------------ */
function nextOrderId() {
  const d = new Date();
  const base = 'ZY-' + String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  for (let i = 0; i < 50; i++) {
    const id = base + '-' + String(Math.floor(1000 + Math.random() * 9000));
    if (!db.prepare('SELECT 1 FROM orders WHERE id = ?').get(id)) return id;
  }
  return base + '-' + Date.now().toString().slice(-5);
}
function createOrder(o) {
  const id = nextOrderId(), createdAt = Date.now();
  db.exec('BEGIN IMMEDIATE');
  try {
    /* Stock is tracked per product, so sum quantities across colour/storage lines first. */
    const totals = new Map();
    for (const it of o.items) totals.set(it.id, (totals.get(it.id) || 0) + it.q);
    const sel = db.prepare('SELECT data, hidden FROM products WHERE id = ?');
    const upd = db.prepare('UPDATE products SET data = ? WHERE id = ?');
    for (const [pid, q] of totals) {
      const row = sel.get(pid);
      if (!row || row.hidden) { const e = new Error('unavailable'); e.code = 'item'; e.product = pid; throw e; }
      const p = JSON.parse(row.data);
      const stock = Math.max(0, Math.round(+p.stock || 0));
      if (stock < q) { const e = new Error('stock'); e.code = 'stock'; e.product = pid; e.stock = stock; throw e; }
      p.stock = stock - q;
      upd.run(JSON.stringify(p), pid);
    }
    db.prepare(`INSERT INTO orders (id, created_at, status, name, phone, wilaya, commune, address, type, pay, sub, disc, fee, total, promo)
                VALUES (?, ?, 0, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
      .run(id, createdAt, o.name, o.phone, o.wilaya, o.commune, o.address, o.type, o.pay, o.sub, o.disc, o.fee, o.total, o.promo || null);
    const ins = db.prepare('INSERT INTO order_items (order_id, product_id, color, storage, qty, price) VALUES (?, ?, ?, ?, ?, ?)');
    for (const it of o.items) ins.run(id, it.id, it.c, it.s, it.q, it.price);
    db.exec('COMMIT');
  } catch (e) { db.exec('ROLLBACK'); throw e; }
  return getOrder(id);
}
function getOrder(id) {
  const row = db.prepare('SELECT * FROM orders WHERE id = ?').get(String(id || '').toUpperCase());
  if (!row) return null;
  const items = db.prepare('SELECT product_id AS id, color AS c, storage AS s, qty AS q, price FROM order_items WHERE order_id = ?').all(row.id);
  return {id: row.id, date: row.created_at, status: row.status, wilaya: row.wilaya, type: row.type, pay: row.pay,
    sub: row.sub, disc: row.disc, fee: row.fee, total: row.total, promo: row.promo,
    name: row.name, phone: row.phone, commune: row.commune, address: row.address, items};
}
function listOrders() {
  return db.prepare('SELECT id FROM orders ORDER BY created_at DESC').all().map(r => getOrder(r.id));
}
function setOrderStatus(id, status) {
  db.prepare('UPDATE orders SET status = ? WHERE id = ?').run(status, id);
  return getOrder(id);
}
function deleteOrder(id) {
  db.exec('BEGIN IMMEDIATE');
  try {
    if (!db.prepare('SELECT 1 FROM orders WHERE id = ?').get(id)) { db.exec('ROLLBACK'); return false; }
    /* Put the order's quantities back into stock (products deleted since are skipped). */
    const items = db.prepare('SELECT product_id AS id, qty AS q FROM order_items WHERE order_id = ?').all(id);
    const totals = new Map();
    for (const it of items) totals.set(it.id, (totals.get(it.id) || 0) + it.q);
    const sel = db.prepare('SELECT data FROM products WHERE id = ?');
    const upd = db.prepare('UPDATE products SET data = ? WHERE id = ?');
    for (const [pid, q] of totals) {
      const row = sel.get(pid); if (!row) continue;
      try {
        const p = JSON.parse(row.data);
        p.stock = Math.max(0, Math.round(+p.stock || 0)) + q;
        upd.run(JSON.stringify(p), pid);
      } catch (e) {}
    }
    db.prepare('DELETE FROM order_items WHERE order_id = ?').run(id);
    const r = db.prepare('DELETE FROM orders WHERE id = ?').run(id);
    db.exec('COMMIT');
    return r.changes > 0;
  } catch (e) { db.exec('ROLLBACK'); throw e; }
}

/* ------------------------------ settings ------------------------------ */
function getSettings() {
  const s = {};
  for (const r of db.prepare('SELECT key, value FROM settings').all()) s[r.key] = JSON.parse(r.value);
  return Object.assign({}, DEFAULT_SETTINGS, s);
}
function setSettings(patch) {
  const st = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  for (const [k, v] of Object.entries(patch)) st.run(k, JSON.stringify(v));
  return getSettings();
}

/* ------------------------------ auth ------------------------------ */
function verifyAdmin(password) {
  const u = db.prepare('SELECT * FROM admin_users LIMIT 1').get();
  if (!u) return false;
  const hash = crypto.scryptSync(String(password), u.salt, 64);
  return crypto.timingSafeEqual(Buffer.from(u.hash, 'hex'), hash);
}
function createSession() {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  db.prepare('INSERT INTO sessions (token, created_at, expires_at) VALUES (?, ?, ?)').run(token, now, now + 7 * 864e5);
  return token;
}
function validSession(token) {
  if (!token) return false;
  const s = db.prepare('SELECT * FROM sessions WHERE token = ?').get(token);
  return !!(s && s.expires_at > Date.now());
}
function deleteSession(token) { db.prepare('DELETE FROM sessions WHERE token = ?').run(token); }

/* Write a consistent snapshot of the database (used by the admin backup download). */
function backupTo(dest) {
  db.exec("VACUUM INTO '" + String(dest).replace(/'/g, "''") + "'");
}

function stats() {
  const orders = db.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(total), 0) AS revenue FROM orders').get();
  const pending = db.prepare('SELECT COUNT(*) AS n FROM orders WHERE status < 3').get().n;
  const delivered = db.prepare('SELECT COUNT(*) AS n FROM orders WHERE status = 3').get().n;
  let accProducts = 0, phoneProducts = 0, outOfStock = 0;
  for (const r of db.prepare('SELECT data FROM products WHERE hidden = 0').all()) {
    try {
      const p = JSON.parse(r.data);
      if (p.cat === 'acc') accProducts++; else phoneProducts++;
      if (Math.max(0, Math.round(+p.stock || 0)) === 0) outOfStock++;
    } catch (e) {}
  }
  return {orders: orders.n, revenue: orders.revenue, pending, delivered, accProducts, phoneProducts, outOfStock};
}

module.exports = {db, DB_PATH, DATA_DIR, resolvePath, backupTo, DEFAULT_SETTINGS, normalizeProduct, createProduct, listProducts, getProductRaw, updateProduct, duplicateProduct, deleteProduct, addProductImage, removeProductImage, createOrder, getOrder, listOrders, setOrderStatus, deleteOrder, getSettings, setSettings, verifyAdmin, createSession, validSession, deleteSession, stats};
