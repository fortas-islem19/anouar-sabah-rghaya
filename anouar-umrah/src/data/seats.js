// مواعيد الرحلات والأماكن المتبقية — حدّث هنا فقط.
// date: تاريخ الذهاب (YYYY-MM-DD). الرحلات التي مضى تاريخها تختفي تلقائياً، والأشهر تُجمَّع تلقائياً في تبويبات.
// from / to: مطار الإقلاع والدخول ('ALG' الجزائر، 'MED' المدينة المنورة، 'JED' جدة).
// seats: لا يظهر للزوار، يحدد الحالة فقط: 0 = «مكتمل»، 1 إلى 10 = «أماكن قليلة»، أكثر أو بدون رقم = «لا تزال متوفرة».
// airline / flight / time: شركة الطيران ورقم ووقت رحلة الذهاب (اختيارية). back: رحلة العودة (التاريخ، المطار، الرقم والوقت اختياريان).
// offerId (اختياري): العرض المرتبط بالرحلة، يفتح استمارة الحجز عليه مباشرة. بدونه ينقل زر «احجز» إلى الاستمارة دون اختيار عرض.

export const seatsUpdatedAt = '19 ديسمبر 2026';

// برنامج رحلات شعبان (جانفي 2027) من مطار الجزائر. الخروج دائماً من جدة، والدخول جدة أو المدينة.
const back = (date) => ({ date, from: 'JED' });

export const flights = [
  { date: '2027-01-06', from: 'ALG', to: 'JED', airline: 'SV', back: back('2027-01-12'), offerId: 'week-jan-6-12' },
  { date: '2027-01-10', from: 'ALG', to: 'JED', back: back('2027-01-24'), offerId: 'shaban-1448' },
  { date: '2027-01-12', from: 'ALG', to: 'MED', back: back('2027-01-26'), offerId: 'shaban-1448' },
  { date: '2027-01-13', from: 'ALG', to: 'JED', back: back('2027-01-27'), offerId: 'shaban-1448' },
  { date: '2027-01-16', from: 'ALG', to: 'MED', back: back('2027-01-30'), offerId: 'shaban-1448' },
  { date: '2027-01-17', from: 'ALG', to: 'JED', back: back('2027-01-31'), offerId: 'shaban-1448' },
  { date: '2027-01-19', from: 'ALG', to: 'MED', back: back('2027-02-02'), offerId: 'shaban-1448' },
  { date: '2027-01-20', from: 'ALG', to: 'JED', back: back('2027-02-03'), offerId: 'shaban-1448' },
  { date: '2027-01-23', from: 'ALG', to: 'MED', back: back('2027-02-06'), offerId: 'shaban-1448' },
];

export const AIRPORTS = { ALG: 'الجزائر', MED: 'المدينة المنورة', JED: 'جدة' };
export const AIRLINES = { SV: 'الخطوط السعودية' };
