import { agency } from '../data/agency.js';
import { flights, AIRPORTS } from '../data/seats.js';
import { formatDZD } from '../data/offers.js';
import { activePages, pageFromPrice } from '../lib/catalog.js';
import { Link } from '../lib/router.jsx';

const MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

// شريط متحرك لا متناهٍ أعلى الصفحة عن العمرة: جملة لكل صفحة سارية + جمل agency.ticker + الرحلات ذات الأماكن القليلة
export default function Ticker() {
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Algiers' });
  const pageItems = activePages().map((p) => ({
    text: `${p.icon} ${p.title}: ابتداءً من ${formatDZD(pageFromPrice(p))}`,
    to: p.path,
  }));
  const low = flights
    .filter((f) => f.date >= today && f.seats > 0 && f.seats <= 10)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((f) => {
      const [, m, d] = f.date.split('-').map(Number);
      return { text: `🔥 عمرة: أماكن قليلة في رحلة ${d} ${MONTHS[m - 1]} إلى ${AIRPORTS[f.to]} – سارع بالحجز`, to: '/' };
    });
  const items = [...pageItems, ...(agency.ticker || []), ...low];
  if (!items.length) return null;

  // نسختان متتاليتان حتى يبدو الشريط بلا نهاية. الشريط يتحرك نحو اليمين (اتجاه القراءة العربية)،
  // لذلك تُعرض الجمل بترتيب معكوس كي تدخل الجملة الأولى أولاً.
  const run = (copy) => [...items].reverse().map((t, i) => (
    <Link key={`${copy}-${i}`} to={t.to} className="ticker-item" tabIndex={copy ? -1 : 0}>{t.text}</Link>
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
