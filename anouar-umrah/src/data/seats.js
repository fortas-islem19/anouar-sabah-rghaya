// مواعيد الرحلات والأماكن المتبقية — حدّث هنا فقط.
// date: تاريخ الذهاب (YYYY-MM-DD). الرحلات التي مضى تاريخها تختفي تلقائياً، والأشهر تُجمَّع تلقائياً في تبويبات.
// from / to: مطار الإقلاع والدخول ('ALG' الجزائر، 'MED' المدينة المنورة، 'JED' جدة).
// seats: لا يظهر للزوار، يحدد الحالة فقط: 0 = «مكتمل»، 1 إلى 10 = «أماكن قليلة»، أكثر أو بدون رقم = «لا تزال متوفرة».
// flight / time: رقم ووقت رحلة الذهاب. back: رحلة العودة (التاريخ، المطار، الرقم، الوقت) — اختياري.
// offerId (اختياري): العرض المرتبط بالرحلة، يفتح استمارة الحجز عليه مباشرة. بدونه ينقل زر «احجز» إلى الاستمارة دون اختيار عرض.

export const seatsUpdatedAt = '01 ديسمبر 2026';

const JAN = { from: 'ALG', to: 'MED', airline: 'SV', flight: 'SV350', time: '13:10' };
const janBack = (date) => ({ date, from: 'JED', flight: 'SV351', time: '17:55' });

export const flights = [
  // ديسمبر 2026
  { date: '2026-12-05', from: 'ALG', to: 'MED', airline: 'SV', seats: 1, offerId: 'dec-2026' },
  { date: '2026-12-08', from: 'ALG', to: 'MED', airline: 'SV', seats: 9, offerId: 'dec-2026' },
  { date: '2026-12-09', from: 'ALG', to: 'JED', airline: 'SV', seats: 40, offerId: 'dec-09-13-jada' },
  { date: '2026-12-12', from: 'ALG', to: 'JED', airline: 'SV', seats: 33, offerId: 'dec-12-salah' },
  { date: '2026-12-13', from: 'ALG', to: 'MED', airline: 'SV', seats: 2, offerId: 'dec-2026' },
  { date: '2026-12-13', from: 'ALG', to: 'JED', airline: 'SV', seats: 75, offerId: 'dec-09-13-jada' },

  // جانفي 2027 — الدخول من المدينة والخروج من جدة
  { ...JAN, date: '2027-01-02', back: janBack('2027-01-16') },
  { ...JAN, date: '2027-01-05', back: janBack('2027-01-19') },
  { ...JAN, date: '2027-01-09', back: janBack('2027-01-23') },
  { ...JAN, date: '2027-01-12', back: janBack('2027-01-26'), offerId: 'shaban-1448' },
  { ...JAN, date: '2027-01-16', back: janBack('2027-01-30'), offerId: 'shaban-1448' },
  { ...JAN, date: '2027-01-19', back: janBack('2027-02-02'), offerId: 'shaban-1448' },
  { ...JAN, date: '2027-01-23', back: janBack('2027-02-06'), offerId: 'shaban-1448' },
  { ...JAN, date: '2027-01-26', back: janBack('2027-02-09'), offerId: 'shaban-1448' },
  { ...JAN, date: '2027-01-30', back: janBack('2027-02-13'), offerId: 'shaban-1448' },
];

export const AIRPORTS = { ALG: 'الجزائر', MED: 'المدينة المنورة', JED: 'جدة' };
export const AIRLINES = { SV: 'الخطوط السعودية' };
