/* Zayen Phone - Express server (shop API + admin API + static frontend). */
const path = require('path');
const fs = require('fs');
const os = require('os');
const crypto = require('crypto');
const express = require('express');
const catalog = require('./public/js/catalog.js');
const store = require('./db.js');

const app = express();
const PORT = process.env.PORT || 3000;
const COOKIE = 'zy_session';
const UPLOADS = store.resolvePath(process.env.UPLOADS_DIR) || path.join(store.DATA_DIR || path.join(__dirname, 'public'), 'uploads');
fs.mkdirSync(UPLOADS, {recursive: true});

/* Behind a reverse proxy (Hostinger, Caddy, Nginx) the client IP and protocol arrive via headers. */
const envFlag = name => /^(1|true|yes)$/i.test(String(process.env[name] || ''));
if (envFlag('TRUST_PROXY')) app.set('trust proxy', 1);
const isHttps = req => req.secure || envFlag('COOKIE_SECURE');
const cookieFlags = req => `HttpOnly; Path=/; SameSite=Lax${isHttps(req) ? '; Secure' : ''}`;

function unlinkUpload(url) {
  if (typeof url !== 'string' || !url.startsWith('/uploads/')) return;
  try { fs.unlinkSync(path.join(UPLOADS, path.basename(url))); } catch (e) {}
}

app.disable('x-powered-by');
app.use(express.json({limit: '3mb'}));
/* Product photos live in UPLOADS (public/uploads locally, .data/uploads in production). */
app.use('/uploads', express.static(UPLOADS, {maxAge: '7d'}));
app.use(express.static(path.join(__dirname, 'public'), {extensions: ['html']}));

/* ------------------------------ helpers ------------------------------ */
const WILAYAS = catalog.WILAYAS;
const ZONES = catalog.ZONES;
const wilayaZone = code => (WILAYAS.find(w => w[0] === +code) || WILAYAS[15])[3];
const cleanPhone = s => String(s || '').replace(/[\s\-().]/g, '').replace(/^\+?213/, '0');
const validPhone = s => /^(05|06|07)\d{8}$/.test(cleanPhone(s));
const getCookie = (req, name) => {
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1));
  }
  return null;
};
const cleanSpecs = s => {
  const o = {};
  ['scr', 'chip', 'cam', 'front', 'os', 'chg', 'x'].forEach(k => { if (s[k] !== undefined) o[k] = String(s[k]).slice(0, 80); });
  ['ram', 'bat', 'w'].forEach(k => { if (s[k] !== undefined) o[k] = Math.max(0, Math.round(+s[k] || 0)); });
  if (s.g5 !== undefined) o.g5 = !!s.g5;
  return o;
};
const publicOrder = o => ({id: o.id, date: o.date, status: o.status, wilaya: o.wilaya, type: o.type, sub: o.sub, disc: o.disc, fee: o.fee, total: o.total, promo: o.promo, items: o.items});

/* ------------------------------ public API ------------------------------ */
app.get('/api/health', (req, res) => {
  try { store.getSettings(); res.json({ok: true, uptime: Math.round(process.uptime())}); }
  catch (e) { res.status(500).json({ok: false}); }
});

app.get('/api/products', (req, res) => res.json({products: store.listProducts(false)}));

app.get('/api/settings', (req, res) => {
  const s = store.getSettings();
  res.json({freeShip: s.freeShip, wa: s.wa, promoCode: s.promoCode, promoPct: s.promoPct, fees: s.fees});
});

app.post('/api/orders', (req, res) => {
  const b = req.body || {};
  const settings = store.getSettings();
  const name = String(b.name || '').trim(), commune = String(b.commune || '').trim(), address = String(b.address || '').trim();
  const phone = cleanPhone(b.phone);
  const wilaya = +b.wilaya, type = b.type === 'desk' ? 'desk' : 'home', pay = 'cod';
  if (name.length < 3) return res.status(400).json({error: 'name'});
  if (!validPhone(phone)) return res.status(400).json({error: 'phone'});
  if (!(wilaya >= 1 && wilaya <= 58)) return res.status(400).json({error: 'wilaya'});
  if (commune.length < 2) return res.status(400).json({error: 'commune'});
  if (type === 'home' && address.length < 4) return res.status(400).json({error: 'address'});
  if (!Array.isArray(b.items) || !b.items.length || b.items.length > 30) return res.status(400).json({error: 'items'});
  const items = [], need = new Map();
  for (const it of b.items) {
    const p = store.getProductRaw(String(it.id || ''));
    if (!p || p.hidden) return res.status(400).json({error: 'item'});
    const c = Math.max(0, Math.min(p.c.length - 1, it.c | 0));
    const s = Math.max(0, Math.min(p.st.length - 1, it.s | 0));
    const q = Math.round(+it.q);
    if (!(q >= 1 && q <= 9999)) return res.status(400).json({error: 'qty'});
    const totalQ = (need.get(p.id) || 0) + q;
    const stock = Math.max(0, Math.round(+p.stock || 0));
    if (totalQ > stock) return res.status(409).json({error: 'stock', product: p.id, available: stock});
    need.set(p.id, totalQ);
    items.push({id: p.id, c, s, q, price: p.p + (p.st[s][1] || 0)});
  }
  const sub = items.reduce((sum, it) => sum + it.price * it.q, 0);
  const zone = wilayaZone(wilaya);
  const feeBase = (settings.fees && settings.fees[zone]) || {home: ZONES[zone].home, desk: ZONES[zone].desk};
  const fee = sub >= settings.freeShip ? 0 : (type === 'home' ? feeBase.home : feeBase.desk);
  const promoOk = b.promo && String(b.promo).toUpperCase() === String(settings.promoCode).toUpperCase();
  const disc = promoOk ? Math.round(sub * settings.promoPct / 100) : 0;
  try {
    const order = store.createOrder({name, phone, wilaya, commune, address, type, pay, promo: promoOk ? settings.promoCode : null,
      sub, disc, fee, total: sub - disc + fee, items});
    res.status(201).json(publicOrder(order));
  } catch (e) {
    if (e && e.code === 'stock') {
      const p = store.getProductRaw(e.product || '');
      return res.status(409).json({error: 'stock', product: e.product, available: p ? Math.max(0, Math.round(+p.stock || 0)) : 0});
    }
    if (e && e.code === 'item') return res.status(409).json({error: 'item', product: e.product});
    console.error(e);
    res.status(500).json({error: 'server'});
  }
});

app.get('/api/orders/:id', (req, res) => {
  const o = store.getOrder(req.params.id);
  if (!o) return res.status(404).json({error: 'not_found'});
  res.json(publicOrder(o));
});

/* ------------------------------ admin auth ------------------------------ */
const attempts = new Map();
app.post('/api/admin/login', (req, res) => {
  const ip = req.ip || 'local';
  const a = attempts.get(ip);
  if (a && a.count >= 5 && Date.now() < a.until) return res.status(429).json({error: 'too_many'});
  if (!store.verifyAdmin((req.body || {}).password)) {
    attempts.set(ip, {count: (a && Date.now() < a.until ? a.count : 0) + 1, until: Date.now() + 10 * 60000});
    return res.status(401).json({error: 'bad_password'});
  }
  attempts.delete(ip);
  const token = store.createSession();
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; ${cookieFlags(req)}; Max-Age=${7 * 24 * 3600}`);
  res.json({ok: true});
});
app.post('/api/admin/logout', (req, res) => {
  const token = getCookie(req, COOKIE);
  if (token) store.deleteSession(token);
  res.setHeader('Set-Cookie', `${COOKIE}=; ${cookieFlags(req)}; Max-Age=0`);
  res.json({ok: true});
});
const requireAdmin = (req, res, next) => store.validSession(getCookie(req, COOKIE)) ? next() : res.status(401).json({error: 'unauthorized'});
app.get('/api/admin/me', requireAdmin, (req, res) => res.json({ok: true}));
app.get('/api/admin/backup', requireAdmin, (req, res) => {
  const tmp = path.join(os.tmpdir(), 'zayen-backup-' + crypto.randomBytes(8).toString('hex') + '.db');
  try {
    store.backupTo(tmp);
    const stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
    res.download(tmp, `zayen-phone-backup-${stamp}.db`, () => { try { fs.unlinkSync(tmp); } catch (e) {} });
  } catch (e) {
    try { fs.unlinkSync(tmp); } catch (e2) {}
    console.error(e);
    res.status(500).json({error: 'server'});
  }
});

/* ------------------------------ admin API ------------------------------ */
app.get('/api/admin/stats', requireAdmin, (req, res) => res.json(store.stats()));
app.get('/api/admin/orders', requireAdmin, (req, res) => res.json({orders: store.listOrders()}));
app.patch('/api/admin/orders/:id/status', requireAdmin, (req, res) => {
  const status = (req.body || {}).status | 0;
  if (status < 0 || status > 3) return res.status(400).json({error: 'status'});
  const o = store.setOrderStatus(req.params.id.toUpperCase(), status);
  if (!o) return res.status(404).json({error: 'not_found'});
  res.json(o);
});
app.delete('/api/admin/orders/:id', requireAdmin, (req, res) => {
  res.json({ok: store.deleteOrder(req.params.id.toUpperCase())});
});
app.get('/api/admin/products', requireAdmin, (req, res) => res.json({products: store.listProducts(true)}));
app.post('/api/admin/products', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!String(b.n || '').trim()) return res.status(400).json({error: 'name'});
  res.status(201).json(store.createProduct(b));
});
app.patch('/api/admin/products/:id', requireAdmin, (req, res) => {
  const b = req.body || {}, patch = {};
  if (b.p !== undefined) { const p = Math.round(+b.p); if (!(p >= 0 && p < 1e7)) return res.status(400).json({error: 'price'}); patch.p = p; }
  if (b.o !== undefined) { const o = Math.round(+b.o); if (!(o >= 0 && o < 1e7)) return res.status(400).json({error: 'old_price'}); patch.o = o; }
  if (b.stock !== undefined) { const s = Math.round(+b.stock); if (!(s >= 0 && s < 100000)) return res.status(400).json({error: 'stock'}); patch.stock = s; }
  if (b.hidden !== undefined) patch.hidden = !!b.hidden;
  if (Array.isArray(b.fl)) patch.fl = b.fl.filter(x => ['best', 'new', 'flash', 'budget', 'dz'].includes(x));
  if (b.n !== undefined) { const n = String(b.n).trim().slice(0, 80); if (!n) return res.status(400).json({error: 'name'}); patch.n = n; }
  if (b.s !== undefined && typeof b.s === 'object') patch.s = cleanSpecs(b.s);
  if (Array.isArray(b.st)) patch.st = b.st.filter(x => Array.isArray(x) && x[0]).slice(0, 6).map(x => [String(x[0]).slice(0, 12), Math.max(0, Math.round(+x[1] || 0))]);
  if (b.cat !== undefined) patch.cat = b.cat === 'acc' ? 'acc' : 'phone';
  if (b.desc !== undefined && typeof b.desc === 'object') patch.desc = {ar: String(b.desc.ar || '').slice(0, 600), fr: String(b.desc.fr || '').slice(0, 600), en: String(b.desc.en || '').slice(0, 600)};
  if (b.type !== undefined) patch.type = catalog.ACC_TYPES.some(t => t.key === b.type) ? b.type : 'charger';
  if (b.watt !== undefined) patch.watt = String(b.watt).trim().slice(0, 12);
  if (b.chips !== undefined && typeof b.chips === 'object') {
    const chips = {};
    for (const l of ['ar', 'fr', 'en']) chips[l] = (Array.isArray(b.chips[l]) ? b.chips[l] : []).map(x => String(x).trim().slice(0, 24)).filter(Boolean).slice(0, 4);
    patch.chips = chips;
  }
  if (Array.isArray(b.sp)) patch.sp = b.sp.filter(x => Array.isArray(x) && x.length >= 2).slice(0, 8).map(([k, v]) => [String(k).slice(0, 40), String(v).slice(0, 80)]);
  if (b.kw !== undefined && typeof b.kw === 'object') patch.kw = {ar: String(b.kw.ar || '').slice(0, 160), fr: String(b.kw.fr || '').slice(0, 160), en: String(b.kw.en || '').slice(0, 160)};
  const p = store.updateProduct(req.params.id, patch);
  if (!p) return res.status(404).json({error: 'not_found'});
  res.json(p);
});
app.post('/api/admin/products/:id/images', requireAdmin, (req, res) => {
  const m = String((req.body || {}).data || '').match(/^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!m) return res.status(400).json({error: 'image'});
  const buf = Buffer.from(m[2], 'base64');
  if (buf.length > 2 * 1024 * 1024) return res.status(400).json({error: 'too_large'});
  const p = store.getProductRaw(req.params.id);
  if (!p) return res.status(404).json({error: 'not_found'});
  if ((p.imgs || []).length >= 4) return res.status(400).json({error: 'max_images'});
  fs.mkdirSync(UPLOADS, {recursive: true});
  const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
  const file = p.id + '-' + Date.now().toString(36) + '.' + ext;
  fs.writeFileSync(path.join(UPLOADS, file), buf);
  res.status(201).json(store.addProductImage(p.id, '/uploads/' + file));
});
app.delete('/api/admin/products/:id/images/:idx', requireAdmin, (req, res) => {
  const r = store.removeProductImage(req.params.id, +req.params.idx);
  if (!r) return res.status(404).json({error: 'not_found'});
  unlinkUpload(r.url);
  res.json(r.product);
});
app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
  const r = store.deleteProduct(req.params.id);
  if (!r) return res.status(404).json({error: 'not_found'});
  r.files.forEach(unlinkUpload);
  res.json({ok: true, id: r.product.id});
});
app.post('/api/admin/products/:id/duplicate', requireAdmin, (req, res) => {
  const p = store.duplicateProduct(req.params.id);
  if (!p) return res.status(404).json({error: 'not_found'});
  res.status(201).json(p);
});
app.get('/api/admin/settings', requireAdmin, (req, res) => res.json(store.getSettings()));
app.put('/api/admin/settings', requireAdmin, (req, res) => {
  const b = req.body || {}, patch = {};
  if (b.freeShip !== undefined) { const v = Math.round(+b.freeShip); if (!(v >= 0 && v <= 1e7)) return res.status(400).json({error: 'freeShip'}); patch.freeShip = v; }
  if (b.promoCode !== undefined) patch.promoCode = String(b.promoCode).trim().toUpperCase().slice(0, 20);
  if (b.promoPct !== undefined) { const v = Math.round(+b.promoPct); if (!(v >= 0 && v <= 100)) return res.status(400).json({error: 'promoPct'}); patch.promoPct = v; }
  if (b.wa !== undefined) patch.wa = String(b.wa).replace(/\D/g, '').slice(0, 15);
  if (b.fees !== undefined) {
    const fees = {};
    for (const z of [1, 2, 3, 4]) {
      const f = (b.fees || {})[z] || {};
      fees[z] = {home: Math.max(0, Math.round(+f.home || 0)), desk: Math.max(0, Math.round(+f.desk || 0))};
    }
    patch.fees = fees;
  }
  res.json(store.setSettings(patch));
});

/* ------------------------------ fallbacks ------------------------------ */
app.use((req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({error: 'not_found'});
  res.status(404).sendFile(path.join(__dirname, 'public', '404.html'));
});
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err && err.type === 'entity.too.large') return res.status(413).json({error: 'too_large'});
  if (err && err.type === 'entity.parse.failed') return res.status(400).json({error: 'bad_json'});
  console.error(err);
  res.status(500).json({error: 'server'});
});

app.listen(PORT, () => {
  console.log(`Zayen Phone running on port ${PORT}`);
  console.log(`Database: ${store.DB_PATH}`);
  console.log(`Uploads: ${UPLOADS}`);
  console.log(`Admin panel: /admin`);
});
