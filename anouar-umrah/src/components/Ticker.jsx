import { agency } from '../data/agency.js';
import { flights, AIRPORTS } from '../data/seats.js';

const MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

// شريط متحرك لا متناهٍ أعلى الصفحة عن العمرة: جمل agency.ticker + الرحلات القادمة ذات الأماكن القليلة
export default function Ticker() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Algiers' });
  const low = flights
    .filter((f) => f.date >= today && f.seats > 0 && f.seats <= 10)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((f) => {
      const [, m, d] = f.date.split('-').map(Number);
      return `🔥 عمرة: أماكن قليلة في رحلة ${d} ${MONTHS[m - 1]} إلى ${AIRPORTS[f.to]} – سارع بالحجز`;
    });
  const items = [...(agency.ticker || []), ...low];
  if (!items.length) return null;

  // نسختان متتاليتان حتى يبدو الشريط بلا نهاية. الشريط يتحرك نحو اليمين (اتجاه القراءة العربية)،
  // لذلك تُعرض الجمل بترتيب معكوس كي تدخل الجملة الأولى أولاً.
  const run = (copy) => [...items].reverse().map((t, i) => (
    <a key={`${copy}-${i}`} href={t.includes('قرعة') ? '#draw' : '#seats'} className="ticker-item" tabIndex={copy ? -1 : 0}>{t}</a>
  ));
  return (
    <div className="ticker" role="marquee" aria-label="آخر الأخبار">
      <div className="ticker-track" style={{ '--dur': `${Math.max(25, items.length * 7)}s` }}>
        <div className="ticker-group">{run(0)}</div>
        <div className="ticker-group" aria-hidden="true">{run(1)}</div>
      </div>
    </div>
  );
}
