import { agency } from '../data/agency.js';
import { flights, seatsUpdatedAt, AIRPORTS, AIRLINES } from '../data/seats.js';
import { Calendar, Plane, WhatsApp } from './Icons.jsx';

const MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

// تاريخ اليوم بتوقيت الجزائر (YYYY-MM-DD)
const todayAlgiers = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Algiers' });

const seatsLabel = (n) => (n === 0 ? 'مكتمل' : n === 1 ? 'مكان واحد' : n === 2 ? 'مكانان' : n <= 10 ? `${n} أماكن` : `${n} مكاناً`);

export default function Seats({ onChoose }) {
  const today = todayAlgiers();
  const list = flights.filter((f) => f.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  if (!list.length) return null;

  return (
    <section className="section seats" id="seats">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">الأماكن المتبقية</span>
          <h2>رحلات ديسمبر – سارع بالحجز</h2>
          <p>آخر تحديث: {seatsUpdatedAt}. الأماكن محدودة وتُحجز حسب الأسبقية.</p>
        </header>

        <div className="seats-grid">
          {list.map((f, i) => {
            const [y, m, d] = f.date.split('-').map(Number);
            const level = f.seats === 0 ? 'full' : f.seats <= 10 ? 'low' : 'ok';
            const label = `${d} ${MONTHS[m - 1]} ${y} – ${AIRPORTS[f.from]} ← ${AIRPORTS[f.to]}`;
            const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent(`السلام عليكم، أريد حجز مكان في رحلة ${label} (${AIRLINES[f.airline] || f.airline}).`)}`;
            return (
              <article className={`seat-card reveal is-${level}`} style={{ '--i': i }} key={`${f.date}-${f.to}`}>
                <div className="seat-date">
                  <b>{String(d).padStart(2, '0')}</b>
                  <span>{MONTHS[m - 1]}</span>
                </div>
                <div className="seat-info">
                  <p className="seat-route">
                    <span>{AIRPORTS[f.from]}</span> <Plane width="16" height="16" /> <span>{AIRPORTS[f.to]}</span>
                  </p>
                  <small>{AIRLINES[f.airline] || f.airline} ({f.airline})</small>
                  <p className="seat-count">
                    {level === 'full' ? 'مكتمل' : <>متبقي <b>{seatsLabel(f.seats)}</b></>}
                    {level === 'low' && <em>آخر الأماكن</em>}
                  </p>
                </div>
                {level !== 'full' && (
                  f.offerId ? (
                    <button className="btn btn-blue btn-sm" onClick={() => onChoose(f.offerId)}>
                      <Calendar width="16" height="16" /> احجز
                    </button>
                  ) : (
                    <a className="btn btn-whatsapp btn-sm" href={wa} target="_blank" rel="noopener noreferrer">
                      <WhatsApp width="16" height="16" /> احجز
                    </a>
                  )
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
