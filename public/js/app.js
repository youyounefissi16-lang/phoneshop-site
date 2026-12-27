(() => {
'use strict';

/* ============================== I18N ============================== */
const I18N = {
  ar: {
    dir: 'rtl', brandA: 'زيان', brandB: 'فون', currency: 'د.ج',
    searchPh: 'ابحث عن شاحن، سماعة، بنك طاقة…', popular: 'عمليات بحث شائعة', noResults: 'لا توجد نتائج مطابقة', noResultsSub: 'جرّب كلمة أخرى أو تصفح جميع الإكسسوارات.', results: 'نتيجة',
    deliverTo: 'التوصيل إلى', change: 'تغيير',
    navHome: 'الرئيسية', navCatalog: 'الإكسسوارات', navOffers: 'العروض', navCart: 'السلة', navWish: 'المفضلة',
    filter: 'تصفية', sortPopular: 'الأكثر شعبية', sortPriceAsc: 'الأقل سعرًا', sortPriceDesc: 'الأعلى سعرًا', sortRating: 'الأعلى تقييمًا', sortNewest: 'الأحدث', clearAll: 'مسح الكل', apply: 'تطبيق', showResults: 'عرض النتائج', products: 'منتج', maxPrice: 'السعر الأقصى', ram: 'الذاكرة العشوائية', storage: 'سعة التخزين', features: 'المميزات', g5: 'شبكة 5G', bigBattery: 'بطارية 5000mAh فأكثر', any: 'الكل',
    catAll: 'الكل', catAcc: 'الإكسسوارات', catAllAcc: 'كل الإكسسوارات', catPhones: 'الهواتف', accType: 'نوع الإكسسوار', dealsTitle: 'عروض الإكسسوارات', powerLbl: 'القدرة', phonesTitle: 'هل تبحث عن هاتف؟', phonesSub: 'تشكيلة هواتف ذكية أصلية بضمان الوكيل',
    hero1Badge: 'عرض الأسبوع', hero1Sub: 'وفّر {x} • توصيل مجاني للطلبات فوق {f}', hero1Cta: 'اكتشف العرض',
    hero2Badge: 'متوفر الآن', hero2Sub: 'ضمان الوكيل 12 شهرًا • توصيل سريع', hero2Cta: 'تسوق الآن',
    hero3Badge: 'تشكيلة كاملة', hero3Title: 'كل إكسسوارات هاتفك في مكان واحد', hero3Sub: 'شواحن أصلية، سماعات، بنوك طاقة، أغلفة وكابلات — توصيل إلى جميع الولايات الـ 58.', hero3Cta: 'تصفح الإكسسوارات',
    trust3: 'ضمان 12 شهرًا',
    flash: 'عروض وتخفيضات', flashSub: 'خصومات على إكسسوارات مختارة لفترة محدودة', endsIn: 'تنتهي خلال', soldPct: 'تم بيع {x}%',
    best: 'الأكثر مبيعًا', bestSub: 'إكسسوارات يثق بها زبائننا هذا الأسبوع', viewAll: 'عرض الكل',
    under10: 'أقل من 10,000 د.ج', under10Sub: 'إكسسوارات أصلية بأسعار في المتناول', newArr: 'وصل حديثًا', newArrSub: 'أحدث الإكسسوارات الأصلية في المتجر', shopByType: 'تسوق حسب النوع', shopByBrand: 'تسوق حسب العلامة', reviewsT: 'ماذا يقول زبائننا', reviewsSub: 'آراء حقيقية من مختلف الولايات', faqT: 'أسئلة شائعة', faqSub: 'كل ما تحتاج معرفته قبل الطلب',
    bBestseller: 'الأكثر مبيعًا', bNew: 'جديد', bBudget: 'اقتصادي', bDz: 'علامة جزائرية',
    addToCart: 'أضف إلى السلة', buyNow: 'اشترِ الآن', inStock: 'متوفر في المخزون', inStockN: 'متوفر: {x}', outOfStock: 'نفد المخزون', onlyLeft: 'باقي {x} قطع فقط', color: 'اللون', storageLbl: 'السعة', free: 'مجاني', warranty: 'ضمان الوكيل 12 شهرًا', tabDesc: 'الوصف', tabSpecs: 'المواصفات', tabReviews: 'التقييمات', keySpecs: 'أبرز المواصفات', sold: 'تم بيع', front: 'الأمامي', back: 'الخلفي', askWa: 'استفسر عبر واتساب', related: 'قد يعجبك أيضًا',
    spPrice: 'السعر', spScreen: 'الشاشة', spChip: 'المعالج', spRam: 'الذاكرة العشوائية', spStorage: 'التخزين', spBattery: 'البطارية', spCamera: 'الكاميرا الخلفية', spFront: 'الكاميرا الأمامية', spOs: 'نظام التشغيل', spNetwork: 'الشبكة', spWeight: 'الوزن', spExtras: 'مزايا إضافية', spRating: 'التقييم',
    cartTitle: 'سلة المشتريات', cartEmpty: 'سلتك فارغة', cartEmptySub: 'أضف إكسسواراتك المفضلة واستمتع بتوصيل سريع إلى ولايتك.', shopNow: 'تسوق الآن', subtotal: 'المجموع الفرعي', delivery: 'التوصيل', total: 'الإجمالي', discount: 'التخفيض', checkout: 'إتمام الطلب', freeShipAdd: 'أضف {x} للحصول على توصيل مجاني', freeShipDone: 'رائع! طلبك مؤهل للتوصيل المجاني', remove: 'حذف', promoPh: 'أدخل الكود', promoOk: 'تم تطبيق الكود بنجاح', promoBad: 'الكود غير صالح', promoHint: 'جرّب الكود: ZAYEN10', estDelivery: 'التوصيل إلى {w}',
    coTitle: 'إتمام الطلب', coDeliveryInfo: 'معلومات التوصيل', summary: 'ملخص الطلب', fullName: 'الاسم الكامل', fullNamePh: 'مثال: محمد أمين', phone: 'رقم الهاتف', phoneErr: 'أدخل رقمًا جزائريًا صحيحًا (05 / 06 / 07)', wilaya: 'الولاية', commune: 'البلدية', communePh: 'اكتب اسم بلديتك', address: 'العنوان', addressPh: 'الحي، الشارع، رقم المنزل', deliveryType: 'طريقة التوصيل', home: 'توصيل إلى المنزل', homeDesc: 'يصلك الطلب إلى باب منزلك', desk: 'مكتب التوصيل', deskDesc: 'استلم من مكتب شركة التوصيل', placeOrder: 'تأكيد الطلب', required: 'هذا الحقل مطلوب', etaLabel: 'مدة التوصيل', courier: 'شركة التوصيل',
    okTitle: 'تم تسجيل طلبك بنجاح!', okSub: 'سنتصل بك قريبًا لتأكيد الطلب.', orderNo: 'رقم الطلب', copied: 'تم النسخ', waConfirm: 'تأكيد عبر واتساب', continueShop: 'متابعة التسوق',
    cmpTitle: 'مقارنة المنتجات', compare: 'المقارنة', cmpFull: 'يمكنك مقارنة 3 منتجات كحد أقصى', cmpEmpty: 'أضف منتجين أو أكثر للمقارنة', cmpBest: 'الأفضل', cmpClear: 'مسح', cmpNow: 'قارن الآن',
    wishTitle: 'المفضلة', wishEmpty: 'قائمة المفضلة فارغة', wishEmptySub: 'اضغط على أيقونة القلب لحفظ المنتجات التي تعجبك.',
    tAdded: 'تمت الإضافة إلى السلة', tWishAdd: 'تمت الإضافة إلى المفضلة', tWishRem: 'تمت الإزالة من المفضلة', tCmpAdd: 'تمت الإضافة للمقارنة', tCmpRem: 'تمت الإزالة من المقارنة', tWilaya: 'تم تحديث ولاية التوصيل', tCopied: 'تم نسخ رقم الطلب',
    fAbout: 'متجر جزائري متخصص في إكسسوارات الهواتف الأصلية — شواحن، سماعات، بنوك طاقة، أغلفة وكابلات — مع تشكيلة هواتف ذكية وتوصيل سريع إلى 58 ولاية.', fLinks: 'روابط سريعة', fRights: 'جميع الحقوق محفوظة', fMade: 'صُنع في الجزائر',
    wilayaTitle: 'اختر ولاية التوصيل', wilayaSearch: 'ابحث عن ولايتك…', daysAgo: 'منذ {x} أيام', close: 'إغلاق', waOrder: 'مرحبًا زيان فون، أؤكد طلبي رقم {id}', waAsk: 'مرحبًا، أود الاستفسار عن {n}', orderErr: 'تعذر إرسال الطلب. تحقق من الاتصال وحاول مجددًا.',
    stockErr: 'الكمية المطلوبة من «{n}» لم تعد متوفرة. حدّثنا السلة، يرجى المراجعة.', maxStock: 'الكمية القصوى المتوفرة في المخزون: {x}', cartAdjusted: 'تم تحديث الكميات حسب المخزون المتوفر', qtyDec: 'إنقاص الكمية', qtyInc: 'زيادة الكمية', share: 'مشاركة'
  }
};
const TITLES = {ar: 'زيان فون Zayen Phone — إكسسوارات الهواتف الأصلية في الجزائر'};
const POPULAR = ['شواحن', 'سماعات', 'بنوك طاقة', 'كابلات', 'أغلفة'];

/* ============================== HELPERS ============================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[m]));
const L3 = (ar, fr, en) => ({ar, fr, en});
let L = 'ar';
const t = k => (I18N[L] && I18N[L][k] !== undefined) ? I18N[L][k] : (I18N.ar[k] !== undefined ? I18N.ar[k] : k);
const tr = o => !o ? '' : (o[L] ?? o.ar ?? o.en ?? '');
const money = n => Math.round(n).toLocaleString(L === 'fr' ? 'fr-FR' : 'en-US') + ' ' + t('currency');
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s.+]/gu, ' ').replace(/\s+/g, ' ').trim();
const KEY = 'zayen_store_v1';

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const f = v => { v = amt >= 0 ? v + (255 - v) * amt : v * (1 + amt); return Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'); };
  return '#' + f(n >> 16) + f((n >> 8) & 255) + f(n & 255);
}
function lum(hex) { const n = parseInt(hex.slice(1), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; }

/* ============================== ICONS ============================== */
const ICONS = {
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  bag: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
  heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  grid: '<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  chevR: '<path d="m9 18 6-6-6-6"/>',
  chevD: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
  minus: '<path d="M5 12h14"/>',
  trash: '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>',
  card: '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
  cash: '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
  box: '<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  sliders: '<path d="M4 21v-7"/><path d="M4 10V3"/><path d="M12 21v-9"/><path d="M12 8V3"/><path d="M20 21v-5"/><path d="M20 12V3"/><path d="M2 14h4"/><path d="M10 8h4"/><path d="M18 16h4"/>',
  arrowR: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
  layers: '<path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/>',
  smartphone: '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
  battery: '<rect width="16" height="10" x="2" y="7" rx="2"/><path d="M22 11v2"/>',
  headphones: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
  cable: '<path d="M4 9a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M9 12h6"/><path d="M15 9a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2z"/>',
  cpu: '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  memory: '<path d="M6 19v-3"/><path d="M10 19v-3"/><path d="M14 19v-3"/><path d="M18 19v-3"/><path d="M8 11V9"/><path d="M16 11V9"/><path d="M12 11V9"/><path d="M20 15V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2Z"/>',
  msg: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  copy: '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
  lock: '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  refresh: '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>',
  fb: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  ig: '<rect width="20" height="20" x="2" y="2" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/>',
  tt: '<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',
  wa: '<path fill="currentColor" stroke="none" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.36 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.34.07.13.07.72-.17 1.4z"/>'
};
const icon = (name, cls = '') => `<svg class="w-5 h-5 ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
function hydrateIcons() { $$('[data-ico]').forEach(el => { el.outerHTML = icon(el.dataset.ico, el.className); }); }
const star = fill => `<svg class="w-3.5 h-3.5 ${fill ? 'text-amber-400 fill-current' : 'text-black/15'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${ICONS.star}</svg>`;
const stars = n => Array.from({length: 5}, (_, i) => star(i < Math.round(n))).join('');

/* ============================== DATA ============================== */
const {WILAYAS, ZONES, ACC_TYPES, C, REVIEWS, FAQ} = ShopData;
const typeObj = k => ACC_TYPES.find(t => t.key === k) || ACC_TYPES[0];
const typeName = k => { const t = typeObj(k); return t[L] || t.ar; };
const PRICE_CAP = {acc: 20000, phone: 350000};
const capOf = c => PRICE_CAP[c] || PRICE_CAP.acc;
let PRODUCTS = [];
let FREE_SHIP = 15000, WA = '213550001234', PROMO = 'ZAYEN10', PROMO_PCT = 10;
const byId = id => PRODUCTS.find(p => p.id === id);
const accList = () => PRODUCTS.filter(p => p.cat === 'acc');
const phoneList = () => PRODUCTS.filter(p => p.cat === 'phone');

const bestSellers = () => accList().slice().sort((a, b) => b.sold - a.sold).slice(0, 8);
const under10 = () => accList().filter(p => p.p < 10000).sort((a, b) => b.sold - a.sold);
const newArrivals = () => accList().slice().sort((a, b) => (b.year - a.year) || (b.sold - a.sold)).slice(0, 8);
const flashItems = () => {
  const deals = accList().filter(p => p.o && p.o > p.p).sort((a, b) => ((b.o - b.p) / b.o) - ((a.o - a.p) / a.o));
  return deals.length ? deals : accList().filter(p => p.fl && p.fl.includes('flash'));
};
const related = p => PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat && (p.cat !== 'acc' || x.type === p.type)).concat(PRODUCTS.filter(x => x.id !== p.id && x.cat === p.cat && (p.cat !== 'acc' || x.type !== p.type))).sort((a, b) => Math.abs(a.p - p.p) - Math.abs(b.p - p.p)).slice(0, 6);

async function api(path, opts) {
  const res = await fetch('/api' + path, Object.assign({headers: {'Content-Type': 'application/json'}}, opts || {}));
  let data = null;
  try { data = await res.json(); } catch (e) {}
  if (!res.ok) { const err = new Error('HTTP ' + res.status); err.status = res.status; err.data = data; throw err; }
  return data;
}
async function loadProducts() {
  try {
    const [data, settings] = await Promise.all([api('/products'), api('/settings')]);
    PRODUCTS = data.products || [];
    if (settings) {
      if (settings.freeShip) FREE_SHIP = settings.freeShip;
      if (settings.wa) WA = settings.wa;
      if (settings.promoCode) PROMO = settings.promoCode;
      if (settings.promoPct) PROMO_PCT = settings.promoPct;
      if (settings.fees) Object.entries(settings.fees).forEach(([z, fee]) => { if (ZONES[z]) { ZONES[z].home = fee.home; ZONES[z].desk = fee.desk; } });
    }
  } catch (e) {
    /* offline fallback: keep the built-in catalog so the page still renders */
    PRODUCTS = ShopData.PHONES.concat(ShopData.ACCS).map(p => Object.assign({stock: 10}, p));
  }
}


/* ============================== STATE ============================== */
const state = {
  lang: 'ar', view: 'home', cat: 'acc',
  f: {max: PRICE_CAP.acc, type: '', ram: 0, st: 0, g5: false, bat: false, deals: false, sort: 'pop'},
  cart: [], wish: [], cmp: [], orders: [],
  wilaya: 16, deliveryType: 'home',
  pd: null, co: null
};

function save() {
  try { localStorage.setItem(KEY, JSON.stringify({lang: state.lang, cart: state.cart, wish: state.wish, cmp: state.cmp, orders: state.orders, wilaya: state.wilaya, deliveryType: state.deliveryType})); } catch (e) {}
}
function load() {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!s) return;
    if (Array.isArray(s.cart)) state.cart = s.cart.filter(ci => { const p = byId(ci.id); return p && p.c[ci.c] && p.st[ci.s] && ci.q > 0 && stockOf(p) > 0; }).map(ci => ({k: ci.k, id: ci.id, c: ci.c, s: ci.s, q: Math.min(stockOf(byId(ci.id)), ci.q | 0)}));
    if (Array.isArray(s.wish)) state.wish = s.wish.filter(id => byId(id));
    if (Array.isArray(s.cmp)) state.cmp = s.cmp.filter(id => byId(id)).slice(0, 3);
    if (Array.isArray(s.orders)) state.orders = s.orders.filter(o => o && o.id && Array.isArray(o.items));
    if (s.wilaya >= 1 && s.wilaya <= 58) state.wilaya = s.wilaya | 0;
    if (s.deliveryType === 'desk') state.deliveryType = 'desk';
  } catch (e) {}
}
/* Stock is tracked per product (all colour/storage variants share one counter). */
function stockOf(p) { return Math.max(0, Math.round(+(p && p.stock) || 0)); }
function cartQtyOf(id) { return state.cart.reduce((s, ci) => s + (ci.id === id ? ci.q : 0), 0); }
/* Drop deleted/hidden/out-of-stock lines and clamp every quantity to the stock left for that product. */
function syncCartStock() {
  let changed = false;
  const left = {};
  const out = [];
  for (const ci of state.cart) {
    const p = byId(ci.id);
    if (!p || !p.c[ci.c] || !p.st[ci.s] || ci.q <= 0) { changed = true; continue; }
    const room = stockOf(p) - (left[p.id] || 0);
    if (room <= 0) { changed = true; continue; }
    const q = Math.min(ci.q, room);
    if (q !== ci.q) changed = true;
    left[p.id] = (left[p.id] || 0) + q;
    out.push(q === ci.q ? ci : Object.assign({}, ci, {q}));
  }
  if (changed) { state.cart = out; save(); updateBadges(); }
  return changed;
}

const wilayaRow = code => WILAYAS.find(w => w[0] === +code) || WILAYAS[15];
const wilayaZone = code => wilayaRow(code)[3];
const wilayaName = code => { const w = wilayaRow(code); return L === 'ar' ? w[1] : w[2]; };
const wilayaLabel = code => String(wilayaRow(code)[0]).padStart(2, '0') + ' · ' + wilayaName(code);

/* ============================== PRODUCT ARTWORK (SVG) ============================== */
let uidN = 0;
const lens = (x, y, r, ring) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${ring}"/><circle cx="${x}" cy="${y}" r="${r * .72}" fill="#0b0d10"/><circle cx="${x}" cy="${y}" r="${r * .36}" fill="#18222e"/><circle cx="${x - r * .25}" cy="${y - r * .25}" r="${r * .14}" fill="#7aa2c8" opacity=".9"/>`;

function phoneFront(p, c, uid) {
  const isApple = String(p.n || '').toLowerCase().includes('iphone');
  const rx = p.sq ? 14 : 30;
  const [w1, w2, w3] = p.wall;
  return `<svg viewBox="0 0 200 400" direction="ltr" class="w-full h-full drop-shadow-[0_10px_14px_rgba(0,0,0,.2)]" role="img" aria-label="${esc(p.n)}">
  <defs>
    <linearGradient id="w${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${w1}"/><stop offset=".55" stop-color="${w2}"/><stop offset="1" stop-color="${w3}"/></linearGradient>
    <linearGradient id="f${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${shade(c, -.3)}"/><stop offset=".5" stop-color="${shade(c, .15)}"/><stop offset="1" stop-color="${shade(c, -.4)}"/></linearGradient>
    <radialGradient id="g${uid}" cx=".25" cy=".2" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".42"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="182" y="96" width="2.6" height="34" rx="1.3" fill="${shade(c, -.4)}"/><rect x="15.4" y="80" width="2.6" height="22" rx="1.3" fill="${shade(c, -.4)}"/>
  <rect x="18" y="8" width="164" height="380" rx="${rx}" fill="url(#f${uid})"/>
  <rect x="21" y="11" width="158" height="374" rx="${rx - 3}" fill="#09090b"/>
  <rect x="24" y="14" width="152" height="368" rx="${rx - 6}" fill="url(#w${uid})"/>
  <circle cx="150" cy="300" r="88" fill="${w3}" opacity=".5"/>
  <circle cx="52" cy="236" r="72" fill="${w1}" opacity=".45"/>
  <path d="M24 318C70 262 128 372 176 296V382H24Z" fill="#000" opacity=".2"/>
  <rect x="24" y="14" width="152" height="368" rx="${rx - 6}" fill="url(#g${uid})"/>
  <text x="100" y="108" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="46" font-weight="600" fill="#fff" letter-spacing="-1.5">${isApple ? '9:41' : '10:08'}</text>
  ${isApple ? '<rect x="75" y="26" width="50" height="15" rx="7.5" fill="#000"/>' : '<circle cx="100" cy="33" r="4.8" fill="#000"/>'}
  <rect x="68" y="370" width="64" height="4" rx="2" fill="#fff" opacity=".75"/>
</svg>`;
}

function phoneBack(p, c, uid) {
  const rx = p.sq ? 14 : 30;
  const light = shade(c, .16), dark = shade(c, -.28), darker = shade(c, -.5);
  const st = p.camS;
  const bump = (x, y, w, h, r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${light}" stroke="${dark}" stroke-opacity=".35"/>`;
  let mod = '';
  if (st === 'vertical') mod = lens(48, 46, 13, dark) + lens(48, 80, 13, dark) + lens(48, 114, 13, dark) + '<circle cx="48" cy="143" r="4.5" fill="#f3e6b3"/>';
  else if (st === 'ultra') mod = lens(46, 42, 11, dark) + lens(46, 72, 11, dark) + lens(46, 102, 11, dark) + lens(46, 132, 11, dark) + '<circle cx="70" cy="56" r="4" fill="#b91c1c" opacity=".8"/><circle cx="70" cy="86" r="4.5" fill="#f3e6b3"/>';
  else if (st === 'apple2') mod = bump(30, 24, 72, 72, 20) + lens(50, 44, 13, '#1b1d21') + lens(82, 76, 13, '#1b1d21') + '<circle cx="82" cy="42" r="5" fill="#f3e6b3"/>';
  else if (st === 'apple3') mod = bump(30, 24, 74, 74, 20) + lens(51, 45, 13, '#1b1d21') + lens(51, 77, 13, '#1b1d21') + lens(82, 61, 13, '#1b1d21') + '<circle cx="83" cy="38" r="5" fill="#f3e6b3"/><circle cx="83" cy="85" r="4.5" fill="#2b2f36"/>';
  else if (st === 'ring') mod = `<circle cx="70" cy="68" r="46" fill="${light}" stroke="${dark}" stroke-opacity=".4"/><circle cx="70" cy="68" r="45" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1.5"/>` + lens(54, 52, 11, dark) + lens(86, 52, 11, dark) + lens(54, 84, 11, dark) + lens(86, 84, 11, dark) + '<circle cx="70" cy="68" r="3.5" fill="#f3e6b3"/>';
  else if (st === 'bar') mod = bump(28, 26, 104, 56, 18) + lens(50, 54, 13, dark) + lens(82, 54, 13, dark) + '<circle cx="112" cy="44" r="6" fill="#0b0d10"/><circle cx="112" cy="66" r="4.5" fill="#f3e6b3"/>';
  else mod = bump(30, 24, 78, 78, 18) + lens(52, 46, 13, dark) + lens(52, 80, 13, dark) + lens(82, 52, 7.5, dark) + lens(82, 74, 7.5, dark) + '<circle cx="82" cy="91" r="3.5" fill="#f3e6b3"/>';
  const brandTxt = '';
  return `<svg viewBox="0 0 200 400" direction="ltr" class="w-full h-full drop-shadow-[0_10px_14px_rgba(0,0,0,.2)]" role="img" aria-label="${esc(p.n)}">
  <defs>
    <linearGradient id="b${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".45" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
    <linearGradient id="s${uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></linearGradient>
  </defs>
  <rect x="182" y="96" width="2.6" height="34" rx="1.3" fill="${shade(c, -.4)}"/><rect x="15.4" y="80" width="2.6" height="22" rx="1.3" fill="${shade(c, -.4)}"/>
  <rect x="18" y="8" width="164" height="380" rx="${rx}" fill="url(#b${uid})"/>
  <rect x="18" y="8" width="164" height="380" rx="${rx}" fill="url(#s${uid})"/>
  <rect x="19" y="9" width="162" height="378" rx="${rx - 1}" fill="none" stroke="#fff" stroke-opacity=".28"/>
  ${mod}${brandTxt}
</svg>`;
}

function accSVG(p, c, uid) {
  const light = shade(c, .18), dark = shade(c, -.3);
  const ink = lum(c) > .6 ? '#1d1f23' : '#ffffff';
  const defs = `<defs><linearGradient id="a${uid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${light}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="s${uid}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient></defs>`;
  let body = '';
  if (p.type === 'charger') body = `<rect x="78" y="24" width="9" height="36" rx="4.5" fill="#c8ccd3"/><rect x="113" y="24" width="9" height="36" rx="4.5" fill="#c8ccd3"/>
    <rect x="56" y="54" width="88" height="108" rx="22" fill="url(#a${uid})"/><rect x="56" y="54" width="88" height="108" rx="22" fill="url(#s${uid})"/>
    <rect x="88" y="143" width="24" height="7" rx="3.5" fill="#0b0d10"/>
    <path d="M104 72 90 100h11l-3 22 14-28h-11z" fill="${ink}" opacity=".9"/>
    <text x="100" y="138" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="9" font-weight="800" fill="${ink}" opacity=".7">${esc(p.watt || '')}</text>`;
  else if (p.type === 'powerbank') body = `<rect x="48" y="28" width="104" height="148" rx="24" fill="url(#a${uid})"/><rect x="48" y="28" width="104" height="148" rx="24" fill="url(#s${uid})"/>
    <rect x="68" y="42" width="18" height="6" rx="3" fill="#0b0d10"/><rect x="92" y="43" width="12" height="4.5" rx="2.2" fill="#0b0d10"/>
    <circle cx="74" cy="68" r="2.2" fill="#a78bfa"/><circle cx="82" cy="68" r="2.2" fill="#a78bfa"/><circle cx="90" cy="68" r="2.2" fill="#a78bfa"/><circle cx="98" cy="68" r="2.2" fill="${ink}" opacity=".3"/>
    <text x="100" y="128" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="22" font-weight="800" fill="${ink}" opacity=".92">20000</text>
    <text x="100" y="144" text-anchor="middle" font-family="'Plus Jakarta Sans',sans-serif" font-size="7.5" font-weight="700" letter-spacing="1.5" fill="${ink}" opacity=".6">mAh · 22.5W</text>`;
  else if (p.type === 'earbuds') body = `<rect x="38" y="96" width="124" height="68" rx="34" fill="url(#a${uid})"/><rect x="38" y="96" width="124" height="68" rx="34" fill="url(#s${uid})"/>
    <path d="M38 122v-12a34 34 0 0 1 34-34h56a34 34 0 0 1 34 34v12z" fill="${light}"/><rect x="38" y="120" width="124" height="3.5" fill="${dark}" opacity=".35"/>
    <circle cx="76" cy="100" r="15" fill="#f6f7f8"/><rect x="69" y="104" width="9" height="28" rx="4.5" fill="#f6f7f8"/>
    <circle cx="124" cy="100" r="15" fill="#f6f7f8"/><rect x="122" y="104" width="9" height="28" rx="4.5" fill="#f6f7f8"/>
    <circle cx="100" cy="148" r="2.6" fill="#a78bfa"/>`;
  else if (p.type === 'case') body = `<rect x="56" y="16" width="88" height="168" rx="24" fill="url(#a${uid})"/><rect x="56" y="16" width="88" height="168" rx="24" fill="url(#s${uid})"/>
    <rect x="66" y="26" width="38" height="38" rx="12" fill="${ink}" opacity=".22" stroke="${dark}" stroke-opacity=".35"/>
    <circle cx="100" cy="104" r="23" fill="none" stroke="${ink}" stroke-opacity=".6" stroke-width="5"/><rect x="96.5" y="133" width="7" height="17" rx="3.5" fill="${ink}" opacity=".6"/>`;
  else body = `<circle cx="100" cy="96" r="52" fill="none" stroke="${c}" stroke-width="9"/><circle cx="100" cy="96" r="43" fill="none" stroke="${light}" stroke-width="3" opacity=".6"/>
    <rect x="47" y="124" width="16" height="30" rx="4" fill="#cfd4da"/><rect x="51" y="152" width="8" height="13" rx="2" fill="#9aa1aa"/>
    <rect x="137" y="124" width="16" height="30" rx="4" fill="#cfd4da"/><rect x="141" y="152" width="8" height="13" rx="2" fill="#9aa1aa"/>`;
  return `<svg viewBox="0 0 200 200" direction="ltr" class="w-full h-full drop-shadow-[0_10px_14px_rgba(0,0,0,.18)]" role="img" aria-label="${esc(p.n)}">${defs}${body}</svg>`;
}
function renderProduct(p, ci = 0, view = 'front') {
  const c = (p.c[ci] || p.c[0])[0];
  const uid = 'u' + (++uidN);
  if (p.imgs && p.imgs.length) return `<img src="${esc(p.imgs[0])}" alt="${esc(p.n)}" loading="lazy" class="w-full h-full object-contain">`;
  if (p.cat === 'acc') return accSVG(p, c, uid);
  return view === 'back' ? phoneBack(p, c, uid) : phoneFront(p, c, uid);
}
function starPoints(cx, cy, R, r) { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r : R; pts.push((cx + rad * Math.cos(a)).toFixed(2) + ',' + (cy + rad * Math.sin(a)).toFixed(2)); } return pts.join(' '); }
function flagSVG(cls = 'w-5 h-3.5') {
  const id = 'fl' + (++uidN);
  return `<svg viewBox="0 0 36 24" class="${cls} rounded-[2px] shadow-sm shrink-0" role="img" aria-label="Algeria"><defs><linearGradient id="${id}" x1="0" x2="1" y1="0" y2="0"><stop offset="0.5" stop-color="#006233"/><stop offset="0.5" stop-color="#fff"/></linearGradient></defs><rect width="36" height="24" fill="#fff"/><rect width="18" height="24" fill="#006233"/><circle cx="18" cy="12" r="6" fill="#d21034"/><circle cx="19.5" cy="12" r="4.8" fill="url(#${id})"/><polygon points="${starPoints(19.6, 12, 2.9, 1.15)}" fill="#d21034"/></svg>`;
}

/* ============================== UI PIECES ============================== */
function chipsOf(p) {
  if (p.cat === 'acc') return ((p.chips && (p.chips[L] || p.chips.ar)) || []).slice(0, 2);
  return [`${p.s.ram}GB / ${p.st[0][0]}`, `${p.s.bat} mAh`, p.s.g5 ? '5G' : '4G'];
}
function badgeHTML(p) {
  const f = p.fl || [];
  if (f.includes('best')) return `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">${t('bBestseller')}</span>`;
  if (f.includes('new')) return `<span class="px-2 py-0.5 rounded-full bg-brand-100 text-brand-800 text-[10px] font-bold">${t('bNew')}</span>`;
  if (f.includes('dz')) return `<span class="px-2 py-0.5 rounded-full bg-brand-700 text-white text-[10px] font-bold inline-flex items-center gap-1">${flagSVG('w-3.5 h-2.5')}${t('bDz')}</span>`;
  if (f.includes('budget')) return `<span class="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-bold">${t('bBudget')}</span>`;
  return '';
}
function card(p, o = {}) {
  const liked = state.wish.includes(p.id), inCmp = state.cmp.includes(p.id);
  const disc = p.o ? Math.round((1 - p.p / p.o) * 100) : 0;
  const stock = stockOf(p), out = stock <= 0;
  return `<article class="group relative bg-white rounded-2xl border border-black/[.06] shadow-card hover:shadow-float transition-shadow flex flex-col overflow-hidden">
  <div class="relative">
    <button data-act="open" data-id="${p.id}" class="block w-full aspect-[10/10.5] bg-gradient-to-b from-[#f7f5fb] to-white p-3 sm:p-4" aria-label="${esc(p.n)}"><div class="w-full h-full transition-transform duration-300 group-hover:scale-105">${renderProduct(p, 0, 'front')}</div></button>
    <div class="absolute top-2 start-2 flex flex-col items-start gap-1 pointer-events-none">
      ${disc ? `<span class="px-2 py-0.5 rounded-full bg-sale text-white text-[10px] sm:text-[11px] font-bold">-${disc}%</span>` : ''}
      ${badgeHTML(p)}
    </div>
    <button data-act="like" data-id="${p.id}" class="like-btn ${liked ? 'is-on' : ''} absolute top-2 end-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur border border-black/5 grid place-items-center" aria-label="${t('wishTitle')}" aria-pressed="${liked}">${icon('heart', 'w-4 h-4')}</button>
    <button data-act="cmp" data-id="${p.id}" class="cmp-btn ${inCmp ? 'is-on' : ''} absolute bottom-2 end-2 w-7 h-7 rounded-lg border border-black/5 grid place-items-center" aria-label="${t('compare')}" aria-pressed="${inCmp}">${icon('layers', 'w-3.5 h-3.5')}</button>
    ${o.sold > 0 ? `<div class="absolute bottom-2 start-2 end-11 pointer-events-none"><span class="px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold">${t('soldPct').replace('{x}', o.sold)}</span><div class="mt-1 h-1 rounded-full bg-black/10 overflow-hidden"><div class="h-full bg-amber-500 rounded-full" style="width:${Math.min(100, o.sold)}%"></div></div></div>` : ''}
  </div>
  <div class="p-3 flex-1 flex flex-col">
    <div class="flex items-center justify-end gap-1">
      <span class="inline-flex items-center gap-0.5 text-[10px] sm:text-[11px] font-semibold text-ink-700 shrink-0">${star(true)}${p.r.toFixed(1)}</span>
    </div>
    <h3 class="mt-0.5 font-bold text-[13px] sm:text-sm leading-snug line-clamp-1"><button data-act="open" data-id="${p.id}" class="text-start hover:text-brand-700 transition">${esc(p.n)}</button></h3>
    <div class="mt-1.5 flex flex-wrap gap-1 min-h-[42px] content-start">${chipsOf(p).map(c => `<span class="px-1.5 py-0.5 rounded-md bg-sand text-[10px] text-ink-700 font-medium">${esc(c)}</span>`).join('')}</div>
    <div class="mt-auto pt-2">
      <div class="flex items-baseline gap-1.5 flex-wrap">
        <span class="font-extrabold text-[15px] sm:text-base">${money(p.p)}</span>
        ${p.o ? `<span class="text-[11px] text-ink-300 line-through">${money(p.o)}</span>` : ''}
      </div>
      <div class="mt-1 text-[10px] font-semibold ${out ? 'text-sale' : (stock <= 5 ? 'text-amber-700' : 'text-brand-700')}">${out ? t('outOfStock') : t('inStockN').replace('{x}', stock)}</div>
      <button data-act="add" data-id="${p.id}" ${out ? 'disabled' : ''} class="mt-2 w-full h-9 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition ${out ? 'bg-ink-300 text-white cursor-not-allowed' : 'bg-brand-700 hover:bg-brand-800 active:scale-[.98] text-white'}">${icon(out ? 'x' : 'plus', 'w-4 h-4')}<span>${out ? t('outOfStock') : t('addToCart')}</span></button>
    </div>
  </div>
</article>`;
}
const emptyState = (title, sub, act, btn, ico = 'bag', attrs = '') => `<div class="col-span-full bg-white rounded-3xl border border-black/5 p-8 sm:p-12 text-center">
  <div class="w-14 h-14 rounded-2xl bg-brand-50 text-brand-700 grid place-items-center mx-auto">${icon(ico, 'w-7 h-7')}</div>
  <h3 class="mt-3 font-bold text-base">${title}</h3><p class="mt-1 text-xs sm:text-sm text-ink-500 max-w-sm mx-auto">${sub}</p>
  ${act ? `<button data-act="${act}" ${attrs} class="mt-4 h-11 px-5 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">${btn}</button>` : ''}
</div>`;
const sec = (title, sub, more, body) => `<section class="px-3 sm:px-0">
  <div class="flex items-end justify-between gap-3 mb-3">
    <div><h2 class="text-lg sm:text-xl font-bold">${title}</h2>${sub ? `<p class="text-xs text-ink-500 mt-0.5">${sub}</p>` : ''}</div>
    ${more ? `<button data-act="${more.a}" ${more.d || ''} class="text-xs font-bold text-brand-700 hover:text-brand-800 inline-flex items-center gap-1 shrink-0">${t('viewAll')}${icon('chevR', 'w-4 h-4 dirflip')}</button>` : ''}
  </div>${body}</section>`;
const track = items => `<div class="flex gap-3 overflow-x-auto no-scrollbar snap-x -mx-3 px-3 sm:mx-0 sm:px-0 py-1">${items.map(p => `<div class="min-w-[160px] sm:min-w-[190px] lg:min-w-[205px] snap-start">${card(p)}</div>`).join('')}</div>`;

/* ============================== HOME ============================== */
function heroSlides() {
  const accs = accList();
  const deal = accs.filter(p => p.o && p.o > p.p).sort((a, b) => (b.o - b.p) - (a.o - a.p))[0];
  const feat = accs.find(p => p.id !== (deal && deal.id)) || accs[0];
  const art = p => `<div class="w-full floaty">${renderProduct(p, 0, 'front')}</div>`;
  const slides = [];
  if (deal) slides.push({
    badge: t('hero1Badge'), title: deal.n,
    sub: t('hero1Sub').replace('{x}', money(deal.o - deal.p)).replace('{f}', money(FREE_SHIP)),
    price: deal.p, old: deal.o, cta: t('hero1Cta'), act: 'open', id: deal.id,
    bg: 'from-[#1a1033] via-[#3b1f6a] to-[#6d28d9]', art: art(deal)
  });
  if (feat) slides.push({
    badge: t('hero2Badge'), title: feat.n, sub: t('hero2Sub'),
    price: feat.p, old: feat.o || 0, cta: t('hero2Cta'), act: 'open', id: feat.id,
    bg: 'from-[#0f172a] via-[#312e81] to-[#6d28d9]', art: art(feat)
  });
  slides.push({
    badge: t('hero3Badge'), title: t('hero3Title'), sub: t('hero3Sub'), cta: t('hero3Cta'), act: 'nav', view: 'catalog',
    bg: 'from-[#1e1b4b] via-[#4c1d95] to-[#7c3aed]',
    art: `<div class="w-24 h-24 sm:w-36 sm:h-36 rounded-full bg-white/15 grid place-items-center floaty">${icon('truck', 'w-12 h-12 sm:w-16 sm:h-16')}</div>`
  });
  return slides.map(s => `<div class="w-full shrink-0 snap-center px-3 sm:px-0">
    <div class="relative overflow-hidden rounded-3xl bg-gradient-to-br ${s.bg} text-white p-5 sm:p-8 lg:p-10 flex items-center gap-3 sm:gap-8 min-h-[232px] sm:min-h-[310px]">
      <div class="pointer-events-none absolute -top-20 -end-20 w-64 h-64 rounded-full bg-white/10 blur-2xl"></div>
      <div class="pointer-events-none absolute -bottom-24 start-10 w-56 h-56 rounded-full bg-black/20 blur-2xl"></div>
      <div class="relative flex-1 min-w-0">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur text-[11px] sm:text-xs font-semibold">${icon('zap', 'w-3.5 h-3.5 text-amber-300')}${s.badge}</span>
        <h2 class="mt-2.5 sm:mt-4 text-[22px] sm:text-4xl lg:text-[42px] font-bold leading-[1.25] tracking-tight">${esc(s.title)}</h2>
        <p class="mt-1.5 sm:mt-2.5 text-white/80 text-xs sm:text-sm max-w-md leading-relaxed">${s.sub}</p>
        ${s.price ? `<div class="mt-3 sm:mt-4 flex items-baseline gap-2 flex-wrap"><span class="text-lg sm:text-2xl font-extrabold">${money(s.price)}</span>${s.old ? `<span class="text-xs sm:text-sm text-white/55 line-through">${money(s.old)}</span>` : ''}</div>` : ''}
        <button data-act="${s.act}" ${s.id ? `data-id="${s.id}"` : ''} ${s.view ? `data-view="${s.view}"` : ''} class="mt-3.5 sm:mt-5 inline-flex items-center gap-2 min-h-10 sm:min-h-11 py-2 px-4 sm:px-5 rounded-xl bg-white text-ink font-bold text-xs sm:text-sm hover:bg-brand-50 transition">${s.cta}${icon('arrowR', 'w-4 h-4 dirflip')}</button>
      </div>
      <div class="relative w-[100px] sm:w-40 lg:w-48 shrink-0">${s.art}</div>
    </div>
  </div>`).join('');
}
function homeChips() {
  const items = [{k: 'acc', label: t('catAllAcc'), ico: 'bag'}]
    .concat(ACC_TYPES.map(tp => ({k: 'type:' + tp.key, label: typeName(tp.key), ico: tp.ico})))
    .concat([{k: 'phones', label: t('catPhones'), ico: 'smartphone'}]);
  return items.map(it => `<button data-act="cat" data-k="${it.k}" class="shrink-0 inline-flex items-center gap-2 h-10 px-3.5 rounded-full bg-white border border-black/5 shadow-sm text-xs font-bold text-ink-700 hover:border-brand-500 hover:text-brand-700 transition">${it.ico ? icon(it.ico, 'w-4 h-4 text-brand-600') : ''}<span>${esc(it.label)}</span></button>`).join('');
}

function flashHTML() {
  const items = flashItems();
  if (!items.length) return '';
  return `<div class="rounded-3xl bg-gradient-to-br from-[#140a1f] via-[#2a1848] to-[#4c1d95] p-4 sm:p-6 text-white relative overflow-hidden">
    <div class="pointer-events-none absolute -top-24 -end-24 w-72 h-72 rounded-full bg-violet-400/10 blur-3xl"></div>
    <div class="relative flex items-center justify-between gap-3 mb-4">
      <div><div class="flex items-center gap-2"><span class="w-8 h-8 rounded-xl bg-amber-400/20 text-amber-300 grid place-items-center">${icon('zap', 'w-4 h-4')}</span><h2 class="text-lg sm:text-xl font-bold">${t('flash')}</h2></div><p class="text-xs text-white/65 mt-1">${t('flashSub')}</p></div>
      <div class="text-end shrink-0"><div class="text-[11px] text-white/65 mb-1">${t('endsIn')}</div><div id="timer" class="flex items-center gap-1" dir="ltr"></div></div>
    </div>
    <div class="relative flex gap-3 overflow-x-auto no-scrollbar snap-x -mx-4 px-4 sm:mx-0 sm:px-0 pb-1">${items.map(p => `<div class="min-w-[160px] sm:min-w-[190px] lg:min-w-[205px] snap-start">${card(p, {sold: p.soldPct})}</div>`).join('')}</div>
  </div>`;
}

const typeTiles = () => ACC_TYPES.map(tp => {
  const n = accList().filter(p => p.type === tp.key).length;
  return `<button data-act="cat" data-k="type:${tp.key}" class="group h-20 rounded-2xl bg-white border border-black/5 shadow-card hover:border-brand-500 hover:shadow-float transition flex items-center gap-3 px-3.5 text-start">
    <span class="w-11 h-11 rounded-xl bg-brand-50 text-brand-700 grid place-items-center shrink-0 group-hover:bg-brand-700 group-hover:text-white transition">${icon(tp.ico || 'box', 'w-5 h-5')}</span>
    <span class="min-w-0"><span class="block font-bold text-xs sm:text-sm truncate">${esc(typeName(tp.key))}</span><span class="block text-[11px] text-ink-500 mt-0.5">${n} ${t('products')}</span></span></button>`;
}).join('');
const reviewCard = r => `<div class="min-w-[250px] sm:min-w-[300px] snap-start bg-white rounded-2xl border border-black/5 p-4">
  <div class="flex items-center gap-0.5">${stars(r.r)}</div>
  <p class="mt-2 text-xs sm:text-sm text-ink-700 leading-relaxed">« ${esc(tr(r.t))} »</p>
  <div class="mt-3 flex items-center gap-2"><span class="w-8 h-8 rounded-full bg-brand-100 text-brand-800 font-bold text-xs grid place-items-center shrink-0">${esc(r.n.charAt(0))}</span><div class="min-w-0"><div class="text-xs font-bold truncate">${esc(r.n)}</div><div class="text-[11px] text-ink-500 truncate">${esc(wilayaName(r.w))}</div></div></div></div>`;
const faqItem = f => `<details class="group bg-white rounded-2xl border border-black/5 px-4">
  <summary class="list-none cursor-pointer py-3.5 flex items-center justify-between gap-3 font-bold text-xs sm:text-sm"><span>${esc(tr(f.q))}</span><span class="w-7 h-7 rounded-lg bg-sand grid place-items-center shrink-0 transition-transform group-open:rotate-180">${icon('chevD', 'w-4 h-4')}</span></summary>
  <p class="pb-3.5 text-xs sm:text-sm text-ink-500 leading-relaxed">${esc(tr(f.a))}</p></details>`;

function renderHome() {
  const flash = flashHTML();
  $('#view-home').innerHTML = `
  <div>
    <div id="heroTrack" class="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth">${heroSlides()}</div>
    <div id="heroDots" class="flex justify-center gap-1.5 mt-3"></div>
  </div>
  <div class="px-3 sm:px-0"><div class="flex gap-2 overflow-x-auto no-scrollbar -mx-3 px-3 sm:mx-0 sm:px-0 py-0.5">${homeChips()}</div></div>
  ${flash ? `<div class="px-3 sm:px-0">${flash}</div>` : ''}
  ${sec(t('shopByType'), '', null, `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">${typeTiles()}</div>`)}
  ${sec(t('best'), t('bestSub'), {a: 'cat', d: 'data-k="acc"'}, `<div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">${bestSellers().map(p => card(p)).join('')}</div>`)}
  ${sec(t('under10'), t('under10Sub'), {a: 'under10'}, track(under10()))}
  ${sec(t('newArr'), t('newArrSub'), {a: 'newArr'}, track(newArrivals()))}
  ${sec(t('phonesTitle'), t('phonesSub'), {a: 'cat', d: 'data-k="phones"'}, track(phoneList().slice().sort((a, b) => b.sold - a.sold).slice(0, 8)))}
  ${sec(t('reviewsT'), t('reviewsSub'), null, `<div class="flex gap-3 overflow-x-auto no-scrollbar snap-x -mx-3 px-3 sm:mx-0 sm:px-0 py-1">${REVIEWS.map(reviewCard).join('')}</div>`)}
  ${sec(t('faqT'), t('faqSub'), null, `<div class="grid md:grid-cols-2 gap-2.5">${FAQ.map(faqItem).join('')}</div>`)}`;
  const ht = $('#heroTrack'), hd = $('#heroDots');
  if (ht && hd) hd.innerHTML = Array.from(ht.children).map((_, i) => `<button data-act="heroDot" data-i="${i}" aria-label="الشريحة ${i + 1}" class="h-1.5 rounded-full transition-all ${i === 0 ? 'w-5 bg-brand-700' : 'w-1.5 bg-black/15'}"></button>`).join('');
  tickTimer();
}
function tickTimer() {
  const el = $('#timer'); if (!el) return;
  const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0);
  const s = Math.max(0, Math.floor((end - now) / 1000));
  const parts = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(v => String(v).padStart(2, '0'));
  const key = parts.join('');
  if (el.dataset.k === key) return;
  el.dataset.k = key;
  el.innerHTML = parts.map(v => `<span class="min-w-[30px] h-8 px-1.5 rounded-lg bg-white/10 grid place-items-center text-sm font-extrabold tabular-nums">${v}</span>`).join('<span class="opacity-50 font-bold">:</span>');
}
function updateDots() {
  const tr = $('#heroTrack'); if (!tr || !tr.clientWidth) return;
  const i = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth);
  $$('#heroDots button').forEach((b, k) => { b.className = 'h-1.5 rounded-full transition-all ' + (k === i ? 'w-5 bg-brand-700' : 'w-1.5 bg-black/15'); });
}
let heroPause = 0;
function heroGo(i) { const tr = $('#heroTrack'); if (!tr) return; tr.scrollTo({left: (L === 'ar' ? -1 : 1) * i * tr.clientWidth, behavior: 'smooth'}); }

/* ============================== CATALOG ============================== */
function filtered() {
  const f = state.f, cap = capOf(state.cat);
  const list = PRODUCTS.filter(p => {
    if (state.cat === 'phone' && p.cat !== 'phone') return false;
    if (state.cat === 'acc' && p.cat !== 'acc') return false;

    if (f.max < cap && p.p > f.max) return false;
    if (f.deals && !p.o) return false;
    if (f.type && p.cat === 'acc' && p.type !== f.type) return false;
    if (p.cat === 'phone') {
      if (f.ram && p.s.ram !== f.ram) return false;
      if (f.st && !p.st.some(s => parseInt(s[0], 10) === f.st)) return false;
      if (f.g5 && !p.s.g5) return false;
      if (f.bat && p.s.bat < 5000) return false;
    }
    return true;
  });
  const by = {pop: (a, b) => b.sold - a.sold, asc: (a, b) => a.p - b.p, desc: (a, b) => b.p - a.p, rate: (a, b) => b.r - a.r, new: (a, b) => (b.year - a.year) || (b.sold - a.sold)};
  return list.sort(by[f.sort] || by.pop);
}
const activeFilters = () => {
  const f = state.f, isAcc = state.cat === 'acc';
  return (f.deals ? 1 : 0) + (f.max < capOf(state.cat) ? 1 : 0) + (f.type ? 1 : 0)
    + (isAcc ? 0 : (f.ram ? 1 : 0) + (f.st ? 1 : 0) + (f.g5 ? 1 : 0) + (f.bat ? 1 : 0));
};
function clearFilters() { state.f = {max: capOf(state.cat), type: '', ram: 0, st: 0, g5: false, bat: false, deals: false, sort: state.f.sort}; }

function renderCatalog() {
  const f = state.f, list = filtered(), isAcc = state.cat === 'acc', cap = capOf(state.cat);
  const chipsEl = $('#catChips'); const sl = chipsEl ? chipsEl.scrollLeft : 0;
  let title = t('catAllAcc');
  if (f.deals) title = t('dealsTitle');
  else if (isAcc) title = f.type ? typeName(f.type) : t('catAllAcc');
  else title = t('catPhones');
  $('#catTitle').textContent = title;
  $('#catCount').textContent = `${list.length} ${t('products')}`;
  const chips = [{k: 'acc', label: t('catAcc')}]
    .concat(ACC_TYPES.map(tp => ({k: 'type:' + tp.key, label: typeName(tp.key)})))
    .concat([{k: 'phones', label: t('catPhones')}]);
  $('#catChips').innerHTML = chips.map(c => {
    const on = c.k === 'acc' ? (isAcc && !f.type)
      : c.k === 'phones' ? !isAcc
      : (isAcc && f.type === c.k.slice(5));
    return `<button data-act="cat" data-k="${c.k}" class="chip shrink-0 ${on ? 'on' : ''}">${esc(c.label)}</button>`;
  }).join('');
  if (chipsEl) chipsEl.scrollLeft = sl;
  const act = [];
  if (f.deals) act.push(['deals', t('dealsTitle')]);
  if (f.type) act.push(['type', typeName(f.type)]);
  if (f.max < cap) act.push(['max', '≤ ' + money(f.max)]);
  if (!isAcc) {
    if (f.ram) act.push(['ram', f.ram + ' GB RAM']);
    if (f.st) act.push(['st', f.st + ' GB']);
    if (f.g5) act.push(['g5', t('g5')]);
    if (f.bat) act.push(['bat', t('bigBattery')]);
  }
  $('#activeFilters').innerHTML = act.map(([k, label]) => `<button data-act="rmFilter" data-k="${k}" class="inline-flex items-center gap-1 h-7 px-2.5 rounded-full bg-brand-50 text-brand-800 text-[11px] font-bold">${esc(label)}<i data-ico="x" class="w-3 h-3"></i></button>`).join('');
  $('#catGrid').innerHTML = list.length ? list.map(p => card(p)).join('') : emptyState(t('noResults'), t('noResultsSub'), 'fClear', t('clearAll'), 'search');
  $('#sortSel').value = f.sort;
  const n = activeFilters(), badge = $('#fBadge');
  if (badge) { badge.textContent = n; badge.classList.toggle('hidden', !n); }
  hydrateIcons();
}
function pickCategory(k) {
  if (!k) return;
  const f = state.f, prevCat = state.cat;
  f.deals = false;
  if (k === 'acc') { state.cat = 'acc'; f.type = ''; f.ram = 0; f.st = 0; f.g5 = false; f.bat = false; }
  else if (k === 'phones') { state.cat = 'phone'; f.type = ''; }
  else if (k.startsWith('type:')) {
    const tp = k.slice(5);
    state.cat = 'acc'; f.type = f.type === tp ? '' : tp;
    f.ram = 0; f.st = 0; f.g5 = false; f.bat = false;
  }
  if (state.cat !== prevCat) f.max = capOf(state.cat);
  if (f.max > capOf(state.cat)) f.max = capOf(state.cat);
  go('catalog', {keep: true});
}
function renderFilterSheet() {
  const f = state.f, isAcc = state.cat === 'acc', cap = capOf(state.cat), n = filtered().length;
  const fb = $('#filterBody'), fbScroll = fb ? fb.scrollTop : 0;
  const chip = (attrs, on, label) => `<button ${attrs} class="chip ${on ? 'on' : ''}">${label}</button>`;
  const presets = isAcc ? [3000, 5000, 8000, 10000, 15000] : [20000, 30000, 50000, 80000, 150000];
  const pMin = isAcc ? 500 : 5000, pStep = isAcc ? 500 : 5000;
  $('#filterBody').innerHTML = `
  <div class="p-4 sm:p-5 space-y-5">
    <div>
      <div class="flex items-center justify-between mb-2"><h4 class="font-bold text-sm">${t('maxPrice')}</h4><span id="fPriceVal" class="text-sm font-extrabold text-brand-700">${f.max >= cap ? t('any') : money(f.max)}</span></div>
      <input type="range" id="fPrice" min="${pMin}" max="${cap}" step="${pStep}" value="${Math.min(f.max, cap)}" aria-label="${t('maxPrice')}">
      <div class="flex gap-1.5 flex-wrap mt-2.5">${presets.map(v => chip(`data-act="fPreset" data-v="${v}"`, f.max === v, money(v))).join('')}</div>
    </div>
    ${isAcc ? `<div><h4 class="font-bold text-sm mb-2">${t('accType')}</h4><div class="flex gap-1.5 flex-wrap">${chip('data-act="fType" data-v=""', !f.type, t('any'))}${ACC_TYPES.map(tp => chip(`data-act="fType" data-v="${tp.key}"`, f.type === tp.key, esc(typeName(tp.key)))).join('')}</div></div>`
    : `<div><h4 class="font-bold text-sm mb-2">${t('ram')}</h4><div class="flex gap-1.5 flex-wrap">${[4, 6, 8, 12].map(v => chip(`data-act="fRam" data-v="${v}"`, f.ram === v, v + ' GB')).join('')}</div></div>
    <div><h4 class="font-bold text-sm mb-2">${t('storage')}</h4><div class="flex gap-1.5 flex-wrap">${[128, 256, 512].map(v => chip(`data-act="fSt" data-v="${v}"`, f.st === v, v + ' GB')).join('')}</div></div>
    <div><h4 class="font-bold text-sm mb-2">${t('features')}</h4><div class="flex gap-1.5 flex-wrap">${chip('data-act="fG5"', f.g5, t('g5'))}${chip('data-act="fBat"', f.bat, t('bigBattery'))}</div></div>`}
  </div>
  <div class="sticky bottom-0 p-3 bg-white border-t border-black/5 flex gap-2">
    <button data-act="fClear" class="h-11 px-4 rounded-xl bg-sand hover:bg-[#e9e5f0] font-bold text-xs transition">${t('clearAll')}</button>
    <button id="fApplyBtn" data-act="closeFilter" class="flex-1 h-11 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm transition">${t('showResults')} (${n})</button>
  </div>`;
  if (fb) fb.scrollTop = fbScroll;
}
const afterFilter = () => { renderFilterSheet(); renderCatalog(); };

/* ============================== PRODUCT SHEET ============================== */
function openProduct(id, o = {}) {
  const p = byId(id); if (!p) return;
  ['searchOv', 'compareOv', 'cartDrawer'].forEach(closeOv);
  state.pd = {id, color: 0, storage: 0, view: 'front', tab: 'desc', img: 0};
  renderPD();
  openOv('productSheet');
  const panel = $('#pdPanel'); if (panel) panel.scrollTop = 0;
  if (!o.fromURL) syncURL(true);
}
function descOf(p) {
  if (p.cat === 'acc') {
    const d = tr(p.desc) || (p.desc && p.desc.ar) || '';
    return d || [p.n, typeName(p.type), p.watt].filter(Boolean).join(' · ');
  }
  const s = p.s;
  return `يجمع ${p.n} بين شاشة ${s.scr} ومعالج ${s.chip}، مع بطارية ${s.bat} مللي أمبير تدوم طوال اليوم وكاميرا ${s.cam} لصور واضحة. هاتف جديد ومغلّف، مرفق بضمان الوكيل لمدة 12 شهرًا، مع توصيل سريع إلى 58 ولاية.`;
}
function spVals(p) {
  return (p.sp || []).map(([k, v]) => [typeof k === 'string' ? k : tr(k), typeof v === 'string' ? v : tr(v)]);
}
function accSpecRows(p) {
  const rows = spVals(p);
  if (p.watt && !rows.some(([k]) => /power|puissance|قدرة|واط|watt/i.test(k))) rows.unshift([t('powerLbl'), p.watt]);
  rows.unshift([t('accType'), typeName(p.type)]);
  return rows;
}
function specRows(p) {
  if (p.cat === 'acc') return accSpecRows(p);
  const s = p.s, rows = [[t('spScreen'), s.scr], [t('spChip'), s.chip], [t('spRam'), s.ram + ' GB'], [t('spStorage'), p.st.map(x => x[0]).join(' / ')], [t('spCamera'), s.cam], [t('spFront'), s.front], [t('spBattery'), s.bat + ' mAh' + (s.chg ? ' · ' + s.chg : '')], [t('spOs'), s.os], [t('spNetwork'), s.g5 ? '5G' : '4G LTE'], [t('spWeight'), s.w + ' g']];
  if (s.x) rows.push([t('spExtras'), s.x]);
  return rows;
}
function renderPD() {
  const p = byId(state.pd.id), d = state.pd, isAcc = p.cat === 'acc';
  const pdPanel = $('#pdPanel'), pdScroll = pdPanel ? pdPanel.scrollTop : 0;
  const sv = p.st[d.storage] || p.st[0];
  const price = p.p + sv[1], old = p.o ? p.o + sv[1] : 0, disc = old ? Math.round((1 - price / old) * 100) : 0;
  const z = ZONES[wilayaZone()], fee = price >= FREE_SHIP ? 0 : z.home;
  const liked = state.wish.includes(p.id), inCmp = state.cmp.includes(p.id);
  const col = p.c[d.color];
  const stock = stockOf(p), out = stock <= 0;
  const keySpecs = isAcc
    ? accSpecRows(p).slice(0, 6).map(([k, v]) => ['check', k, v])
    : [['smartphone', t('spScreen'), p.s.scr], ['cpu', t('spChip'), p.s.chip], ['memory', t('spRam'), p.s.ram + ' GB'], ['battery', t('spBattery'), p.s.bat + ' mAh'], ['camera', t('spCamera'), p.s.cam.split('+')[0].trim()], ['zap', t('spNetwork'), p.s.g5 ? '5G' : '4G LTE']];
  const revs = [0, 1, 2].map(k => REVIEWS[(p.rv + k * 2) % REVIEWS.length]);
  const waMsg = encodeURIComponent(t('waAsk').replace('{n}', p.n));
  let tabBody = '';
  if (d.tab === 'desc') tabBody = `<p class="text-xs sm:text-sm text-ink-700 leading-relaxed">${esc(descOf(p))}</p>
    <ul class="mt-3 space-y-2">${keySpecs.slice(0, 4).map(([i, k, v]) => `<li class="flex items-start gap-2 text-xs sm:text-sm"><span class="w-6 h-6 rounded-lg bg-brand-50 text-brand-700 grid place-items-center shrink-0 mt-0.5">${icon(i, 'w-3.5 h-3.5')}</span><span><b class="font-semibold">${esc(k)}:</b> <span class="text-ink-700">${esc(v)}</span></span></li>`).join('')}</ul>`;
  else if (d.tab === 'specs') tabBody = `<div class="divide-y divide-black/5 rounded-2xl border border-black/5 overflow-hidden">${specRows(p).map(([k, v]) => `<div class="flex gap-3 px-3 py-2.5 text-xs sm:text-sm odd:bg-sand/50"><span class="w-28 sm:w-36 shrink-0 text-ink-500 font-medium">${esc(k)}</span><span class="font-semibold">${esc(v)}</span></div>`).join('')}</div>`;
  else tabBody = `<div class="flex items-center gap-4 p-3 rounded-2xl bg-sand">
      <div class="text-center shrink-0"><div class="text-3xl font-extrabold">${p.r.toFixed(1)}</div><div class="flex justify-center gap-0.5 mt-1">${stars(p.r)}</div><div class="text-[11px] text-ink-500 mt-1">${p.rv} ${t('tabReviews')}</div></div>
      <div class="flex-1 space-y-1">${[78, 16, 4, 1, 1].map((w, i) => `<div class="flex items-center gap-2 text-[10px]"><span class="w-2 font-bold text-ink-500">${5 - i}</span><div class="flex-1 h-1.5 rounded-full bg-black/5 overflow-hidden"><div class="h-full bg-amber-400 rounded-full" style="width:${w}%"></div></div></div>`).join('')}</div>
    </div>
    <div class="mt-3 space-y-2.5">${revs.map((r, k) => `<div class="rounded-2xl border border-black/5 p-3">
      <div class="flex items-center gap-2"><span class="w-8 h-8 rounded-full bg-brand-100 text-brand-800 font-bold text-xs grid place-items-center shrink-0">${esc(r.n.charAt(0))}</span><div class="min-w-0 flex-1"><div class="text-xs font-bold">${esc(r.n)}</div><div class="text-[11px] text-ink-500">${esc(wilayaName(r.w))} · ${t('daysAgo').replace('{x}', k + 2)}</div></div><div class="flex gap-0.5">${stars(r.r)}</div></div>
      <p class="mt-2 text-xs text-ink-700 leading-relaxed">${esc(tr(r.t))}</p></div>`).join('')}</div>`;
  $('#pdPanel').innerHTML = `
  <div class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-black/5">
    <div class="flex items-center gap-1.5 px-3 sm:px-5 h-14">
      <button data-act="closeOv" class="w-10 h-10 rounded-xl hover:bg-sand grid place-items-center shrink-0" aria-label="${t('close')}">${icon('arrowR', 'w-5 h-5 dirflip')}</button>
      <div class="flex-1 min-w-0"><div class="text-[11px] text-ink-500 truncate">${isAcc ? esc(typeName(p.type)) : t('catPhones')}</div><div class="font-bold text-sm truncate">${esc(p.n)}</div></div>
      <button data-act="like" data-id="${p.id}" class="like-btn ${liked ? 'is-on' : ''} relative w-10 h-10 rounded-xl hover:bg-sand grid place-items-center" aria-label="${t('wishTitle')}" aria-pressed="${liked}">${icon('heart', 'w-5 h-5')}</button>
      <button data-act="cmp" data-id="${p.id}" class="cmp-btn ${inCmp ? 'is-on' : ''} relative !bg-transparent w-10 h-10 rounded-xl hover:bg-sand grid place-items-center" aria-label="${t('compare')}" aria-pressed="${inCmp}">${icon('layers', 'w-5 h-5')}</button>
      <button data-act="share" data-id="${p.id}" class="w-10 h-10 rounded-xl hover:bg-sand grid place-items-center" aria-label="${t('share')}">${icon('share', 'w-5 h-5')}</button>
    </div>
  </div>
  <div class="md:grid md:grid-cols-12">
    <div class="md:col-span-5 bg-gradient-to-b from-[#f7f5fb] to-white p-6 sm:p-8">
      ${p.imgs && p.imgs.length
        ? `<div class="relative mx-auto ${isAcc ? 'w-48 sm:w-64 aspect-square' : 'w-40 sm:w-52 aspect-[1/2]'} rounded-2xl overflow-hidden bg-white border border-black/5"><img src="${esc(p.imgs[d.img || 0] || p.imgs[0])}" alt="${esc(p.n)}" class="w-full h-full object-contain"></div>
           <div class="mt-3 flex items-center justify-center gap-2 flex-wrap">${p.imgs.map((src, i) => `<button data-act="pdImg" data-i="${i}" class="w-12 ${isAcc ? 'h-12' : 'h-14'} rounded-lg overflow-hidden border-2 bg-white ${i === (d.img || 0) ? 'border-brand-600' : 'border-black/10'}" aria-label="${i + 1}"><img src="${esc(src)}" alt="" class="w-full h-full object-cover"></button>`).join('')}</div>`
        : `<div class="relative mx-auto ${isAcc ? 'w-48 sm:w-64 aspect-square' : 'w-40 sm:w-52 aspect-[1/2]'} ${isAcc ? '' : 'cursor-pointer'}" ${isAcc ? '' : `data-act="pdFlip" title="${t('front')} / ${t('back')}"`}>${renderProduct(p, d.color, d.view)}</div>
           ${p.cat === 'phone' ? `<div class="mt-4 flex items-center justify-center gap-2">
        <button data-act="pdView" data-view="front" class="px-3 h-8 rounded-lg text-xs font-semibold transition ${d.view === 'front' ? 'bg-ink text-white' : 'bg-white border border-black/10 text-ink-700'}">${t('front')}</button>
        <button data-act="pdView" data-view="back" class="px-3 h-8 rounded-lg text-xs font-semibold transition ${d.view === 'back' ? 'bg-ink text-white' : 'bg-white border border-black/10 text-ink-700'}">${t('back')}</button>
      </div>` : ''}
           <div class="mt-4 flex items-center justify-center gap-2.5">
        ${p.c.map((c, i) => `<button data-act="pdColor" data-i="${i}" class="w-8 h-8 rounded-full border-2 transition ${i === d.color ? 'border-brand-600 ring-2 ring-brand-200 scale-110' : 'border-white shadow'}" style="background:${c[0]}" aria-label="${esc(tr(c[1]))}"></button>`).join('')}
      </div>
      <div class="mt-2 text-center text-xs text-ink-500">${t('color')}: <b class="text-ink">${esc(tr(col[1]))}</b></div>`}
    </div>
    <div class="md:col-span-7 p-4 sm:p-6">
      <div class="flex flex-wrap items-center gap-1.5">
        ${out
          ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sale/10 text-sale text-[11px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-sale"></span>${t('outOfStock')}</span>`
          : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brand-50 text-brand-800 text-[11px] font-bold"><span class="w-1.5 h-1.5 rounded-full bg-brand-500"></span>${t('inStockN').replace('{x}', stock)}</span>${stock <= 5 ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">${t('onlyLeft').replace('{x}', stock)}</span>` : ''}`}
        ${badgeHTML(p)}
      </div>
      <h1 class="mt-2 text-xl sm:text-2xl font-bold leading-snug">${esc(p.n)}</h1>
      <div class="mt-1.5 flex items-center gap-2 text-xs text-ink-500">
        <span class="inline-flex items-center gap-1 font-bold text-ink">${star(true)}${p.r.toFixed(1)}</span><span>(${p.rv})</span><span>·</span><span>${t('sold')} ${p.sold.toLocaleString('en-US')}</span>
      </div>
      <div class="mt-3 flex items-baseline gap-2 flex-wrap">
        <span class="text-2xl sm:text-3xl font-extrabold">${money(price)}</span>
        ${old ? `<span class="text-sm text-ink-300 line-through">${money(old)}</span><span class="px-2 py-0.5 rounded-full bg-sale text-white text-[11px] font-bold">-${disc}%</span>` : ''}
      </div>
      ${p.st.length > 1 ? `<div class="mt-4"><div class="lbl">${t('storageLbl')}</div><div class="flex flex-wrap gap-2">${p.st.map((s, i) => `<button data-act="pdStorage" data-i="${i}" class="h-10 px-3.5 rounded-xl border-2 text-xs font-bold transition ${i === d.storage ? 'border-brand-600 bg-brand-50/60 text-brand-900' : 'border-black/10 text-ink-700 hover:border-black/20'}">${s[0]}<span class="block text-[10px] font-medium text-ink-500">${money(p.p + s[1])}</span></button>`).join('')}</div></div>` : ''}
      <div class="mt-4 rounded-2xl border border-black/5 bg-sand/60 p-3.5 space-y-2.5 text-xs">
        <div class="flex items-center gap-2.5">
          <span class="w-8 h-8 rounded-xl bg-white grid place-items-center text-brand-700 shrink-0">${icon('truck', 'w-4 h-4')}</span>
          <div class="flex-1 min-w-0"><div class="font-semibold">${t('deliverTo')} ${esc(wilayaName())}</div><div class="text-ink-500">${esc(tr(z.eta))} · ${z.courier}</div></div>
          <div class="text-end shrink-0"><div class="font-bold">${fee ? money(fee) : `<span class="text-brand-700">${t('free')}</span>`}</div><button data-act="openWilaya" class="text-brand-700 font-semibold underline">${t('change')}</button></div>
        </div>
        <div class="flex items-center gap-2.5"><span class="w-8 h-8 rounded-xl bg-white grid place-items-center text-brand-700 shrink-0">${icon('shield', 'w-4 h-4')}</span><span class="font-semibold">${t('warranty')}</span></div>
      </div>
      ${keySpecs.length ? `<div class="mt-5">
        <h2 class="font-bold text-sm mb-2">${t('keySpecs')}</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${keySpecs.map(([i, k, v]) => `<div class="rounded-xl bg-sand p-2.5"><div class="flex items-center gap-1.5 text-[10px] text-ink-500 font-semibold">${icon(i, 'w-3.5 h-3.5 text-brand-700')}<span class="truncate">${esc(k)}</span></div><div class="mt-1 text-xs font-bold leading-snug line-clamp-2">${esc(v)}</div></div>`).join('')}</div>
      </div>` : ''}
      <div class="mt-5">
        <div class="flex gap-1 p-1 rounded-xl bg-sand">${[['desc', t('tabDesc')], ['specs', t('tabSpecs')], ['reviews', `${t('tabReviews')} (${p.rv})`]].map(([k, label]) => `<button data-act="pdTab" data-tab="${k}" class="flex-1 h-9 rounded-lg text-xs font-bold transition ${d.tab === k ? 'bg-white shadow-sm text-ink' : 'text-ink-500 hover:text-ink'}">${label}</button>`).join('')}</div>
        <div class="mt-3">${tabBody}</div>
      </div>
    </div>
  </div>
  <div class="px-4 sm:px-6 pb-4">
    <h2 class="font-bold text-sm mb-2.5">${t('related')}</h2>
    <div class="flex gap-3 overflow-x-auto no-scrollbar snap-x -mx-4 px-4 sm:mx-0 sm:px-0 py-1">${related(p).map(x => `<div class="min-w-[150px] sm:min-w-[170px] snap-start">${card(x)}</div>`).join('')}</div>
  </div>
  <div class="sticky bottom-0 z-20 bg-white/95 backdrop-blur border-t border-black/5 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
    <div class="flex items-center gap-2 max-w-3xl mx-auto">
      <a href="https://wa.me/${WA}?text=${waMsg}" target="_blank" rel="noopener" class="w-12 h-12 rounded-xl bg-[#25D366]/10 text-[#128C7E] grid place-items-center shrink-0" aria-label="${t('askWa')}">${icon('wa', 'w-6 h-6')}</a>
      ${out
        ? `<button type="button" disabled class="flex-1 h-12 rounded-xl bg-ink-300 text-white font-bold text-xs sm:text-sm cursor-not-allowed">${t('outOfStock')}</button>`
        : `<button data-act="pdAdd" class="flex-1 h-12 rounded-xl border-2 border-brand-700 text-brand-700 hover:bg-brand-50 font-bold text-xs sm:text-sm transition">${t('addToCart')}</button>
      <button data-act="pdBuy" class="flex-1 h-12 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-xs sm:text-sm transition">${t('buyNow')}</button>`}
    </div>
  </div>`;
  if (pdPanel) pdPanel.scrollTop = pdScroll;
}

/* ============================== CART ============================== */
const priceOf = ci => { const p = byId(ci.id); return p.p + ((p.st[ci.s] || p.st[0])[1]); };
const cartSub = () => state.cart.reduce((s, ci) => s + priceOf(ci) * ci.q, 0);
const cartCount = () => state.cart.reduce((s, ci) => s + ci.q, 0);
function addToCart(id, c = 0, s = 0, qty = 1, silent = false) {
  const p = byId(id); if (!p) return false;
  const stock = stockOf(p);
  if (stock <= 0) { toast(t('outOfStock'), 'info'); return false; }
  const k = id + '|' + c + '|' + s;
  const ex = state.cart.find(x => x.k === k);
  const room = stock - cartQtyOf(id);
  if (room <= 0) { toast(t('maxStock').replace('{x}', stock), 'info'); return false; }
  const add = Math.min(qty, room);
  if (ex) ex.q += add; else state.cart.push({k, id, c, s, q: add});
  save(); updateBadges();
  if (add < qty) toast(t('maxStock').replace('{x}', stock), 'info');
  else if (!silent) toast(t('tAdded'), 'check');
  return true;
}
function cartQty(k, d) {
  const it = state.cart.find(x => x.k === k); if (!it) return;
  if (d > 0) {
    const p = byId(it.id), stock = stockOf(p);
    if (it.q + d > stock - (cartQtyOf(it.id) - it.q)) { toast(t('maxStock').replace('{x}', stock), 'info'); return; }
  }
  it.q += d;
  if (it.q <= 0) state.cart = state.cart.filter(x => x.k !== k);
  save(); updateBadges(); renderCart();
}
function cartRemove(k) { state.cart = state.cart.filter(x => x.k !== k); save(); updateBadges(); renderCart(); }
function updateBadges() {
  const n = cartCount();
  $$('.cart-badge').forEach(b => { b.textContent = n > 99 ? '99+' : n; b.classList.toggle('hidden', !n); });
  $$('.wish-badge').forEach(b => { b.textContent = state.wish.length; b.classList.toggle('hidden', !state.wish.length); });
  const tot = $('#hdrTotal'); if (tot) tot.textContent = n ? money(cartSub()) : '';
  const cc = $('#cartCount'); if (cc) cc.textContent = n ? '(' + n + ')' : '';
}
function renderCart() {
  const sub = cartSub(), z = ZONES[wilayaZone()], dst = state.deliveryType === 'desk' ? 'desk' : 'home';
  const fee = sub >= FREE_SHIP ? 0 : z[dst];
  const left = FREE_SHIP - sub, pct = Math.min(100, Math.round(sub / FREE_SHIP * 100));
  const oldList = $('#cartBody .overflow-y-auto'), listScroll = oldList ? oldList.scrollTop : 0;
  const row = ci => { const p = byId(ci.id), stock = stockOf(p), atMax = ci.q >= stock; return `<div class="flex gap-3 py-3">
    <button data-act="open" data-id="${p.id}" class="w-14 h-16 rounded-xl bg-sand p-1.5 shrink-0">${renderProduct(p, ci.c, 'front')}</button>
    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-2"><h4 class="font-bold text-xs sm:text-sm truncate">${esc(p.n)}</h4><button data-act="cartRm" data-k="${ci.k}" class="text-ink-300 hover:text-sale transition shrink-0" aria-label="${t('remove')}">${icon('trash', 'w-4 h-4')}</button></div>
      <p class="text-[11px] text-ink-500 truncate">${esc(tr(p.c[ci.c][1]))}${p.cat === 'phone' ? ' · ' + p.st[ci.s][0] : ''} · ${t('inStockN').replace('{x}', stock)}</p>
      <div class="mt-2 flex items-center justify-between gap-2">
        <div class="inline-flex items-center rounded-lg border border-black/10 bg-white">
          <button data-act="cartDec" data-k="${ci.k}" class="w-8 h-8 grid place-items-center text-ink-700 hover:bg-sand rounded-s-lg" aria-label="${t('qtyDec')}">${icon('minus', 'w-3.5 h-3.5')}</button>
          <span class="w-7 text-center text-xs font-bold tabular-nums">${ci.q}</span>
          <button data-act="cartInc" data-k="${ci.k}" ${atMax ? 'disabled' : ''} class="w-8 h-8 grid place-items-center rounded-e-lg ${atMax ? 'text-ink-300 cursor-not-allowed' : 'text-ink-700 hover:bg-sand'}" aria-label="${t('qtyInc')}">${icon('plus', 'w-3.5 h-3.5')}</button>
        </div>
        <span class="font-bold text-sm">${money(priceOf(ci) * ci.q)}</span>
      </div>
    </div></div>`; };
  $('#cartBody').innerHTML = state.cart.length ? `
    <div class="px-4 pt-3 shrink-0">
      <div class="rounded-xl bg-brand-50 p-2.5">
        <div class="text-xs font-semibold text-brand-900 flex items-center gap-1.5">${icon(left > 0 ? 'truck' : 'check', 'w-4 h-4 text-brand-700 shrink-0')}<span>${left > 0 ? t('freeShipAdd').replace('{x}', '<b>' + money(left) + '</b>') : t('freeShipDone')}</span></div>
        <div class="mt-2 h-1.5 rounded-full bg-brand-100 overflow-hidden"><div class="h-full bg-brand-600 rounded-full transition-all" style="width:${pct}%"></div></div>
      </div>
    </div>
    <div class="flex-1 min-h-0 overflow-y-auto px-4 divide-y divide-black/5">${state.cart.map(row).join('')}</div>
    <div class="border-t border-black/5 p-4 space-y-2 bg-white shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <div class="flex justify-between text-xs text-ink-500"><span>${t('estDelivery').replace('{w}', esc(wilayaName()))}${dst === 'desk' ? ' · ' + t('desk') : ''}</span><span class="font-semibold">${fee ? money(fee) : `<span class="text-brand-700">${t('free')}</span>`}</span></div>
      <div class="flex justify-between items-baseline"><span class="text-sm font-semibold">${t('subtotal')}</span><span class="text-lg font-extrabold">${money(sub)}</span></div>
      <button data-act="goCheckout" class="w-full h-12 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition">${icon('lock', 'w-4 h-4')}${t('checkout')}</button>
      <div class="flex items-center justify-center gap-3 text-[11px] text-ink-500 pt-0.5 flex-wrap"><span class="inline-flex items-center gap-1">${icon('shield', 'w-3.5 h-3.5 text-brand-700')}${t('trust3')}</span></div>
    </div>` : `<div class="flex-1 grid place-items-center p-6">${emptyState(t('cartEmpty'), t('cartEmptySub'), 'closeCart', t('shopNow'))}</div>`;
  const newList = $('#cartBody .overflow-y-auto');
  if (newList) newList.scrollTop = listScroll;
}
function openCart() { renderCart(); openOv('cartDrawer'); }

/* ============================== WISHLIST / COMPARE ============================== */
function toggleWish(id) {
  const i = state.wish.indexOf(id);
  if (i >= 0) { state.wish.splice(i, 1); toast(t('tWishRem'), 'heart'); } else { state.wish.push(id); toast(t('tWishAdd'), 'heart'); }
  save(); syncButtons(id); updateBadges();
  if (state.view === 'wishlist') renderWishlist();
}
function toggleCmp(id) {
  const i = state.cmp.indexOf(id);
  if (i >= 0) { state.cmp.splice(i, 1); toast(t('tCmpRem'), 'layers'); }
  else { if (state.cmp.length >= 3) { toast(t('cmpFull'), 'info'); return; } state.cmp.push(id); toast(t('tCmpAdd'), 'layers'); }
  save(); syncButtons(id); renderCompareBar();
}
function syncButtons(id) {
  const on = state.wish.includes(id), c = state.cmp.includes(id);
  $$('[data-act="like"][data-id="' + id + '"]').forEach(b => { b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on); });
  $$('[data-act="cmp"][data-id="' + id + '"]').forEach(b => { b.classList.toggle('is-on', c); b.setAttribute('aria-pressed', c); });
}
function renderWishlist() {
  const items = state.wish.map(byId).filter(Boolean);
  $('#view-wishlist').innerHTML = `<div class="px-3 sm:px-0 pt-3 sm:pt-0">
    <h1 class="text-xl sm:text-2xl font-bold">${t('wishTitle')} <span class="text-sm font-semibold text-ink-500">(${items.length})</span></h1>
    <div class="mt-3 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">${items.length ? items.map(p => card(p)).join('') : emptyState(t('wishEmpty'), t('wishEmptySub'), 'nav', t('shopNow'), 'heart', 'data-view="catalog"')}</div></div>`;
}
function renderCompareBar() {
  const bar = $('#cmpBar'), items = state.cmp.map(byId).filter(Boolean);
  document.body.classList.toggle('has-cmp', items.length > 0);
  bar.classList.toggle('hidden', !items.length);
  if (!items.length) { bar.innerHTML = ''; return; }
  bar.innerHTML = `<div class="bg-ink text-white rounded-2xl p-2.5 shadow-float flex items-center gap-2">
    <div class="flex -space-x-2 rtl:space-x-reverse ps-1">${items.map(p => `<span class="w-8 h-10 rounded-lg bg-white p-1 ring-2 ring-ink">${renderProduct(p, 0, 'front')}</span>`).join('')}</div>
    <div class="flex-1 min-w-0 text-xs font-semibold truncate">${t('compare')} (${items.length}/3)</div>
    <button data-act="openCompare" class="h-9 px-3 rounded-xl bg-brand-600 hover:bg-brand-500 font-bold text-xs shrink-0 transition">${t('cmpNow')}</button>
    <button data-act="cmpClear" class="w-9 h-9 rounded-xl hover:bg-white/10 grid place-items-center shrink-0" aria-label="${t('cmpClear')}">${icon('x', 'w-4 h-4')}</button></div>`;
}
function renderCompare() {
  const items = state.cmp.map(byId).filter(Boolean), body = $('#compareBody');
  if (items.length < 2) { body.innerHTML = `<div class="p-10 text-center text-sm text-ink-500">${t('cmpEmpty')}</div>`; return; }
  const n = items.length, cols = `96px repeat(${n}, minmax(128px, 1fr))`;
  const best = (fn, dir) => { const v = items.map(fn).filter(x => x != null); return dir === 'min' ? Math.min(...v) : Math.max(...v); };
  const pB = best(p => p.p, 'min'), rB = best(p => p.r, 'max');
  const isAcc = p => p.cat === 'acc';
  const allPhones = items.every(p => !isAcc(p));
  const powerOf = p => isAcc(p) ? (p.watt || (spVals(p).find(([k]) => /power|puissance|قدرة|واط|watt/i.test(k)) || [])[1] || '—') : (p.s.chg || '—');
  const detailOf = p => isAcc(p)
    ? (accSpecRows(p).slice(1).map(([k, v]) => `<span class="block"><b class="font-semibold text-ink-700">${esc(k)}:</b> ${esc(v)}</span>`).join('') || '—')
    : [`${p.s.scr}`, `${p.s.chip}`, `${p.s.ram} GB · ${p.st.map(x => x[0]).join('/')}`, `${p.s.bat} mAh`, p.s.cam, p.s.front, p.s.os, p.s.g5 ? '5G' : '4G LTE', p.s.w + ' g'].map(x => `<span class="block">${esc(x)}</span>`).join('');
  let rows;
  if (allPhones) {
    const bB = best(p => p.s && p.s.bat, 'max'), wB = best(p => p.s && p.s.w, 'min');
    rows = [
      [t('spPrice'), p => `<span class="font-extrabold">${money(p.p)}</span>`, p => p.p === pB],
      [t('spScreen'), p => p.s ? p.s.scr : '—'],
      [t('spChip'), p => p.s ? p.s.chip : '—'],
      [t('spRam'), p => p.s ? p.s.ram + ' GB' : '—'],
      [t('spStorage'), p => p.st.map(x => x[0]).join(' / ')],
      [t('spBattery'), p => p.s ? p.s.bat + ' mAh' + (p.s.chg ? ' · ' + p.s.chg : '') : '—', p => !!(p.s && p.s.bat === bB)],
      [t('spCamera'), p => p.s ? p.s.cam : '—'],
      [t('spFront'), p => p.s ? p.s.front : '—'],
      [t('spNetwork'), p => p.s ? (p.s.g5 ? '5G' : '4G LTE') : '—'],
      [t('spOs'), p => p.s ? p.s.os : '—'],
      [t('spWeight'), p => p.s ? p.s.w + ' g' : '—', p => !!(p.s && p.s.w === wB)],
      [t('spRating'), p => `<span class="inline-flex items-center gap-1 font-bold">${star(true)}${p.r.toFixed(1)}</span>`, p => p.r === rB]
    ];
  } else {
    rows = [
      [t('spPrice'), p => `<span class="font-extrabold">${money(p.p)}</span>`, p => p.p === pB],
      [t('accType'), p => isAcc(p) ? esc(typeName(p.type)) : t('catPhones')],
      [t('powerLbl'), p => esc(powerOf(p))],
      [t('keySpecs'), p => `<div class="space-y-0.5 leading-relaxed">${detailOf(p)}</div>`],
      [t('spRating'), p => `<span class="inline-flex items-center gap-1 font-bold">${star(true)}${p.r.toFixed(1)}</span>`, p => p.r === rB]
    ];
  }
  const cell = (html, good) => `<div class="p-2.5 text-xs border-b border-black/5 leading-snug ${good ? 'bg-brand-50/80 text-brand-900 font-bold' : ''}">${html}${good ? `<span class="ms-1 inline-block px-1 py-0.5 rounded bg-brand-600 text-white text-[9px] align-middle">${t('cmpBest')}</span>` : ''}</div>`;
  body.innerHTML = `<div class="overflow-x-auto"><div class="min-w-[420px] grid" style="grid-template-columns:${cols}">
    <div class="p-2.5 border-b border-black/5"></div>
    ${items.map(p => `<div class="p-2.5 border-b border-black/5 text-center relative">
      <button data-act="cmpRm" data-id="${p.id}" class="absolute top-1.5 end-1.5 w-6 h-6 rounded-full bg-sand hover:bg-black/10 grid place-items-center" aria-label="${t('remove')}">${icon('x', 'w-3 h-3')}</button>
      <button data-act="open" data-id="${p.id}" class="mx-auto ${isAcc(p) ? 'w-20 h-20' : 'w-16 h-28'} block">${renderProduct(p, 0, 'front')}</button>
      <div class="text-[10px] text-ink-500 mt-1">${isAcc(p) ? esc(typeName(p.type)) : t('catPhones')}</div>
      <div class="text-xs font-bold leading-snug line-clamp-2 min-h-[32px]">${esc(p.n)}</div>
      ${stockOf(p) > 0
        ? `<button data-act="add" data-id="${p.id}" class="mt-1.5 h-8 px-2.5 rounded-lg bg-brand-700 hover:bg-brand-800 text-white text-[11px] font-bold transition">${t('addToCart')}</button>`
        : `<span class="mt-1.5 inline-flex items-center h-8 px-2.5 rounded-lg bg-sale/10 text-sale text-[11px] font-bold">${t('outOfStock')}</span>`}
    </div>`).join('')}
    ${rows.map(([label, fn, good]) => `<div class="p-2.5 text-[11px] font-bold text-ink-500 border-b border-black/5 bg-sand/40">${label}</div>` + items.map(p => cell(fn(p), good ? good(p) : false)).join('')).join('')}
  </div></div>`;
}

/* ============================== SEARCH ============================== */
function searchStr(p) {
  const tp = p.cat === 'acc' ? typeObj(p.type) : null;
  return norm([
    p.n,
    p.kw ? [p.kw.ar, p.kw.fr, p.kw.en].join(' ') : '',
    tp ? [tp.ar, tp.fr, tp.en].join(' ') : '',
    p.cat === 'phone' ? 'هاتف هاتف phone téléphone smartphone' : 'اكسسوار اكسسوارات accessoire accessory',
    ...(p.chips ? [p.chips.ar || [], p.chips.fr || [], p.chips.en || []].flat() : [])
  ].join(' '));
}
function renderSearch(q) {
  const nq = norm(q), body = $('#searchBody');
  const clr = $('#searchClear'); if (clr) clr.classList.toggle('hidden', !q);
  if (!nq) {
    body.innerHTML = `<div class="max-w-3xl mx-auto px-3 sm:px-6 py-4">
      <div class="text-xs font-bold text-ink-500 mb-2">${t('popular')}</div>
      <div class="flex flex-wrap gap-2">${POPULAR.map(s => `<button data-act="searchQ" data-q="${esc(s)}" class="px-3 h-9 rounded-full bg-sand hover:bg-brand-50 text-xs font-semibold transition">${esc(s)}</button>`).join('')}</div>
      <div class="text-xs font-bold text-ink-500 mt-6 mb-2">${t('shopByType')}</div>
      <div class="flex flex-wrap gap-2">${ACC_TYPES.map(tp => `<button data-act="cat" data-k="type:${tp.key}" class="inline-flex items-center gap-1.5 px-3 h-9 rounded-full bg-white border border-black/10 hover:border-brand-500 text-xs font-bold transition">${icon(tp.ico || 'check', 'w-3.5 h-3.5 text-brand-600')}${esc(typeName(tp.key))}</button>`).join('')}<button data-act="cat" data-k="phones" class="px-3 h-9 rounded-full bg-white border border-black/10 hover:border-brand-500 text-xs font-bold transition">${t('catPhones')}</button></div>
    </div>`;
    return;
  }
  const res = PRODUCTS.filter(p => searchStr(p).includes(nq)).sort((a, b) => ((a.cat === 'acc' ? 0 : 1) - (b.cat === 'acc' ? 0 : 1)) || (b.sold - a.sold));
  if (!res.length) { body.innerHTML = `<div class="max-w-3xl mx-auto px-3 sm:px-6 py-6">${emptyState(t('noResults'), t('noResultsSub'), '', '', 'search')}</div>`; return; }
  body.innerHTML = `<div class="max-w-3xl mx-auto px-3 sm:px-6 py-3">
    <div class="text-xs font-bold text-ink-500 mb-2">${res.length} ${t('results')}</div>
    <div class="divide-y divide-black/5">${res.slice(0, 14).map(p => `<button data-act="open" data-id="${p.id}" class="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-sand text-start transition">
      <span class="w-12 h-14 rounded-lg bg-sand p-1 shrink-0">${renderProduct(p, 0, 'front')}</span>
      <span class="flex-1 min-w-0"><span class="block font-bold text-sm truncate">${esc(p.n)}</span><span class="block text-xs text-ink-500 truncate">${p.cat === 'acc' ? esc(typeName(p.type)) + ' · ' : ''}${esc(chipsOf(p).join(' · '))}</span></span>
      <span class="text-end shrink-0"><span class="block font-extrabold text-sm">${money(p.p)}</span>${p.o ? `<span class="block text-[11px] line-through text-ink-300">${money(p.o)}</span>` : ''}</span>
    </button>`).join('')}</div></div>`;
}
function openSearch() {
  const inp = $('#searchInput'); inp.value = ''; renderSearch(''); openOv('searchOv');
  setTimeout(() => inp.focus(), 120);
}

/* ============================== WILAYA ============================== */
function renderWilayaSheet(q = '') {
  const nq = norm(q);
  const list = WILAYAS.filter(w => !nq || norm(w[1]).includes(nq) || norm(w[2]).includes(nq) || String(w[0]) === nq || String(w[0]).padStart(2, '0') === nq);
  $('#wilayaList').innerHTML = list.map(w => `<button data-act="setWilaya" data-code="${w[0]}" class="w-full flex items-center gap-3 px-3 h-12 rounded-xl hover:bg-sand text-start transition ${w[0] === state.wilaya ? 'bg-brand-50 text-brand-800 font-bold' : ''}">
    <span class="w-8 h-8 rounded-lg bg-white border border-black/5 grid place-items-center text-xs font-bold text-ink-500 shrink-0">${String(w[0]).padStart(2, '0')}</span>
    <span class="flex-1 min-w-0 truncate text-sm">${L === 'ar' ? w[1] : w[2]}${L === 'ar' ? `<span class="ms-2 text-[11px] text-ink-300 font-normal">${w[2]}</span>` : ''}</span>
    <span class="text-[11px] text-ink-500 shrink-0">${money(ZONES[w[3]].home)}</span>
    ${w[0] === state.wilaya ? icon('check', 'w-4 h-4 text-brand-700 shrink-0') : ''}
  </button>`).join('') || `<p class="text-sm text-ink-500 text-center py-8">${t('noResults')}</p>`;
}
function openWilaya() { const inp = $('#wilayaSearch'); inp.value = ''; renderWilayaSheet(''); openOv('wilayaOv'); }
function paintWilaya() { $$('.hdr-wilaya').forEach(el => { el.textContent = wilayaLabel(state.wilaya); }); }
function setWilaya(code) {
  state.wilaya = code; save();
  paintWilaya();
  if (state.pd) renderPD();
  renderCart();
  if (state.co && !state.co.done) { state.co.wilaya = code; renderCheckout(); }
  if (isOpen('wilayaOv')) closeOv('wilayaOv');
  toast(t('tWilaya'), 'pin');
}

/* ============================== CHECKOUT ============================== */
const validPhone = s => { const v = String(s).replace(/[\s\-().]/g, '').replace(/^\+?213/, '0'); return /^(05|06|07)\d{8}$/.test(v); };
function openCheckout() {
  syncCartStock();
  if (!state.cart.length) { toast(t('outOfStock'), 'bag'); return; }
  /* Drop lines that went out of stock, then clamp every quantity to the stock left. */
  const left = {};
  state.cart.forEach(ci => {
    const p = byId(ci.id); if (!p) return;
    const room = stockOf(p) - (left[p.id] || 0);
    ci.q = Math.max(0, Math.min(ci.q, room));
    left[p.id] = (left[p.id] || 0) + ci.q;
  });
  state.cart = state.cart.filter(ci => ci.q > 0); save(); updateBadges(); renderCart();
  if (!state.cart.length) { toast(t('outOfStock'), 'bag'); return; }
  state.co = {name: '', phone: '', wilaya: state.wilaya, commune: '', address: '', type: state.deliveryType || 'home', promo: false, promoCode: '', err: {}, sumOpen: window.innerWidth >= 1024, done: null, placing: false};
  ['productSheet', 'cartDrawer'].forEach(closeOv);
  renderCheckout(); openOv('checkoutOv');
  const p = $('#checkoutOv .ov-panel'); if (p) p.scrollTop = 0;
}
function coTotals() {
  const co = state.co, z = ZONES[wilayaZone(co.wilaya)], sub = cartSub();
  const fee = sub >= FREE_SHIP ? 0 : (co.type === 'home' ? z.home : z.desk);
  const disc = co.promo ? Math.round(sub * PROMO_PCT / 100) : 0;
  return {sub, fee, disc, total: sub - disc + fee, z};
}
function renderCheckout() {
  const co = state.co; if (!co) return;
  const coPanel = $('#checkoutBody'), coScroll = coPanel ? coPanel.scrollTop : 0;
  const {sub, fee, disc, total, z} = coTotals();
  const wname = wilayaName(co.wilaya), eta = tr(z.eta);
  const err = k => co.err[k] ? `<p class="err">${k === 'phone' ? t('phoneErr') : t('required')}</p>` : '';
  const bad = k => co.err[k] ? ' bad' : '';
  let body = '';
  if (co.done) {
    const o = co.done, msg = encodeURIComponent(t('waOrder').replace('{id}', o.id));
    body = `<div class="max-w-lg mx-auto text-center py-6">
      <div class="w-20 h-20 rounded-full bg-brand-100 text-brand-700 grid place-items-center mx-auto pop">${icon('check', 'w-10 h-10')}</div>
      <h3 class="mt-4 text-2xl font-bold">${t('okTitle')}</h3>
      <p class="mt-1 text-sm text-ink-500">${t('okSub')}</p>
      <div class="mt-5 bg-white rounded-2xl border border-black/5 p-4 text-start space-y-2.5">
        <div class="flex items-center justify-between gap-2"><span class="text-xs text-ink-500">${t('orderNo')}</span><button data-act="copyOrder" class="font-mono font-bold text-sm inline-flex items-center gap-1.5 hover:text-brand-700">${esc(o.id)}${icon('copy', 'w-4 h-4')}</button></div>
        <div class="flex justify-between text-sm gap-2"><span class="text-ink-500">${t('coDeliveryInfo')}</span><span class="font-semibold text-end">${esc(wilayaName(o.wilaya))} · ${o.type === 'home' ? t('home') : t('desk')}</span></div>
        <div class="flex justify-between text-sm gap-2"><span class="text-ink-500">${t('etaLabel')}</span><span class="font-semibold text-end">${esc(tr(ZONES[wilayaZone(o.wilaya)].eta))}</span></div>
        <div class="flex justify-between items-baseline pt-2 border-t border-black/5"><span class="font-bold text-sm">${t('total')}</span><span class="font-extrabold text-lg">${money(o.total)}</span></div>
      </div>
      <div class="mt-5">
        <a href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener" class="h-12 rounded-xl bg-[#25D366] hover:brightness-95 text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition w-full">${icon('wa', 'w-5 h-5')}${t('waConfirm')}</a>
      </div>
      <button data-act="continueShop" class="mt-4 text-sm font-bold text-brand-700 hover:text-brand-800">${t('continueShop')}</button>
    </div>`;
  } else {
    const summary = `<div class="bg-white rounded-2xl border border-black/5 p-3.5 sm:p-4">
      <button data-act="coSum" class="w-full flex items-center justify-between gap-2 text-start">
        <span class="font-bold text-sm flex items-center gap-2">${icon('bag', 'w-4 h-4 text-brand-700')}${t('summary')} <span class="text-xs font-semibold text-ink-500">(${cartCount()})</span></span>
        <span class="flex items-center gap-1.5 font-extrabold text-sm lg:hidden">${money(total)}${icon('chevD', 'w-4 h-4 text-ink-500 transition-transform ' + (co.sumOpen ? 'rotate-180' : ''))}</span>
      </button>
      <div class="${co.sumOpen ? 'block' : 'hidden'} mt-3 space-y-2 max-h-56 overflow-y-auto pe-1">
        ${state.cart.map(ci => { const p = byId(ci.id); return `<div class="flex items-center gap-2.5"><div class="w-9 h-11 rounded-lg bg-sand p-1 shrink-0">${renderProduct(p, ci.c, 'front')}</div><div class="flex-1 min-w-0"><div class="text-xs font-bold truncate">${esc(p.n)}</div><div class="text-[11px] text-ink-500 truncate">${esc(tr(p.c[ci.c][1]))}${p.cat === 'phone' ? ' · ' + p.st[ci.s][0] : ''} × ${ci.q}</div></div><div class="text-xs font-bold shrink-0">${money(priceOf(ci) * ci.q)}</div></div>`; }).join('')}
      </div>
      <div class="mt-3 pt-3 border-t border-black/5 space-y-1.5 text-xs sm:text-sm">
        <div class="flex justify-between"><span class="text-ink-500">${t('subtotal')}</span><span class="font-semibold">${money(sub)}</span></div>
        ${disc ? `<div class="flex justify-between text-brand-700"><span>${t('discount')} (${esc(PROMO)})</span><span class="font-semibold">-${money(disc)}</span></div>` : ''}
        <div class="flex justify-between gap-2"><span class="text-ink-500">${t('delivery')} — ${esc(wname)}${co.type === 'desk' ? ' · ' + t('desk') : ''}</span><span class="font-semibold">${fee ? money(fee) : `<span class="text-brand-700">${t('free')}</span>`}</span></div>
        <div class="flex justify-between items-baseline pt-2 border-t border-black/5"><span class="font-bold">${t('total')}</span><span class="font-extrabold text-base sm:text-lg">${money(total)}</span></div>
      </div>
      <div class="mt-3 flex gap-2">
        <input id="promoInput" dir="ltr" value="${co.promo ? esc(PROMO) : esc(co.promoCode || '')}" placeholder="${t('promoPh')}" autocapitalize="characters" autocorrect="off" spellcheck="false" class="flex-1 min-w-0 h-10 px-3 rounded-xl bg-sand text-xs font-semibold uppercase outline-none focus:ring-2 focus:ring-brand-500" aria-label="${t('promoPh')}">
        <button data-act="promoApply" class="h-10 px-3.5 rounded-xl bg-ink hover:bg-ink-700 text-white text-xs font-bold shrink-0 transition">${t('apply')}</button>
      </div>
      <p class="mt-1.5 text-[11px] ${co.promo ? 'text-brand-700 font-semibold' : 'text-ink-500'}">${co.promo ? '✓ ' + t('promoOk') : t('promoHint').replace('ZAYEN10', esc(PROMO))}</p>
    </div>`;
    const info = `<div class="bg-white rounded-2xl border border-black/5 p-4 sm:p-5 space-y-4">
      <h3 class="font-bold text-sm sm:text-base flex items-center gap-2">${icon('truck', 'w-5 h-5 text-brand-700')}${t('coDeliveryInfo')}</h3>
      <div><label class="lbl" for="coName">${t('fullName')} *</label><input id="coName" data-co="name" value="${esc(co.name)}" class="inp${bad('name')}" placeholder="${t('fullNamePh')}" autocomplete="name">${err('name')}</div>
      <div><label class="lbl" for="coPhone">${t('phone')} *</label><input id="coPhone" data-co="phone" type="tel" inputmode="tel" dir="ltr" value="${esc(co.phone)}" class="inp${bad('phone')}" placeholder="0550 12 34 56" autocomplete="tel">${err('phone')}</div>
      <div class="grid sm:grid-cols-2 gap-3">
        <div><label class="lbl" for="coWilaya">${t('wilaya')} *</label><select id="coWilaya" class="inp">${WILAYAS.map(w => `<option value="${w[0]}" ${w[0] === +co.wilaya ? 'selected' : ''}>${String(w[0]).padStart(2, '0')} — ${w[1]}</option>`).join('')}</select></div>
        <div><label class="lbl" for="coCommune">${t('commune')} *</label><input id="coCommune" data-co="commune" value="${esc(co.commune)}" class="inp${bad('commune')}" placeholder="${t('communePh')}" autocomplete="address-level2">${err('commune')}</div>
      </div>
      <div><div class="lbl">${t('deliveryType')}</div><div class="grid grid-cols-2 gap-2.5">
        ${[['home', t('home'), t('homeDesc'), z.home], ['desk', t('desk'), t('deskDesc'), z.desk]].map(([k, a, b, f]) => `<button type="button" data-act="coType" data-type="${k}" class="p-3 rounded-xl border-2 text-start transition ${co.type === k ? 'border-brand-600 bg-brand-50/50' : 'border-black/10 hover:border-black/20'}"><div class="flex items-center justify-between gap-1"><span class="font-bold text-xs sm:text-sm">${a}</span><span class="text-xs font-bold text-brand-700">${sub >= FREE_SHIP ? t('free') : money(f)}</span></div><p class="text-[11px] text-ink-500 mt-0.5 leading-snug">${b}</p></button>`).join('')}
      </div></div>
      ${co.type === 'home' ? `<div><label class="lbl" for="coAddress">${t('address')} *</label><input id="coAddress" data-co="address" value="${esc(co.address)}" class="inp${bad('address')}" placeholder="${t('addressPh')}" autocomplete="street-address">${err('address')}</div>` : ''}
      <div class="rounded-xl bg-brand-50 p-3 text-xs flex items-start gap-2 text-brand-900">${icon('info', 'w-4 h-4 text-brand-700 shrink-0 mt-0.5')}<span><b>${t('etaLabel')}:</b> ${esc(eta)} · <b>${t('courier')}:</b> ${z.courier}</span></div>
    </div>`;
    body = `<div class="grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
      <div class="lg:col-span-7">${info}</div>
      <div class="lg:col-span-5 order-first lg:order-last lg:sticky lg:top-20">${summary}</div>
    </div>`;
  }
  $('#checkoutBody').innerHTML = `
  <div class="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-black/5">
    <div class="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center gap-2">
      <button data-act="coBack" class="w-10 h-10 rounded-xl hover:bg-sand grid place-items-center shrink-0" aria-label="${t('close')}">${icon('x', 'w-5 h-5')}</button>
      <h2 class="flex-1 font-bold text-base sm:text-lg truncate">${co.done ? t('okTitle') : t('coTitle')}</h2>
    </div>
  </div>
  <div class="max-w-5xl mx-auto px-3 sm:px-6 py-4 sm:py-6">${body}</div>
  ${co.done ? '' : `<div class="sticky bottom-0 z-20 bg-white/95 backdrop-blur border-t border-black/5 p-3 pb-[max(.75rem,env(safe-area-inset-bottom))]">
    <div class="max-w-5xl mx-auto flex items-center gap-3">
      <div class="hidden sm:block shrink-0"><div class="text-[11px] text-ink-500">${t('total')}</div><div class="font-extrabold text-lg">${money(total)}</div></div>
      <button data-act="coNext" class="flex-1 h-12 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition">${icon('check', 'w-4 h-4')}<span>${t('placeOrder')}</span></button>
    </div></div>`}`;
  if (coPanel) coPanel.scrollTop = coScroll;
}
function coBack() {
  const co = state.co; if (!co) return;
  if (co.done) { state.co = null; closeOv('checkoutOv'); go('home'); return; }
  closeOv('checkoutOv');
}
function coNext() {
  const co = state.co; if (!co || co.done || co.placing) return;
  co.err = {};
  if (co.name.trim().length < 3) co.err.name = 1;
  if (!validPhone(co.phone)) co.err.phone = 1;
  if (!(co.wilaya >= 1 && co.wilaya <= 58)) co.err.wilaya = 1;
  if (co.commune.trim().length < 2) co.err.commune = 1;
  if (co.type === 'home' && co.address.trim().length < 4) co.err.address = 1;
  if (Object.keys(co.err).length) { renderCheckout(); const el = $('#checkoutOv .bad'); if (el) el.scrollIntoView({block: 'center'}); return; }
  placeOrder();
}
async function placeOrder() {
  const co = state.co; if (!co || co.placing) return;
  co.placing = true;
  const btn = $('#checkoutOv [data-act="coNext"]');
  if (btn) { btn.disabled = true; btn.classList.add('opacity-70'); }
  try {
    const order = await api('/orders', {method: 'POST', body: JSON.stringify({
      items: state.cart.map(ci => ({id: ci.id, c: ci.c, s: ci.s, q: ci.q})),
      name: co.name.trim(), phone: co.phone.trim(), wilaya: +co.wilaya, commune: co.commune.trim(), address: co.type === 'home' ? co.address.trim() : '',
      type: co.type, promo: co.promo ? PROMO : ''
    })});
    state.orders.unshift(order); state.cart = []; co.done = order; co.placing = false;
    save(); updateBadges(); renderCheckout();
    const p = $('#checkoutOv .ov-panel'); if (p) p.scrollTop = 0;
    /* Refresh stock counts in the background after the decrement. */
    loadProducts().then(() => { if (state.view === 'catalog') renderCatalog(); });
  } catch (e) {
    co.placing = false;
    if (btn) { btn.disabled = false; btn.classList.remove('opacity-70'); }
    const data = (e && e.data) || {};
    if (e && e.status === 409 && (data.error === 'stock' || data.error === 'item')) {
      await loadProducts();
      syncCartStock();
      const prod = data.product ? byId(data.product) : null;
      toast(t('stockErr').replace('{n}', prod ? prod.n : ''), 'info');
      if (state.view === 'catalog') renderCatalog();
      if (state.pd) renderPD();
      if (!state.cart.length) { state.co = null; closeOv('checkoutOv'); openCart(); return; }
      renderCheckout();
    } else {
      toast(t('orderErr'), 'info');
    }
  }
}
function applyPromo() {
  const co = state.co, inp = $('#promoInput'); if (!co) return;
  const v = (inp ? inp.value : '').trim().toUpperCase();
  co.promoCode = v;
  co.promo = v === PROMO;
  toast(co.promo ? t('promoOk') : t('promoBad'), co.promo ? 'check' : 'info');
  renderCheckout();
}
function copyText(s, msg) {
  const done = () => toast(msg || t('copied'), 'copy');
  try { navigator.clipboard.writeText(s).then(done, fallback); } catch (e) { fallback(); }
  function fallback() { const ta = document.createElement('textarea'); ta.value = s; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} ta.remove(); done(); }
}

/* ============================== NAVIGATION / OVERLAYS ============================== */
function go(view, o = {}) {
  if (!view || !document.getElementById('view-' + view)) return;
  if (o.deals) { state.cat = 'acc'; clearFilters(); state.f.deals = true; view = 'catalog'; }
  else if (view === 'catalog' && !o.keep) state.f.deals = false;
  state.view = view;
  $$('.view').forEach(v => v.classList.toggle('hidden', v.id !== 'view-' + view));
  $$('.bnav').forEach(b => { const on = b.dataset.nav === view; b.classList.toggle('active', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
  if (view === 'catalog') renderCatalog();
  else if (view === 'wishlist') renderWishlist();
  window.scrollTo(0, 0);
  if (!o.fromURL) syncURL(true);
}
function syncURL(push) {
  const u = new URL(location.href);
  u.search = ''; u.hash = '';
  if (isOpen('productSheet') && state.pd) u.searchParams.set('p', state.pd.id);
  else if (state.view && state.view !== 'home') u.searchParams.set('view', state.view);
  const target = u.pathname + u.search, cur = location.pathname + location.search;
  if (push && target !== cur) history.pushState(null, '', target);
  else history.replaceState(null, '', target);
}
function applyURL() {
  const q = new URLSearchParams(location.search);
  const pid = q.get('p'), view = q.get('view');
  if (pid && byId(pid)) { openProduct(pid, {fromURL: true}); return; }
  if (isOpen('productSheet')) { closeOv('productSheet'); state.pd = null; }
  const known = view && document.getElementById('view-' + view) && view !== 'account' && view !== 'track';
  go(known ? view : 'home', {fromURL: true});
}
window.addEventListener('popstate', applyURL);
const ovStack = [];
const ovFocus = {};
const isOpen = id => ovStack.includes(id);
function openOv(id) {
  const el = document.getElementById(id); if (!el) return;
  if (!ovStack.includes(id)) { ovFocus[id] = document.activeElement; ovStack.push(id); }
  el.classList.add('open'); document.body.classList.add('lock');
  const panel = el.querySelector('.ov-panel');
  if (panel) { panel.setAttribute('tabindex', '-1'); try { panel.focus({preventScroll: true}); } catch (e) {} }
}
function closeOv(id) {
  const el = document.getElementById(id); if (!el) return;
  el.classList.remove('open');
  const i = ovStack.indexOf(id); if (i >= 0) ovStack.splice(i, 1);
  const lf = ovFocus[id]; delete ovFocus[id];
  if (lf && document.contains(lf) && lf.focus) { try { lf.focus({preventScroll: true}); } catch (e) {} }
  if (!ovStack.length) document.body.classList.remove('lock');
  if (id === 'cartDrawer') { const b = $('[data-nav="cart"]'); if (b) b.classList.remove('active'); }
}
let toastT;
function toast(msg, ico = 'check') {
  const el = $('#toast');
  el.innerHTML = `<span class="w-6 h-6 rounded-full bg-violet-400/20 text-violet-300 grid place-items-center shrink-0">${icon(ico, 'w-3.5 h-3.5')}</span><span>${esc(msg)}</span>`;
  el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2300);
}

/* ============================== LANGUAGE ============================== */
function setLang() {
  L = 'ar'; state.lang = 'ar';
  const html = document.documentElement;
  html.lang = 'ar'; html.dir = 'rtl';
  document.title = TITLES.ar;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  const brandA = $('#brandA'); if (brandA) brandA.textContent = t('brandA');
  const brandB = $('#brandB'); if (brandB) brandB.textContent = t('brandB');
  paintWilaya();
  $$('[data-wa]').forEach(a => { a.href = 'https://wa.me/' + WA; });
  renderHome(); renderCatalog(); renderWishlist(); renderCart();
  renderWilayaSheet(($('#wilayaSearch') || {}).value || ''); renderFilterSheet(); renderCompareBar();
  if (state.pd) renderPD();
  if (state.co) renderCheckout();
  if (isOpen('compareOv')) renderCompare();
  hydrateIcons(); updateBadges(); save();
}

/* ============================== EVENTS ============================== */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  const act = el.dataset.act, id = el.dataset.id;
  switch (act) {
    case 'nav': go(el.dataset.view, {deals: el.dataset.deals}); break;

    case 'open': openProduct(id); break;
    case 'add': addToCart(id, 0, 0, 1); break;
    case 'like': toggleWish(id); break;
    case 'cmp': toggleCmp(id); if (isOpen('compareOv')) renderCompare(); break;
    case 'cat': pickCategory(el.dataset.k); break;
    case 'under10': state.cat = 'acc'; clearFilters(); state.f.max = 10000; go('catalog', {keep: true}); break;
    case 'newArr': state.cat = 'acc'; clearFilters(); state.f.sort = 'new'; go('catalog', {keep: true}); break;
    case 'openSearch': openSearch(); break;
    case 'closeSearch': closeOv('searchOv'); break;
    case 'searchClear': { const i = $('#searchInput'); i.value = ''; renderSearch(''); i.focus(); break; }
    case 'searchQ': { const i = $('#searchInput'); i.value = el.dataset.q; renderSearch(el.dataset.q); break; }
    case 'openCart': openCart(); { const b = $('[data-nav="cart"]'); if (b) b.classList.add('active'); } break;
    case 'closeCart': closeOv('cartDrawer'); break;
    case 'cartInc': cartQty(el.dataset.k, 1); break;
    case 'cartDec': cartQty(el.dataset.k, -1); break;
    case 'cartRm': cartRemove(el.dataset.k); break;
    case 'goCheckout': openCheckout(); break;
    case 'openWilaya': openWilaya(); break;
    case 'closeWilaya': closeOv('wilayaOv'); break;
    case 'setWilaya': setWilaya(+el.dataset.code); break;
    case 'openFilter': renderFilterSheet(); openOv('filterOv'); { const fb = $('#filterBody'); if (fb) fb.scrollTop = 0; } break;
    case 'closeFilter': closeOv('filterOv'); break;
    case 'fPreset': state.f.max = +el.dataset.v; afterFilter(); break;
    case 'fType': state.f.type = el.dataset.v; afterFilter(); break;
    case 'fRam': state.f.ram = state.f.ram === +el.dataset.v ? 0 : +el.dataset.v; afterFilter(); break;
    case 'fSt': state.f.st = state.f.st === +el.dataset.v ? 0 : +el.dataset.v; afterFilter(); break;
    case 'fG5': state.f.g5 = !state.f.g5; afterFilter(); break;
    case 'fBat': state.f.bat = !state.f.bat; afterFilter(); break;
    case 'fClear': clearFilters(); afterFilter(); break;
    case 'rmFilter': { const k = el.dataset.k, f = state.f; if (k === 'deals') f.deals = false; else if (k === 'max') f.max = capOf(state.cat); else if (k === 'type') f.type = ''; else if (k === 'ram') f.ram = 0; else if (k === 'st') f.st = 0; else if (k === 'g5') f.g5 = false; else if (k === 'bat') f.bat = false; renderCatalog(); break; }
    case 'pdColor': state.pd.color = +el.dataset.i; renderPD(); break;
    case 'pdStorage': state.pd.storage = +el.dataset.i; renderPD(); break;
    case 'pdView': state.pd.view = el.dataset.view; renderPD(); break;
    case 'pdImg': state.pd.img = +el.dataset.i; renderPD(); break;
    case 'pdFlip': state.pd.view = state.pd.view === 'front' ? 'back' : 'front'; renderPD(); break;
    case 'pdTab': state.pd.tab = el.dataset.tab; renderPD(); break;
    case 'pdAdd': addToCart(state.pd.id, state.pd.color, state.pd.storage, 1); break;
    case 'pdBuy': if (addToCart(state.pd.id, state.pd.color, state.pd.storage, 1, true)) openCheckout(); break;
    case 'share': { const p = byId(id), url = location.origin + location.pathname + '?p=' + id; if (navigator.share) { navigator.share({title: p.n, text: p.n + ' — ' + money(p.p), url}).catch(() => {}); } else copyText(url, t('copied')); break; }
    case 'openCompare': if (state.cmp.length < 2) { toast(t('cmpEmpty'), 'info'); break; } renderCompare(); openOv('compareOv'); break;
    case 'closeCompare': closeOv('compareOv'); break;
    case 'cmpClear': state.cmp = []; save(); renderCompareBar(); PRODUCTS.forEach(p => syncButtons(p.id)); if (isOpen('compareOv')) renderCompare(); break;
    case 'cmpRm': toggleCmp(id); if (isOpen('compareOv')) renderCompare(); break;
    case 'closeOv': { const ov = el.closest('.ov'); if (ov) closeOv(ov.id); if (ov && ov.id === 'productSheet') { state.pd = null; syncURL(false); } break; }
    case 'heroDot': heroGo(+el.dataset.i); heroPause = Date.now() + 12000; break;
    case 'coBack': coBack(); break;
    case 'coNext': coNext(); break;
    case 'coType': state.co.type = el.dataset.type; state.deliveryType = el.dataset.type; save(); renderCheckout(); break;
    case 'coSum': state.co.sumOpen = !state.co.sumOpen; renderCheckout(); break;
    case 'promoApply': applyPromo(); break;
    case 'copyOrder': if (state.co && state.co.done) copyText(state.co.done.id, t('tCopied')); break;
    case 'continueShop': state.co = null; closeOv('checkoutOv'); go('home'); break;
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (el.id === 'fPrice') {
    state.f.max = +el.value;
    const v = $('#fPriceVal'); if (v) v.textContent = state.f.max >= capOf(state.cat) ? t('any') : money(state.f.max);
    const b = $('#fApplyBtn'); if (b) b.textContent = t('showResults') + ' (' + filtered().length + ')';
    renderCatalog();
  } else if (el.id === 'searchInput') renderSearch(el.value);
  else if (el.id === 'wilayaSearch') renderWilayaSheet(el.value);
  else if (el.dataset.co && state.co) {
    state.co[el.dataset.co] = el.value;
    if (el.classList.contains('bad')) {
      el.classList.remove('bad');
      const er = el.parentElement.querySelector('.err'); if (er) er.remove();
    }
  } else if (el.id === 'promoInput' && state.co) {
    state.co.promoCode = el.value;
  }
});
document.addEventListener('change', e => {
  const el = e.target;
  if (el.id === 'sortSel') { state.f.sort = el.value; renderCatalog(); }
  else if (el.id === 'coWilaya' && state.co) {
    const code = +el.value;
    if (code >= 1 && code <= 58) {
      state.co.wilaya = code; state.wilaya = code; save(); paintWilaya();
      if (state.pd) renderPD();
      renderCart(); renderCheckout();
    }
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && ovStack.length) closeOv(ovStack[ovStack.length - 1]);
  else if (e.key === 'Enter' && e.target.id === 'searchInput') { const first = $('#searchBody [data-act="open"]'); if (first) { e.preventDefault(); first.click(); } }
});
document.addEventListener('scroll', e => { if (e.target && e.target.id === 'heroTrack') updateDots(); }, true);
document.addEventListener('pointerdown', e => { if (e.target.closest && e.target.closest('#heroTrack')) heroPause = Date.now() + 12000; }, {passive: true});

let ticking = false;
window.addEventListener('scroll', () => {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => { const h = $('#siteHeader'); if (h) h.classList.toggle('compact', window.scrollY > 90); ticking = false; });
}, {passive: true});

/* ============================== INIT ============================== */
async function boot() {
  await loadProducts();
  load();
  setLang(state.lang, false);
  $('#footFlag').innerHTML = flagSVG('w-5 h-3.5');
  tickTimer();
  setInterval(tickTimer, 1000);
  setInterval(() => {
    const tr = $('#heroTrack');
    if (!tr || state.view !== 'home' || document.hidden || ovStack.length || Date.now() < heroPause || !tr.clientWidth) return;
    const i = Math.round(Math.abs(tr.scrollLeft) / tr.clientWidth);
    heroGo((i + 1) % tr.children.length);
  }, 6500);
  applyURL();
}
boot();
})();