// مواعيد الرحلات والأماكن المتبقية — حدّث هنا فقط (مصدرها جدول «تواريخ رحلات العمرة»).
// date: تاريخ الذهاب (YYYY-MM-DD). الرحلات التي مضى تاريخها تختفي تلقائياً، والأشهر تُجمَّع تلقائياً في تبويبات.
// from: مطار الإقلاع (ALG الجزائر، CZL قسنطينة، ORN وهران، AZR أدرار). to: مطار الدخول (MED المدينة، JED جدة) — اختياري.
// seats: لا يظهر للزوار، يحدد الحالة فقط: 0 = «مكتمل»، 1 إلى 10 = «أماكن قليلة»، أكثر أو بدون رقم = «لا تزال متوفرة».
// airline / flight / time: شركة الطيران ورقم ووقت رحلة الذهاب (اختيارية). back: رحلة العودة. hotels / note: الفنادق وملاحظة (اختياريان).
// offerId: العرض المرتبط بالرحلة، يفتح استمارة الحجز عليه مباشرة.

export const seatsUpdatedAt = '19 ديسمبر 2026';

const FULL = 0;
// f(مطار الإقلاع, تاريخ الذهاب, الدخول, تاريخ العودة, مطار الخروج, {…})
const f = (from, date, to, backDate, backFrom, o = {}) => ({
  from, date, ...(to ? { to } : {}), back: { date: backDate, ...(backFrom ? { from: backFrom } : {}) }, offerId: 'shaban-1448', ...o,
});

export const flights = [
  // ===== الجزائر (الخطوط السعودية) =====
  f('ALG', '2027-01-02', 'MED', '2027-01-16', 'JED', { airline: 'SV', flight: 'SV350', time: '13H10', hotels: 'العنوان + إنفينيتي' }),
  f('ALG', '2027-01-05', 'MED', '2027-01-19', 'JED', { airline: 'SV', hotels: 'الصلاح أجياد + إنفينيتي' }),
  f('ALG', '2027-01-06', 'JED', '2027-01-12', 'JED', { airline: 'SV', flight: 'SV340', time: '15H30', note: 'عرض أسبوع', hotels: 'إنفينيتي', offerId: 'week-jan-6-12' }),
  f('ALG', '2027-01-06', 'JED', '2027-01-20', 'JED', { airline: 'SV', flight: 'SV340', time: '15H30', note: 'بداية السكن بمكة', hotels: 'الصلاح أجياد' }),
  f('ALG', '2027-01-09', 'MED', '2027-01-23', 'JED', { airline: 'SV', hotels: 'إنفينيتي + العنوان' }),
  f('ALG', '2027-01-10', 'JED', '2027-01-24', 'JED', { airline: 'SV', note: 'بداية السكن بالمدينة', hotels: 'الصلاح أجياد + العنوان' }),
  f('ALG', '2027-01-12', 'MED', '2027-01-26', 'JED', { airline: 'SV', seats: 4, hotels: 'ريان الجوار + إنفينيتي' }),
  f('ALG', '2027-01-13', 'JED', '2027-01-27', 'JED', { airline: 'SV', seats: FULL, note: 'بداية السكن بمكة', hotels: 'ريان الجوار' }),
  f('ALG', '2027-01-16', 'MED', '2027-01-30', 'JED', { airline: 'SV', hotels: 'ريان الجوار + إنفينيتي' }),
  f('ALG', '2027-01-17', 'JED', '2027-01-31', 'JED', { airline: 'SV', note: 'بداية السكن بالمدينة', hotels: 'العنوان' }),
  f('ALG', '2027-01-19', 'MED', '2027-02-02', 'JED', { airline: 'SV', hotels: 'الصلاح أجياد + إنفينيتي' }),
  f('ALG', '2027-01-20', 'JED', '2027-02-03', 'JED', { airline: 'SV', note: 'بداية السكن بالمدينة', hotels: 'العنوان + ريان الجوار' }),
  f('ALG', '2027-01-23', 'MED', '2027-02-06', 'JED', { airline: 'SV', hotels: 'الصلاح أجياد' }),

  // ===== قسنطينة (الجوية الجزائرية) =====
  f('CZL', '2027-01-04', 'MED', '2027-01-18', 'JED', { airline: 'AH', hotels: 'الصلاح أجياد + إنفينيتي' }),
  f('CZL', '2027-01-06', 'JED', '2027-01-21', 'MED', { airline: 'AH', flight: 'AH464', hotels: 'العنوان + إنفينيتي' }),
  f('CZL', '2027-01-11', 'MED', '2027-01-25', 'JED', { airline: 'AH', hotels: 'ريان الجوار + إنفينيتي + الصلاح أجياد' }),
  f('CZL', '2027-01-14', 'MED', '2027-01-28', 'JED', { airline: 'AH', flight: 'AH326', hotels: 'ريان الجوار + إنفينيتي' }),
  f('CZL', '2027-01-18', 'MED', '2027-02-01', 'JED', { airline: 'AH', hotels: 'ريان الجوار + إنفينيتي' }),
  f('CZL', '2027-01-20', 'JED', '2027-02-04', 'MED', { airline: 'AH', flight: 'AH464', hotels: 'ريان الجوار + العنوان' }),

  // ===== وهران (الخطوط السعودية) =====
  f('ORN', '2027-01-10', 'MED', '2027-01-24', 'JED', { airline: 'SV', flight: 'SV2067', seats: FULL, hotels: 'ريان الجوار + إنفينيتي' }),
  f('ORN', '2027-01-17', 'MED', '2027-01-31', 'JED', { airline: 'SV', flight: 'SV2067', hotels: 'ريان الجوار + إنفينيتي' }),
  f('ORN', '2027-01-24', 'MED', '2027-02-07', 'JED', { airline: 'SV', flight: 'SV2067', hotels: 'إنفينيتي' }),

  // ===== عمرة أول جانفي (رحلات ديسمبر) =====
  f('AZR', '2026-12-26', null, '2027-01-09', null, { airline: 'AH', flight: 'AH470', time: '15H15', hotels: 'الصلاح أجياد', offerId: 'jan1' }),
  f('ALG', '2026-12-26', null, '2027-01-09', null, { airline: 'SV', seats: FULL, offerId: 'jan1' }),
  f('ALG', '2026-12-29', null, '2027-01-12', null, { airline: 'SV', seats: FULL, offerId: 'jan1' }),
  f('CZL', '2026-12-28', null, '2027-01-11', null, { airline: 'AH', seats: FULL, offerId: 'jan1' }),
  f('CZL', '2026-12-31', null, '2027-01-14', null, { airline: 'AH', flight: 'AH326', seats: FULL, offerId: 'jan1' }),
  f('ORN', '2026-12-27', null, '2027-01-10', null, { airline: 'SV', flight: 'SV2067', time: '14H50', hotels: 'ريان الجوار', offerId: 'jan1' }),
];

export const AIRPORTS = { ALG: 'الجزائر', CZL: 'قسنطينة', ORN: 'وهران', AZR: 'أدرار', MED: 'المدينة المنورة', JED: 'جدة' };
export const AIRLINES = { SV: 'الخطوط السعودية', AH: 'الجوية الجزائرية' };
