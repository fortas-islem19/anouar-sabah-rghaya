// العروض المتوفرة — مأخوذة من ملصقات الوكالة. الأسعار بالدينار الجزائري للشخص الواحد.
// page: الصفحة التي يظهر فيها العرض (ramadan | shaban | jan1 — انظر pages.js).
// until: آخر يوم يظهر فيه العرض (YYYY-MM-DD)، وبعده يختفي تلقائياً (وتختفي الصفحة إن لم يبقَ فيها عرض).
// children: أسعار الأطفال بدون سرير { baby: من 0 إلى 2 سنة، kid: من 2 إلى 12 سنة }. الطفل مع سرير يدفع سعر الغرفة.
// childBedDiscount: خصم على الطفل مع سرير (اختياري).
// airports: مطارات الانطلاق المتاحة. departures: مواعيد الانطلاق التي تظهر في الاستمارة.
// hotels[].rooms: أسعار الغرف. hotels[].fromPrice: فندق نملك له سعر «ابتداءً من» فقط. hotels[].note: ملاحظة تحت الفندق.
// hotels[].meals: خيارات الإطعام الاختيارية، السعر للشخص.
// poster: null = لم يُرفع الملصق بعد (تظهر صورة بديلة).

import { todayAlgiers } from '../lib/date.js';

export const ROOM_LABELS = {
  double: 'ثنائية',
  triple: 'ثلاثية',
  quad: 'رباعية',
  quint: 'خماسية',
};

export const ROOM_CAPACITY = { double: 2, triple: 3, quad: 4, quint: 5 };

const KIDS_80_150 = { baby: 80000, kid: 150000 };
const KIDS_90_210 = { baby: 90000, kid: 210000 };

export const childPrices = (offer) => (offer?.children ? [
  { id: 'baby', label: 'من 0 إلى 2 سنة (بدون سرير)', price: offer.children.baby },
  { id: 'kid', label: 'من 2 إلى 12 سنة (بدون سرير)', price: offer.children.kid },
  { id: 'withBed', label: 'طفل مع سرير', withBed: true },
] : []);

const AIRPORTS = ['مطار الجزائر', 'مطار قسنطينة', 'مطار أدرار'];
const RAMADAN_AIRPORTS = ['مطار الجزائر', 'مطار قسنطينة', 'مطار وهران', 'مطار أدرار', 'مطار آخر (اكتبه في الملاحظات)'];
const MEALS_RAMADAN = [{ id: 'meals', label: 'الإطعام في مكة (إفطار + سحور)', price: 30000 }];
const RAM_SUBTITLE = 'عمرة رمضان 2027 – رحلات مباشرة والانطلاق من جميع المطارات';
const RAM_HIGHLIGHTS = ['رحلات مباشرة (الخطوط السعودية / الجوية الجزائرية)', 'الانطلاق من جميع المطارات', 'ثلاثة فنادق للاختيار في مكة المكرمة'];
const SULAIMAN = 'فندق سليمان موسى العليان (شارع ربيع ذاخر)';
const NO_QUINT = 'الغرفة الخماسية غير متوفرة في هذا الفندق';

export const offers = [
  // ===================== رمضان 2027 =====================
  {
    id: 'ram-week',
    page: 'ramadan',
    badge: 'أسبوع شعبان + أسبوع رمضان',
    title: 'عمرة رمضان 2027 – أسبوع شعبان + أسبوع رمضان',
    subtitle: RAM_SUBTITLE,
    departures: ['حسب الرزنامة'],
    airports: RAMADAN_AIRPORTS,
    poster: '/images/offer-ram-week.jpg',
    children: KIDS_90_210,
    until: '2027-03-10',
    highlights: RAM_HIGHLIGHTS,
    hotels: [
      { id: 'sulaiman', name: SULAIMAN, rooms: { quad: 243000, triple: 255000, double: 282000 }, note: NO_QUINT },
      { id: 'rayan', name: 'فندق ريان الجوار', rooms: { quint: 245000, quad: 255000, triple: 272000, double: 307000 } },
      { id: 'infinity', name: 'فندق إنفينيتي 5 نجوم', stars: 5, rooms: { quint: 345000, quad: 362000, triple: 388000, double: 434000 } },
    ],
  },
  {
    id: 'ram-first15',
    page: 'ramadan',
    badge: '15 يوماً الأولى',
    title: 'عمرة رمضان 2027 – عرض 15 يوماً الأولى',
    subtitle: RAM_SUBTITLE,
    departures: ['حسب الرزنامة'],
    airports: RAMADAN_AIRPORTS,
    poster: '/images/offer-ram-rayan.jpg',
    children: KIDS_90_210,
    until: '2027-03-10',
    highlights: RAM_HIGHLIGHTS,
    hotels: [
      { id: 'sulaiman', name: SULAIMAN, rooms: { quad: 258000, triple: 270000, double: 297000 }, note: NO_QUINT, meals: MEALS_RAMADAN },
      { id: 'rayan', name: 'فندق ريان الجوار', rooms: { quint: 260000, quad: 270000, triple: 287000, double: 322000 }, meals: MEALS_RAMADAN },
      {
        id: 'infinity',
        name: 'فندق إنفينيتي 5 نجوم',
        stars: 5,
        rooms: { quint: 375000, quad: 392000, triple: 418000, double: 464000 },
        note: 'السعر يشمل الإفطار من 01 رمضان إلى 19 رمضان',
      },
    ],
  },
  {
    id: 'ram-second15',
    page: 'ramadan',
    badge: '15 يوماً الثانية',
    title: 'عمرة رمضان 2027 – عرض 15 يوماً الثانية',
    subtitle: RAM_SUBTITLE,
    departures: ['حسب الرزنامة'],
    airports: RAMADAN_AIRPORTS,
    poster: '/images/offer-ram-second15.jpg',
    children: KIDS_90_210,
    until: '2027-03-10',
    highlights: RAM_HIGHLIGHTS,
    hotels: [
      { id: 'sulaiman', name: SULAIMAN, rooms: { quad: 329000, triple: 359000, double: 420000 }, note: NO_QUINT, meals: MEALS_RAMADAN },
      { id: 'rayan', name: 'فندق ريان الجوار', rooms: { quint: 393000, quad: 432000, triple: 497000, double: 626000 }, meals: MEALS_RAMADAN },
      {
        id: 'infinity',
        name: 'فندق إنفينيتي 5 نجوم',
        stars: 5,
        rooms: { quint: 549000, quad: 587000, triple: 646000, double: 760000 },
        note: 'الإطعام مشمول في السعر: الإفطار من 01 إلى 19 رمضان، والإفطار + السحور من 20 إلى 30 رمضان',
      },
    ],
  },
  {
    id: 'ram-30-21',
    page: 'ramadan',
    badge: 'شهر / 21 يوماً',
    title: 'عمرة رمضان 2027 – عرض شهر / 21 يوماً',
    subtitle: RAM_SUBTITLE,
    departures: ['عرض شهر رمضان كاملاً', 'عرض 21 يوماً'],
    airports: RAMADAN_AIRPORTS,
    poster: '/images/offer-ram-rayan.jpg',
    children: KIDS_90_210,
    until: '2027-03-10',
    highlights: ['فندق ريان الجوار أو سليمان الراجحي', ...RAM_HIGHLIGHTS.slice(0, 2), 'إفطار + سحور اختياري في مكة فقط'],
    hotels: [
      {
        id: 'sulaiman',
        name: SULAIMAN,
        rooms: { quad: 343000, triple: 379000, double: 449000 },
        note: NO_QUINT,
        meals: [{ id: 'meals-sul', label: 'إفطار + سحور في مكة', price: 70000 }],
      },
      {
        id: 'rayan',
        name: 'فندق ريان الجوار',
        rooms: { quint: 415000, quad: 459000, triple: 532000, double: 679000 },
        meals: [{ id: 'meals-ray', label: 'إفطار + سحور في مكة', price: 70000 }],
      },
    ],
  },

  // ===================== شعبان / جانفي 2027 =====================
  {
    id: 'week-jan-6-12',
    page: 'shaban',
    badge: '06 – 12 جانفي',
    title: 'عمرة أسبوع – من 06 إلى 12 جانفي',
    subtitle: 'الذهاب 06 جانفي والعودة 12 جانفي – الوصول إلى جدة – الخطوط السعودية',
    departures: ['06 جانفي – العودة 12 جانفي'],
    airports: ['مطار الجزائر'],
    poster: '/images/offer-week-jan.jpg',
    children: KIDS_80_150,
    until: '2027-01-06',
    highlights: ['رحلة مع الخطوط الجوية السعودية', 'الإقامة في فندق إنفينيتي 5 نجوم', 'الإطعام اختياري في مكة المكرمة'],
    hotels: [
      {
        id: 'infinity',
        name: 'فندق إنفينيتي 5 نجوم',
        stars: 5,
        rooms: { quint: 205000, quad: 215000, triple: 226000, double: 253000 },
        meals: [{ id: 'makkah', label: 'الإطعام في مكة المكرمة', price: 18000 }],
      },
    ],
  },
  {
    id: 'shaban-1448',
    page: 'shaban',
    badge: 'شعبان 1448',
    title: 'عمرة شعبان 1448 هـ',
    subtitle: 'من 10 إلى 31 جانفي 2027 – 04 ليالي بالمدينة المنورة',
    departures: ['من 10 إلى 31 جانفي 2027'],
    airports: ['مطار الجزائر', 'مطار قسنطينة', 'مطار أدرار', 'مطار وهران'],
    poster: '/images/offer-shaban-1448.jpg',
    children: KIDS_80_150,
    until: '2027-01-31',
    highlights: [
      'الانطلاق من مطارات الجزائر – قسنطينة – أدرار – وهران',
      '04 ليالي بالمدينة المنورة',
      'أربعة فنادق للاختيار في مكة المكرمة',
      'الإطعام اختياري',
    ],
    hotels: [
      {
        id: 'rayan',
        name: 'فندق ريان الجوار',
        rooms: { quint: 228000, quad: 238000, triple: 255000, double: 290000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 30000 }],
      },
      {
        id: 'address-salah',
        name: 'فندق العنوان أجياد / الصلاح أجياد',
        rooms: { quint: 234900, quad: 250000, triple: 280000, double: 330000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 30000 }],
      },
      {
        id: 'infinity',
        name: 'فندق إنفينيتي 5 نجوم',
        stars: 5,
        rooms: { quint: 258000, quad: 277000, triple: 307000, double: 370000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 35000 }],
      },
    ],
  },

  // ===================== عمرة أوائل جانفي =====================
  {
    id: 'jan1',
    page: 'jan1',
    badge: 'أوائل جانفي',
    title: 'عمرة أوائل جانفي',
    subtitle: 'رحلات من 02 إلى 09 جانفي – 04 ليالي بالمدينة المنورة',
    departures: ['من 02 إلى 09 جانفي'],
    airports: AIRPORTS,
    poster: '/images/offer-dec.jpg',
    children: KIDS_80_150,
    until: '2027-01-09',
    highlights: [
      'الانطلاق من مطارات الجزائر – قسنطينة – أدرار',
      '04 ليالي في المدينة المنورة: فندق معين طيبة 3 نجوم',
      'مكة المكرمة: ريان الجوار أو العنوان أجياد أو إنفينيتي 5 نجوم',
      'الإطعام اختياري',
    ],
    hotels: [
      {
        id: 'rayan',
        name: 'فندق ريان الجوار (مكة) + معين طيبة (المدينة)',
        rooms: { quint: 223000, quad: 233000, triple: 250000, double: 285000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 30000 }],
      },
      {
        id: 'address',
        name: 'فندق العنوان أجياد (مكة) + معين طيبة (المدينة)',
        rooms: { quint: 229900, quad: 245000, triple: 275000, double: 325000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 30000 }],
      },
      {
        id: 'infinity',
        name: 'فندق إنفينيتي 5 نجوم (مكة) + معين طيبة (المدينة)',
        stars: 5,
        rooms: { quint: 253000, quad: 272000, triple: 302000, double: 365000 },
        meals: [{ id: 'meals', label: 'الإطعام', price: 35000 }],
      },
    ],
  },
];

// كل فندق له كائن rooms (فارغ إن لم تتوفر جداول غرف)
offers.forEach((o) => o.hotels.forEach((h) => { h.rooms = h.rooms || {}; }));

// العروض التي لم ينتهِ تاريخها، وعروض صفحة معيّنة
export const activeOffers = () => {
  const today = todayAlgiers();
  return offers.filter((o) => !o.until || o.until >= today);
};
export const offersOfPage = (pageId) => activeOffers().filter((o) => o.page === pageId);

export const minPrice = (offer) => {
  const all = offer.hotels.flatMap((h) => [...Object.values(h.rooms || {}), ...(h.fromPrice ? [h.fromPrice] : [])]);
  if (offer.fromPrice) all.push(offer.fromPrice);
  return all.length ? Math.min(...all) : null;
};

// أقل سعر في مجموعة عروض (لبطاقة الصفحة في الرئيسية)
export const lowestPrice = (list) => {
  const prices = list.map(minPrice).filter(Boolean);
  return prices.length ? Math.min(...prices) : null;
};

export const formatDZD = (n) =>
  n == null ? 'عند الاتصال' : `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.')} دج`;
