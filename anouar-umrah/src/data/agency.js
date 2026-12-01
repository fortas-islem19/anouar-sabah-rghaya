// معلومات الوكالة — عدّلها هنا فقط وستتغيّر في كامل الصفحة
export const agency = {
  name: 'أنوار الصباح للسياحة والأسفار',
  latinName: 'Anouarelsabah',
  branch: 'فرع الرغاية',
  slogan: 'في الجزائر نعدكم و في الحرمين نخدمكم',
  motto: 'رحلاتكم .. أمانة في أعناقنا',
  address: 'محل رقم 150 عمارة 06 قريشي 02 الرغاية، الجزائر',
  phones: ['0770 707 501', '0563 008 012', '0563 008 013', '0563 008 014'],
  // رقم الواتساب الذي تصله طلبات الحجز (الصيغة الدولية بدون + أو 00)
  whatsapp: '213770707501',
  // اختياري: رابط Google Apps Script (Web app) لحفظ الحجوزات في Google Sheets.
  // طريقة الإعداد في google-apps-script/Code.gs و README. إذا تُرك فارغاً، يُرسل الطلب عبر واتساب فقط.
  bookingEndpoint: 'https://script.google.com/macros/s/AKfycbwGKO6lNAwYz0oLbqnU5H3dA1zwweMK5XVrxdQqdSPPbtFoecWd62cAt0Yur8NP-0e1/exec',
  // ضع روابط الصفحات الرسمية هنا
  social: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/',
    tiktok: 'https://www.tiktok.com/',
  },
  socialHandle: 'أنوار الصباح رغاية',
  // شريط القرعة — ميزة خاصة بفرع الرغاية. اترك draw فارغاً (null) لإخفاء الشريط.
  draw: {
    badge: 'حصرياً في فرع الرغاية',
    title: 'قرعة خاصة لمعتمري فرع الرغاية 🎁',
    text: 'ميزة لا تجدها في الفروع الأخرى: احجز عمرتك مع أنوار الصباح – فرع الرغاية وشارك في القرعة.',
    cta: 'اسأل عن القرعة',
  },
  // رقم بيكسل ميتا (فيسبوك). اتركه فارغاً لإيقاف التتبع.
  metaPixelId: '2176585779919271',
  // رابط موقع المحل على خرائط Google
  mapsUrl: 'https://maps.app.goo.gl/qCGuNnXPQ11C8hVx6',
};
