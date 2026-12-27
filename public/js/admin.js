/* Zayen Phone - admin panel (Arabic). */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[m]));
const money = n => Math.round(+n || 0).toLocaleString('en-US') + ' د.ج';
const fmtDate = ts => { try { return new Date(ts).toLocaleDateString('fr-DZ', {day: '2-digit', month: 'short', year: 'numeric'}) + ' · ' + new Date(ts).toLocaleTimeString('fr-DZ', {hour: '2-digit', minute: '2-digit'}); } catch (e) { return ''; } };

const STATUS = ['تم تأكيد الطلب', 'تم شحن الطلب', 'في الطريق إليك', 'تم التسليم'];
const BADGES = {best: 'الأكثر مبيعًا', new: 'جديد', flash: 'عرض فلاش', budget: 'اقتصادي', dz: 'علامة جزائرية'};
const ZONE_NAMES = {1: 'الجزائر العاصمة', 2: 'الشمال', 3: 'الهضاب العليا', 4: 'الجنوب'};

let authed = false, view = 'dash', products = [], orders = [], settings = null, stats = {};
let qOrders = '', qProducts = '', fStatus = -1, editing = null;

/* ------------------------------ api ------------------------------ */
async function api(path, opts) {
  const res = await fetch('/api/admin' + path, Object.assign({headers: {'Content-Type': 'application/json'}}, opts || {}));
  if (res.status === 401) { authed = false; renderLogin(); throw new Error('unauthorized'); }
  if (!res.ok) { const j = await res.json().catch(() => ({})); throw new Error(j.error || 'error'); }
  return res.json();
}
async function loadAll() {
  const [p, o, s, st] = await Promise.all([api('/products'), api('/orders'), api('/settings'), api('/stats')]);
  products = p.products; orders = o.orders; settings = s; stats = st;
}
let toastT;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg;
  el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ------------------------------ login ------------------------------ */
function renderLogin(msg) {
  $('#app').innerHTML = `<div class="min-h-screen grid place-items-center p-4">
    <div class="w-full max-w-sm bg-white rounded-3xl border border-black/5 shadow-card p-6">
      <div class="flex items-center gap-3">
        <img src="/img/logo-sm.png" alt="شعار المتجر" width="250" height="144" class="h-12 w-auto object-contain rounded-lg">
        <div><div class="font-extrabold">زيان فون</div><div class="text-xs text-ink-500">لوحة الإدارة</div></div>
      </div>
      <form id="loginForm" class="mt-5 space-y-3">
        <div><label class="lbl" for="loginPw">كلمة المرور</label>
          <input id="loginPw" type="password" autocomplete="current-password" required class="inp"></div>
        ${msg ? `<p class="text-xs text-sale font-semibold">${esc(msg)}</p>` : ''}
        <button class="w-full h-11 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">دخول</button>
      </form>
    </div>
  </div>`;
  $('#loginForm').addEventListener('submit', async e => {
    e.preventDefault();
    const pw = $('#loginPw').value;
    try {
      const res = await fetch('/api/admin/login', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({password: pw})});
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        renderLogin(j.error === 'too_many' ? 'محاولات كثيرة. حاول بعد 10 دقائق.' : 'كلمة المرور غير صحيحة');
        return;
      }
      authed = true;
      await loadAll(); render();
    } catch (err) { renderLogin('تعذر الاتصال بالخادم'); }
  });
  $('#loginPw').focus();
}

/* ------------------------------ shell ------------------------------ */
const TABS = [['dash', 'نظرة عامة', 'grid'], ['orders', 'الطلبات', 'box'], ['products', 'المنتجات', 'smartphone'], ['settings', 'الإعدادات', 'sliders']];
function tabsHTML() {
  return `<nav class="flex gap-1.5 overflow-x-auto no-scrollbar py-3 sticky top-14 z-30 bg-sand/95 backdrop-blur">
    ${TABS.map(([k, label]) => `<button data-act="tab" data-v="${k}" class="shrink-0 h-10 px-4 rounded-xl text-xs font-bold transition ${view === k ? 'bg-ink text-white' : 'bg-white border border-black/5 text-ink-700 hover:border-brand-500'}">${label}</button>`).join('')}
  </nav>`;
}
function shell(content) {
  $('#app').innerHTML = `<header class="sticky top-0 z-40 bg-ink text-white">
    <div class="max-w-6xl mx-auto px-3 sm:px-4 h-14 flex items-center gap-3">
      <img src="/img/logo-sm.png" alt="شعار المتجر" width="250" height="144" class="h-9 w-auto object-contain rounded-md shrink-0">
      <div class="font-bold text-sm">زيان فون <span class="text-white/50 text-[11px] font-normal ms-1">لوحة الإدارة</span></div>
      <div class="flex-1"></div>
      <a href="/" target="_blank" class="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold inline-flex items-center gap-1.5">المتجر</a>
      <button data-act="logout" class="h-9 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-[11px] font-bold">خروج</button>
    </div>
  </header>
  <main class="max-w-6xl mx-auto px-3 sm:px-4 pb-16">${tabsHTML()}${content}</main>`;
}

/* ------------------------------ dashboard ------------------------------ */
function renderDash() {
  const stat = (label, value, ico, cls) => `<div class="bg-white rounded-2xl border border-black/5 p-4 flex items-center gap-3">
    <span class="w-10 h-10 rounded-xl grid place-items-center shrink-0 ${cls}">${adminIcon(ico)}</span>
    <div class="min-w-0"><div class="text-[11px] text-ink-500">${label}</div><div class="font-extrabold text-lg truncate">${value}</div></div>
  </div>`;
  const recent = orders.slice(0, 5);
  shell(`
    <div class="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
      ${stat('إجمالي الطلبات', stats.orders, 'box', 'bg-brand-50 text-brand-700')}
      ${stat('المبيعات', money(stats.revenue), 'cash', 'bg-amber-50 text-amber-700')}
      ${stat('قيد المعالجة', stats.pending, 'truck', 'bg-sky-50 text-sky-700')}
      ${stat('تم التسليم', stats.delivered, 'check', 'bg-violet-50 text-violet-700')}
      ${stat('إكسسوارات ظاهرة', stats.accProducts ?? 0, 'grid', 'bg-brand-50 text-brand-700')}
      ${stat('هواتف ظاهرة', stats.phoneProducts ?? 0, 'smartphone', 'bg-sand text-ink-700')}
      ${stat('نفد المخزون', stats.outOfStock ?? 0, 'info', 'bg-sale/10 text-sale')}
    </div>
    <div class="mt-5">
      <div class="flex items-center justify-between mb-2"><h2 class="font-bold text-base">أحدث الطلبات</h2>
        <button data-act="tab" data-v="orders" class="text-xs font-bold text-brand-700">عرض الكل</button></div>
      ${recent.length ? `<div class="space-y-2.5">${recent.map(orderCard).join('')}</div>` : emptyBox('لا توجد طلبات بعد', 'ستظهر الطلبات الجديدة هنا فور وصولها.')}
    </div>`);
}

/* ------------------------------ orders ------------------------------ */
function orderCard(o) {
  return `<div class="bg-white rounded-2xl border border-black/5 p-3.5">
    <div class="flex items-center justify-between gap-2 flex-wrap">
      <div class="font-mono font-bold text-sm">${esc(o.id)}</div>
      <span class="px-2 py-0.5 rounded-full text-[11px] font-bold ${o.status === 3 ? 'bg-brand-100 text-brand-800' : o.status === 2 ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800'}">${STATUS[o.status]}</span>
    </div>
    <div class="mt-1.5 text-xs text-ink-700 flex flex-wrap gap-x-3 gap-y-0.5">
      <span class="font-semibold">${esc(o.name)}</span><a href="tel:${esc(o.phone)}" class="text-brand-700 font-mono" dir="ltr">${esc(o.phone)}</a>
      <span>${esc(catalogName(o.wilaya))}</span><span>${esc(o.commune)}</span>${o.address ? `<span class="text-ink-500">${esc(o.address)}</span>` : ''}
    </div>
    <div class="mt-2 flex items-center justify-between gap-2 flex-wrap">
      <div class="text-[11px] text-ink-500">${fmtDate(o.date)} · ${o.type === 'home' ? 'توصيل للمنزل' : 'مكتب التوصيل'}</div>
      <div class="font-extrabold text-sm">${money(o.total)} <span class="text-[11px] text-ink-500 font-normal">(${o.items.reduce((s, i) => s + i.q, 0)} منتج)</span></div>
    </div>
    <div class="mt-2.5 pt-2.5 border-t border-black/5 flex items-center gap-1.5 flex-wrap">
      ${[0, 1, 2, 3].map(st => `<button data-act="setStatus" data-id="${esc(o.id)}" data-st="${st}" class="h-8 px-2.5 rounded-lg text-[11px] font-bold transition ${o.status === st ? 'bg-brand-700 text-white' : 'bg-sand hover:bg-brand-50 text-ink-700'}">${STATUS[st]}</button>`).join('')}
      <div class="flex-1"></div>
      <button data-act="delOrder" data-id="${esc(o.id)}" class="w-8 h-8 rounded-lg bg-sand hover:bg-sale/10 text-sale grid place-items-center" aria-label="حذف">${adminIcon('trash', 'w-4 h-4')}</button>
    </div>
  </div>`;
}
function filteredOrders() {
  return orders.filter(o => {
    if (fStatus >= 0 && o.status !== fStatus) return false;
    if (!qOrders) return true;
    const q = qOrders.toLowerCase();
    return (o.id + ' ' + o.name + ' ' + o.phone + ' ' + o.commune).toLowerCase().includes(q);
  });
}
function renderOrders() {
  const list = filteredOrders();
  shell(`
    <div class="bg-white rounded-2xl border border-black/5 p-3 flex flex-col sm:flex-row gap-2">
      <input id="orderSearch" value="${esc(qOrders)}" placeholder="ابحث برقم الطلب أو الهاتف أو الاسم…" class="inp flex-1" autocomplete="off">
      <button data-act="exportCsv" class="h-11 px-4 rounded-xl bg-ink hover:bg-ink-700 text-white text-xs font-bold shrink-0">تصدير CSV</button>
    </div>
    <div class="flex gap-1.5 overflow-x-auto no-scrollbar py-3">
      ${[[-1, 'الكل'], [0, 'مؤكد'], [1, 'مشحون'], [2, 'في الطريق'], [3, 'مسلّم']].map(([st, label]) => `<button data-act="fStatus" data-st="${st}" class="shrink-0 h-9 px-3.5 rounded-full text-xs font-bold ${fStatus === st ? 'bg-ink text-white' : 'bg-white border border-black/5 text-ink-700'}">${label}</button>`).join('')}
    </div>
    ${list.length ? `<div class="space-y-2.5">${list.map(orderCard).join('')}</div>` : emptyBox('لا توجد طلبات', 'لم يتم العثور على طلبات مطابقة للبحث.')}`);
}

/* ------------------------------ products ------------------------------ */
const ACC_TYPES = ShopData.ACC_TYPES || [];
const accTypeName = key => { const t = ACC_TYPES.find(x => x.key === key) || ACC_TYPES[0]; return t ? t.ar : (key || ''); };
function spToLines(sp) {
  return (sp || []).map(([k, v]) => `${typeof k === 'string' ? k : ((k && k.ar) || '')} : ${typeof v === 'string' ? v : ((v && v.ar) || '')}`).join('\n');
}
function linesToSp(txt) {
  return String(txt || '').split('\n').map(l => l.trim()).filter(Boolean).map(l => {
    const i = l.search(/[:：]/);
    return i < 0 ? [l.slice(0, 40), ''] : [l.slice(0, i).trim().slice(0, 40), l.slice(i + 1).trim().slice(0, 80)];
  }).filter(([k]) => k);
}
function blankProduct() {
  return {
    _new: true, n: '', p: 0, o: 0, stock: 10, cat: 'acc', hidden: false, fl: [],
    st: [['-', 0]], c: [['#1d1f23', {ar: 'أسود', fr: 'Noir', en: 'Black'}]],
    wall: ['#2563eb', '#7c3aed', '#ec4899'], camS: 'island', r: 4.5, rv: 0, sold: 0, imgs: [],
    s: {scr: '6.5" AMOLED · 90Hz', chip: '', ram: 8, bat: 5000, cam: '50MP + 2MP', front: '13MP', os: 'Android 14', g5: false, w: 190, chg: '33W', x: ''},
    type: 'charger', watt: '25W',
    chips: {ar: ['أصلي'], fr: ['Authentique'], en: ['Original']},
    sp: [], kw: {ar: '', fr: '', en: ''}, desc: {ar: '', fr: '', en: ''}
  };
}
function renderProducts() {
  const list = products.filter(p => !qProducts || (p.n + ' ' + (p.id || '')).toLowerCase().includes(qProducts.toLowerCase()))
    .slice().sort((a, b) => (a.cat === 'acc' ? 0 : 1) - (b.cat === 'acc' ? 0 : 1));
  shell(`
    <div class="bg-white rounded-2xl border border-black/5 p-3 flex gap-2">
      <input id="prodSearch" value="${esc(qProducts)}" placeholder="ابحث عن منتج…" class="inp flex-1" autocomplete="off">
      <button data-act="newProduct" class="h-11 px-4 rounded-xl bg-brand-700 hover:bg-brand-800 text-white text-xs font-bold shrink-0 inline-flex items-center gap-1.5">${adminIcon('plus', 'w-4 h-4')}إضافة إكسسوار</button>
    </div>
    <p class="text-[11px] text-ink-500 mt-2 mb-1">${list.length} منتج · الإكسسوارات أولًا · التعديلات تظهر مباشرة في المتجر</p>
    <div class="space-y-2.5">
      ${list.map(p => `<div class="bg-white rounded-2xl border border-black/5 p-2.5 flex items-center gap-2.5">
        <span class="w-11 h-[54px] rounded-xl shrink-0 border border-black/5 overflow-hidden bg-sand grid place-items-center">
          ${p.imgs && p.imgs.length ? `<img src="${esc(p.imgs[0])}" class="w-full h-full object-cover" alt="">` : `<span class="w-full h-full block" style="background:linear-gradient(145deg, ${p.c[0][0]}, ${p.wall[0]})"></span>`}
        </span>
        <div class="min-w-0 flex-1">
          <div class="font-bold text-sm truncate">${esc(p.n)} ${p.hidden ? '<span class="px-1.5 py-0.5 rounded bg-sale/10 text-sale text-[10px] font-bold align-middle">مخفي</span>' : ''}</div>
          <div class="text-[11px] text-ink-500 truncate">${p.cat === 'acc' ? 'إكسسوار · ' + esc(accTypeName(p.type)) : 'هاتف'} · ${money(p.p)}${p.imgs && p.imgs.length ? ' · ' + p.imgs.length + ' صورة' : ''}</div>
          <div class="mt-1 text-[11px]">${(+p.stock || 0) > 0 ? `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-brand-50 text-brand-800 font-bold">المخزون: ${Math.max(0, Math.round(+p.stock || 0))}</span>` : `<span class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sale/10 text-sale font-bold">نفد المخزون</span>`}</div>
        </div>
        <button data-act="editProduct" data-id="${esc(p.id)}" class="h-9 px-3 rounded-xl bg-brand-50 hover:bg-brand-100 text-brand-800 text-xs font-bold shrink-0">تعديل</button>
        <button data-act="duplicate" data-id="${esc(p.id)}" class="h-9 w-9 rounded-xl bg-sand hover:bg-brand-50 text-ink-700 grid place-items-center shrink-0" aria-label="تكرار">${adminIcon('copy', 'w-4 h-4')}</button>
        <button data-act="delProduct" data-id="${esc(p.id)}" class="h-9 w-9 rounded-xl bg-sand hover:bg-sale/10 text-sale grid place-items-center shrink-0" aria-label="حذف المنتج" title="حذف المنتج">${adminIcon('trash', 'w-4 h-4')}</button>
      </div>`).join('') || emptyBox('لا توجد منتجات', 'أضف منتجك الأول من الزر أعلاه.')}
    </div>`);
}
function renderEditor() {
  const e = editing, isPhone = e.cat !== 'acc', isNew = !!e._new;
  e.s = Object.assign({scr: '6.5" AMOLED · 90Hz', chip: '', ram: 8, bat: 5000, cam: '50MP + 2MP', front: '13MP', os: 'Android 14', g5: false, w: 190, chg: '33W', x: ''}, e.s || {});
  e.desc = Object.assign({ar: '', fr: '', en: ''}, e.desc || {});
  e.chips = Object.assign({ar: [], fr: [], en: []}, e.chips || {});
  e.kw = Object.assign({ar: '', fr: '', en: ''}, e.kw || {});
  if (!Array.isArray(e.sp)) e.sp = [];
  if (!Array.isArray(e.st) || !e.st.length) e.st = isPhone ? [['128GB', 0]] : [['-', 0]];
  if (!Array.isArray(e.fl)) e.fl = [];
  if (!Array.isArray(e.imgs)) e.imgs = [];
  if (e.stock === undefined || e.stock === null || e.stock === '') e.stock = 0;
  const field = (label, k, attrs = '') => `<label class="block"><span class="lbl">${label}</span><input data-f="${k}" ${attrs} value="${esc(e[k] ?? '')}" class="inp mt-1"></label>`;
  const sfield = (label, k, attrs = '') => `<label class="block"><span class="lbl">${label}</span><input data-sf="${k}" ${attrs} value="${esc(e.s[k] ?? '')}" class="inp mt-1"></label>`;
  const chips = e.chips;
  shell(`
    <div class="flex items-center gap-2 mb-3">
      <button data-act="backProducts" class="w-10 h-10 rounded-xl bg-white border border-black/5 grid place-items-center shrink-0" aria-label="رجوع">${adminIcon('arrowR', 'w-5 h-5')}</button>
      <h2 class="font-bold text-base shrink-0">${isNew ? 'إضافة منتج جديد' : 'تعديل المنتج'}</h2>
      ${!isNew ? `<span class="text-[11px] text-ink-500 font-mono truncate min-w-0">${esc(e.id)}</span>
        <button data-act="delProduct" data-id="${esc(e.id)}" class="ms-auto h-9 px-3 rounded-xl bg-sale/10 hover:bg-sale/20 text-sale text-xs font-bold inline-flex items-center gap-1.5 shrink-0">${adminIcon('trash', 'w-4 h-4')}حذف المنتج</button>` : ''}
    </div>
    <div class="bg-white rounded-2xl border border-black/5 p-4 space-y-3">
      <h3 class="font-bold text-sm flex items-center gap-2">${adminIcon('smartphone', 'w-4 h-4 text-brand-700')}المعلومات الأساسية</h3>
      ${field('اسم المنتج *', 'n')}
      <div class="grid grid-cols-2 gap-2.5">
        <label class="block"><span class="lbl">الفئة</span><select data-f="cat" class="inp mt-1" ${isNew ? '' : 'disabled'}>${[['acc', 'إكسسوار'], ['phone', 'هاتف']].map(([k, l]) => `<option value="${k}" ${e.cat === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
        ${field('السعر (د.ج) *', 'p', 'inputmode="numeric"')}
        ${field('السعر القديم', 'o', 'inputmode="numeric"')}
        ${field('المخزون (الكمية)', 'stock', 'inputmode="numeric" type="number" min="0" step="1"')}
      </div>
    </div>
    <div class="catsec-acc ${isPhone ? 'hidden' : ''} bg-white rounded-2xl border border-black/5 p-4 space-y-3 mt-3">
      <h3 class="font-bold text-sm flex items-center gap-2">${adminIcon('box', 'w-4 h-4 text-brand-700')}بيانات الإكسسوار</h3>
      <div class="grid grid-cols-2 gap-2.5">
        <label class="block"><span class="lbl">نوع الإكسسوار</span><select data-f="type" class="inp mt-1">${ACC_TYPES.map(t => `<option value="${t.key}" ${e.type === t.key ? 'selected' : ''}>${esc(t.ar)}</option>`).join('')}</select></label>
        ${field('القدرة (مثال: 25W)', 'watt')}
      </div>
      <label class="block"><span class="lbl">المميزات (مفصولة بفاصلة)</span><input id="chipsAr" value="${esc((chips.ar || []).join(', '))}" class="inp mt-1" placeholder="أصلي، شحن سريع"></label>
      <div class="grid sm:grid-cols-2 gap-2.5">
        <label class="block"><span class="lbl">Points forts (FR)</span><input id="chipsFr" dir="ltr" value="${esc((chips.fr || []).join(', '))}" class="inp mt-1" placeholder="Authentique, Charge rapide"></label>
        <label class="block"><span class="lbl">Highlights (EN)</span><input id="chipsEn" dir="ltr" value="${esc((chips.en || []).join(', '))}" class="inp mt-1" placeholder="Original, Fast charge"></label>
      </div>
      <label class="block"><span class="lbl">الوصف (عربي)</span><textarea id="descAr" rows="3" class="inp !h-auto py-2" placeholder="وصف قصير يظهر في صفحة المنتج">${esc((e.desc || {}).ar || '')}</textarea></label>
      <div class="grid sm:grid-cols-2 gap-2.5">
        <label class="block"><span class="lbl">Description (FR)</span><textarea id="descFr" rows="2" dir="ltr" class="inp !h-auto py-2">${esc((e.desc || {}).fr || '')}</textarea></label>
        <label class="block"><span class="lbl">Description (EN)</span><textarea id="descEn" rows="2" dir="ltr" class="inp !h-auto py-2">${esc((e.desc || {}).en || '')}</textarea></label>
      </div>
      <label class="block"><span class="lbl">المواصفات (سطر لكل خاصية بالشكل: الخاصية : القيمة)</span><textarea id="spLines" rows="4" class="inp !h-auto py-2" placeholder="المنفذ : USB-C&#10;التوافق : هواتف سامسونج">${esc(spToLines(e.sp))}</textarea></label>
    </div>
    <div class="catsec-phone ${isPhone ? '' : 'hidden'} bg-white rounded-2xl border border-black/5 p-4 space-y-3 mt-3">
      <h3 class="font-bold text-sm flex items-center gap-2">${adminIcon('sliders', 'w-4 h-4 text-brand-700')}المواصفات</h3>
      <div class="grid grid-cols-2 gap-2.5">
        ${sfield('الشاشة', 'scr')}${sfield('المعالج', 'chip')}
        ${sfield('الذاكرة RAM (GB)', 'ram', 'inputmode="numeric"')}${sfield('البطارية (mAh)', 'bat', 'inputmode="numeric"')}
        ${sfield('الكاميرا الخلفية', 'cam')}${sfield('الكاميرا الأمامية', 'front')}
        ${sfield('نظام التشغيل', 'os')}${sfield('الشحن', 'chg')}
        ${sfield('الوزن (g)', 'w', 'inputmode="numeric"')}${sfield('مزايا إضافية', 'x')}
      </div>
      <label class="inline-flex items-center gap-2 text-xs font-bold cursor-pointer"><input type="checkbox" data-sf="g5" ${e.s.g5 ? 'checked' : ''} class="w-4 h-4 accent-brand-700">شبكة 5G</label>
    </div>
    <div class="bg-white rounded-2xl border border-black/5 p-4 space-y-3 mt-3">
      <h3 class="font-bold text-sm">الخيارات والشارات</h3>
      <label class="block catsec-phone ${isPhone ? '' : 'hidden'}"><span class="lbl">خيارات التخزين (مفصولة بفاصلة)</span><input id="stInput" value="${esc((e.st || []).map(x => x[0]).join(', '))}" class="inp mt-1" placeholder="128GB, 256GB"></label>
      <div class="flex flex-wrap gap-x-3 gap-y-1.5">
        ${Object.entries(BADGES).map(([k, label]) => `<label class="inline-flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer"><input type="checkbox" data-badge="${k}" ${(e.fl || []).includes(k) ? 'checked' : ''} class="w-4 h-4 accent-brand-700">${label}</label>`).join('')}
        <label class="inline-flex items-center gap-1.5 text-[11px] font-bold text-sale cursor-pointer ms-auto"><input type="checkbox" id="hiddenChk" ${e.hidden ? 'checked' : ''} class="w-4 h-4 accent-[#e5484d]">مخفي من المتجر</label>
      </div>
    </div>
    <div class="bg-white rounded-2xl border border-black/5 p-4 space-y-3 mt-3">
      <h3 class="font-bold text-sm flex items-center gap-2">${adminIcon('image', 'w-4 h-4 text-brand-700')}الصور</h3>
      ${isNew ? `<p class="text-[11px] text-ink-500">احفظ المنتج أولًا ثم أعد فتحه لإضافة الصور.</p>` : `
        <div class="flex gap-2 flex-wrap items-center">
          ${(e.imgs || []).map((src, i) => `<div class="relative w-16 h-20 rounded-xl border border-black/10 overflow-hidden bg-sand"><img src="${esc(src)}" class="w-full h-full object-cover" alt=""><button data-act="delImg" data-i="${i}" class="absolute top-1 end-1 w-6 h-6 rounded-full bg-ink/80 text-white grid place-items-center text-sm leading-none" aria-label="حذف الصورة">×</button></div>`).join('')}
          ${(e.imgs || []).length < 4 ? `<label class="w-16 h-20 rounded-xl border-2 border-dashed border-black/15 hover:border-brand-500 grid place-items-center text-ink-500 cursor-pointer">
            ${adminIcon('image', 'w-5 h-5')}<input type="file" id="imgInput" accept="image/png,image/jpeg,image/webp" class="hidden"></label>` : ''}
        </div>
        <p class="text-[11px] text-ink-500">حتى 4 صور · يتم تصغيرها تلقائيًا · الصورة الأولى تظهر في البطاقات</p>`}
    </div>
    <button data-act="saveEditor" class="mt-3 w-full h-12 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">${isNew ? 'إنشاء المنتج' : 'حفظ التغييرات'}</button>`);
}

/* ------------------------------ settings ------------------------------ */
function renderSettings() {
  const s = settings;
  shell(`<div class="bg-white rounded-2xl border border-black/5 p-4 space-y-4">
    <h2 class="font-bold text-sm">إعدادات المتجر</h2>
    <div class="grid sm:grid-cols-2 gap-3">
      <div><label class="lbl" for="sFreeShip">حد التوصيل المجاني (د.ج)</label><input id="sFreeShip" inputmode="numeric" value="${s.freeShip}" class="inp"></div>
      <div><label class="lbl" for="sWa">رقم واتساب (بدون +)</label><input id="sWa" dir="ltr" inputmode="tel" value="${esc(s.wa)}" class="inp"></div>
      <div><label class="lbl" for="sPromo">كود الخصم</label><input id="sPromo" dir="ltr" value="${esc(s.promoCode)}" class="inp uppercase"></div>
      <div><label class="lbl" for="sPct">نسبة الخصم (%)</label><input id="sPct" inputmode="numeric" value="${s.promoPct}" class="inp"></div>
    </div>
    <div>
      <h3 class="font-bold text-sm mb-2">أسعار التوصيل</h3>
      <div class="space-y-2">
        ${[1, 2, 3, 4].map(z => `<div class="rounded-xl bg-sand/60 p-3">
          <div class="text-xs font-bold mb-1.5">${ZONE_NAMES[z]}</div>
          <div class="grid grid-cols-2 gap-2">
            <label class="text-[11px] font-semibold text-ink-500">إلى المنزل
              <input data-fee="${z}-home" inputmode="numeric" value="${(s.fees[z] || {}).home ?? 0}" class="inp !h-10 mt-0.5"></label>
            <label class="text-[11px] font-semibold text-ink-500">مكتب التوصيل
              <input data-fee="${z}-desk" inputmode="numeric" value="${(s.fees[z] || {}).desk ?? 0}" class="inp !h-10 mt-0.5"></label>
          </div>
        </div>`).join('')}
      </div>
    </div>
    <button data-act="saveSettings" class="w-full h-11 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">حفظ الإعدادات</button>
    <div class="pt-4 border-t border-black/5 space-y-2">
      <a href="/api/admin/backup" download class="w-full h-11 rounded-xl bg-sand hover:bg-brand-50 text-ink-700 text-xs font-bold inline-flex items-center justify-center gap-2">${adminIcon('box', 'w-4 h-4')}تنزيل نسخة احتياطية من قاعدة البيانات</a>
      <p class="text-[11px] text-ink-500 leading-5">تشمل النسخة الطلبات والمنتجات والإعدادات والمخزون (بدون صور المنتجات). نزّلها بشكل دوري واحفظها في مكان آمن.</p>
    </div>
  </div>`);
}

/* ------------------------------ helpers ------------------------------ */
function catalogName(code) {
  const w = (ShopData.WILAYAS.find(x => x[0] === +code) || [])[1];
  return w ? String(code).padStart(2, '0') + ' · ' + w : String(code);
}
function emptyBox(title, sub) {
  return `<div class="bg-white rounded-2xl border border-black/5 p-8 text-center">
    <div class="w-12 h-12 rounded-2xl bg-brand-50 text-brand-700 grid place-items-center mx-auto">${adminIcon('info', 'w-6 h-6')}</div>
    <h3 class="mt-2 font-bold text-sm">${title}</h3><p class="mt-1 text-xs text-ink-500">${sub}</p></div>`;
}
const ICONS = {
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
  cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'
};
const adminIcon = (name, cls = 'w-5 h-5') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

/* ------------------------------ render ------------------------------ */
function render() {
  if (!authed) return renderLogin();
  if (view === 'editor') renderEditor();
  else if (view === 'orders') renderOrders();
  else if (view === 'products') renderProducts();
  else if (view === 'settings') renderSettings();
  else renderDash();
}

/* ------------------------------ events ------------------------------ */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  try {
    if (act === 'tab') { view = el.dataset.v; render(); }
    else if (act === 'logout') { await fetch('/api/admin/logout', {method: 'POST'}); authed = false; renderLogin(); }
    else if (act === 'fStatus') { fStatus = +el.dataset.st; renderOrders(); }
    else if (act === 'setStatus') { await api(`/orders/${encodeURIComponent(id)}/status`, {method: 'PATCH', body: JSON.stringify({status: +el.dataset.st})}); await loadAll(); render(); toast('تم تحديث حالة الطلب'); }
    else if (act === 'delOrder') { if (!confirm('حذف الطلب ' + id + '؟')) return; await api(`/orders/${encodeURIComponent(id)}`, {method: 'DELETE'}); await loadAll(); render(); toast('تم حذف الطلب'); }
    else if (act === 'exportCsv') {
      const list = filteredOrders();
      if (!list.length) { toast('لا توجد طلبات مطابقة للتصدير'); return; }
      const rows = [['id', 'date', 'status', 'name', 'phone', 'wilaya', 'commune', 'address', 'type', 'sub', 'disc', 'fee', 'total', 'items']];
      list.forEach(o => rows.push([o.id, new Date(o.date).toISOString(), STATUS[o.status], o.name, o.phone, o.wilaya, o.commune, o.address, o.type, o.sub, o.disc, o.fee, o.total, o.items.map(i => i.q + 'x ' + i.id).join(' | ')]));
      const csv = '\ufeff' + rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\n');
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([csv], {type: 'text/csv;charset=utf-8'}));
      a.download = 'orders-' + new Date().toISOString().slice(0, 10) + '.csv';
      a.click(); URL.revokeObjectURL(a.href);
      toast('تم تصدير ' + list.length + ' طلب');
    }
    else if (act === 'newProduct') { editing = blankProduct(); view = 'editor'; render(); }
    else if (act === 'editProduct') { const p = products.find(x => x.id === id); if (!p) return; editing = Object.assign({}, p, {_new: false}); view = 'editor'; render(); }
    else if (act === 'backProducts') { view = 'products'; editing = null; render(); }
    else if (act === 'delImg') {
      await api('/products/' + encodeURIComponent(editing.id) + '/images/' + el.dataset.i, {method: 'DELETE'});
      await loadAll(); editing = products.find(x => x.id === editing.id); render(); toast('تم حذف الصورة');
    }
    else if (act === 'saveEditor') {
      const payload = {};
      $$('[data-f]').forEach(el => { if (!el.disabled) payload[el.dataset.f] = el.value; });
      const cat = editing.cat === 'acc' ? 'acc' : 'phone';
      payload.cat = cat;
      payload.p = +payload.p || 0; payload.o = +payload.o || 0; payload.stock = Math.max(0, Math.round(+payload.stock || 0));
      if (cat === 'phone') {
        delete payload.type; delete payload.watt;
        const s = Object.assign({}, editing.s);
        $$('[data-sf]').forEach(el => { s[el.dataset.sf] = el.type === 'checkbox' ? el.checked : (['ram', 'bat', 'w'].includes(el.dataset.sf) ? +el.value || 0 : el.value); });
        payload.s = s;
        payload.st = ($('#stInput').value || '').split(',').map(x => x.trim()).filter(Boolean).map(label => { const ex = (editing.st || []).find(s => s[0] === label); return [label, ex ? ex[1] : 0]; });
        if (!payload.st.length) payload.st = [['128GB', 0]];
      } else {
        payload.st = [['-', 0]];
        payload.type = payload.type || 'charger';
        payload.watt = String(payload.watt || '').trim();
        const split = sel => ($(sel).value || '').split(',').map(x => x.trim()).filter(Boolean);
        payload.chips = {ar: split('#chipsAr'), fr: split('#chipsFr'), en: split('#chipsEn')};
        payload.desc = {ar: $('#descAr').value, fr: $('#descFr').value, en: $('#descEn').value};
        payload.sp = linesToSp($('#spLines').value);
        if (editing.kw) payload.kw = editing.kw;
      }
      payload.fl = $$('[data-badge]').filter(c => c.checked).map(c => c.dataset.badge);
      payload.hidden = $('#hiddenChk').checked;
      if (!payload.n || !payload.n.trim()) { toast('اسم المنتج مطلوب'); return; }
      if (editing._new) await api('/products', {method: 'POST', body: JSON.stringify(payload)});
      else await api('/products/' + encodeURIComponent(editing.id), {method: 'PATCH', body: JSON.stringify(payload)});
      await loadAll(); view = 'products'; editing = null; render(); toast('تم حفظ المنتج');
    }
    else if (act === 'duplicate') {
      await api('/products/' + encodeURIComponent(id) + '/duplicate', {method: 'POST'});
      await loadAll(); render(); toast('تم تكرار المنتج (مخفي)');
    }
    else if (act === 'delProduct') {
      const p = products.find(x => x.id === id);
      if (!p) return;
      if (!confirm('حذف المنتج «' + p.n + '» نهائيًا؟\nسيختفي من المتجر واللوحة، ولا يمكن التراجع عن ذلك.')) return;
      await api('/products/' + encodeURIComponent(id), {method: 'DELETE'});
      if (editing && editing.id === id) { editing = null; view = 'products'; }
      await loadAll(); render(); toast('تم حذف المنتج');
    }
    else if (act === 'saveSettings') {
      const freeShipRaw = $('#sFreeShip').value.trim();
      const freeShip = Number(freeShipRaw);
      const wa = $('#sWa').value.replace(/\D/g, '');
      const promoCode = $('#sPromo').value.trim().toUpperCase();
      const pctRaw = $('#sPct').value.trim();
      const promoPct = Number(pctRaw);
      const fees = {};
      let feesOk = true;
      [1, 2, 3, 4].forEach(z => {
        const h = $(`[data-fee="${z}-home"]`).value.trim(), d = $(`[data-fee="${z}-desk"]`).value.trim();
        const hv = Number(h), dv = Number(d);
        if (h === '' || d === '' || !Number.isFinite(hv) || !Number.isFinite(dv) || hv < 0 || dv < 0) feesOk = false;
        fees[z] = {home: Math.max(0, Math.round(hv || 0)), desk: Math.max(0, Math.round(dv || 0))};
      });
      if (freeShipRaw === '' || !Number.isFinite(freeShip) || freeShip < 0) { toast('حد التوصيل المجاني يجب أن يكون رقمًا موجبًا'); return; }
      if (!/^\d{9,15}$/.test(wa)) { toast('رقم واتساب يجب أن يحتوي على 9 إلى 15 رقمًا (مثال: 213550001234)'); return; }
      if (!/^[A-Z0-9]{3,20}$/.test(promoCode)) { toast('كود الخصم يجب أن يتكون من 3 إلى 20 حرفًا لاتينيًا أو رقمًا'); return; }
      if (pctRaw === '' || !Number.isFinite(promoPct) || promoPct < 0 || promoPct > 100) { toast('نسبة الخصم يجب أن تكون بين 0 و100'); return; }
      if (!feesOk) { toast('أسعار التوصيل يجب أن تكون أرقامًا موجبة'); return; }
      settings = await api('/settings', {method: 'PUT', body: JSON.stringify({
        freeShip: Math.round(freeShip), wa, promoCode, promoPct: Math.round(promoPct), fees
      })});
      render(); toast('تم حفظ الإعدادات');
    }
  } catch (err) { if (err.message !== 'unauthorized') toast('خطأ: ' + err.message); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'orderSearch') { qOrders = e.target.value; renderOrders(); const i = $('#orderSearch'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  if (e.target.id === 'prodSearch') { qProducts = e.target.value; renderProducts(); const i = $('#prodSearch'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
});
async function imageToDataURL(file) {
  const bmp = await createImageBitmap(file);
  const max = 900, scale = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.round(bmp.width * scale));
  cv.height = Math.max(1, Math.round(bmp.height * scale));
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', 0.85);
}
document.addEventListener('change', async e => {
  if (e.target.matches && e.target.matches('[data-f="cat"]')) {
    const cat = e.target.value === 'acc' ? 'acc' : 'phone';
    if (editing) {
      editing.cat = cat;
      const si = $('#stInput');
      /* accessories use the single "-" storage placeholder; phones need real storage options */
      if (cat === 'phone') {
        if (editing._phoneSt && editing._phoneSt.length) editing.st = editing._phoneSt;
        else if (!Array.isArray(editing.st) || !editing.st.length || editing.st[0][0] === '-') editing.st = [['128GB', 0]];
        if (si) si.value = editing.st.map(x => x[0]).join(', ');
      } else {
        const prev = editing.st || [];
        if (prev[0] && prev[0][0] !== '-') editing._phoneSt = prev;
        editing.st = [['-', 0]];
        if (si) si.value = '';
      }
    }
    $$('.catsec-phone').forEach(el => el.classList.toggle('hidden', cat === 'acc'));
    $$('.catsec-acc').forEach(el => el.classList.toggle('hidden', cat !== 'acc'));
    return;
  }
  if (e.target.id !== 'imgInput' || !e.target.files || !e.target.files.length) return;
  const files = [...e.target.files].slice(0, 4 - ((editing && editing.imgs) || []).length);
  for (const file of files) {
    try {
      const data = await imageToDataURL(file);
      await api('/products/' + encodeURIComponent(editing.id) + '/images', {method: 'POST', body: JSON.stringify({data})});
    } catch (err) { toast('تعذر رفع الصورة'); }
  }
  await loadAll(); editing = products.find(x => x.id === editing.id); render(); toast('تمت إضافة الصورة');
});

/* ------------------------------ init ------------------------------ */
(async function init() {
  try { await api('/me'); authed = true; await loadAll(); render(); }
  catch (e) { if (e.message !== 'unauthorized') renderLogin('تعذر الاتصال بالخادم'); }
})();
})();
