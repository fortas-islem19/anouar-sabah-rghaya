// الأماكن المتبقية على الرحلات — حدّث الأرقام هنا فقط.
// date: تاريخ الرحلة (YYYY-MM-DD). الرحلات التي مضى تاريخها تختفي تلقائياً.
// to: 'MED' المدينة المنورة أو 'JED' جدة.
// seats: العدد لا يظهر للزوار، يحدد الحالة فقط: 0 = «مكتمل»، 1 إلى 10 = «أماكن قليلة»، أكثر = «لا تزال متوفرة».
// offerId (اختياري): العرض المرتبط بالرحلة في قسم العروض، يفتح استمارة الحجز عليه مباشرة.

export const seatsUpdatedAt = '30 نوفمبر 2026';

export const flights = [
  { date: '2026-12-05', from: 'ALG', to: 'MED', airline: 'SV', seats: 1 },
  { date: '2026-12-08', from: 'ALG', to: 'MED', airline: 'SV', seats: 9 },
  { date: '2026-12-09', from: 'ALG', to: 'JED', airline: 'SV', seats: 40, offerId: 'dec-09-13-jada' },
  { date: '2026-12-12', from: 'ALG', to: 'JED', airline: 'SV', seats: 33, offerId: 'dec-12-salah' },
  { date: '2026-12-13', from: 'ALG', to: 'MED', airline: 'SV', seats: 2 },
  { date: '2026-12-13', from: 'ALG', to: 'JED', airline: 'SV', seats: 75, offerId: 'dec-09-13-jada' },
];

export const AIRPORTS = { ALG: 'الجزائر', MED: 'المدينة المنورة', JED: 'جدة' };
export const AIRLINES = { SV: 'الخطوط السعودية' };
