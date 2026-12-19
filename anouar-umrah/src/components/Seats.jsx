import { useState } from 'react';
import { seatsUpdatedAt, AIRPORTS, AIRLINES } from '../data/seats.js';
import { Calendar, Plane } from './Icons.jsx';

const MONTHS = ['جانفي', 'فيفري', 'مارس', 'أفريل', 'ماي', 'جوان', 'جويلية', 'أوت', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

// تاريخ اليوم بتوقيت الجزائر (YYYY-MM-DD)
const todayAlgiers = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Algiers' });
const parts = (iso) => iso.split('-').map(Number);
const dayMonth = (iso) => { const [, m, d] = parts(iso); return `${String(d).padStart(2, '0')} ${MONTHS[m - 1]}`; };

// لا يُعرض عدد الأماكن للزوار، فقط الحالة
const STATUS = { full: 'مكتمل', low: 'أماكن قليلة', ok: 'لا تزال متوفرة' };
const levelOf = (f) => (f.seats === 0 ? 'full' : f.seats != null && f.seats <= 10 ? 'low' : 'ok');

export default function Seats({ flights, onChoose }) {
  const today = todayAlgiers();
  const list = flights.filter((f) => f.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const months = [...new Set(list.map((f) => f.date.slice(0, 7)))];
  const [picked, setPicked] = useState(null);
  if (!list.length) return null;
  const month = months.includes(picked) ? picked : months[0];
  const shown = list.filter((f) => f.date.startsWith(month));

  return (
    <section className="section seats" id="seats">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">مواعيد الرحلات</span>
          <h2>اختر تاريخ رحلتك</h2>
          <p>آخر تحديث: {seatsUpdatedAt}. اضغط «احجز» على التاريخ المناسب وسنسجّله لك في الاستمارة.</p>
        </header>

        {months.length > 1 && (
          <div className="month-tabs reveal" role="tablist">
            {months.map((ym) => {
              const [y, m] = parts(ym);
              return (
                <button key={ym} role="tab" aria-selected={ym === month} className={ym === month ? 'active' : ''} onClick={() => setPicked(ym)}>
                  {MONTHS[m - 1]} {y}
                </button>
              );
            })}
          </div>
        )}

        <div className="seats-grid" key={month}>
          {shown.map((f, i) => {
            const [y, m, d] = parts(f.date);
            const level = levelOf(f);
            const label = `${d} ${MONTHS[m - 1]} ${y} – ${AIRPORTS[f.from]} ← ${AIRPORTS[f.to]}${f.back ? ` (العودة ${dayMonth(f.back.date)} من ${AIRPORTS[f.back.from]})` : ''}`;
            // كل أزرار «احجز» تنقل إلى استمارة الحجز، والرحلة المطلوبة تُكتب في خانة الملاحظات
            const note = `الرحلة المطلوبة: ${label}${f.airline ? ` (${AIRLINES[f.airline] || f.airline})` : ''}`;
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
                  {(f.airline || f.flight) && (
                    <small>
                      {f.airline ? (AIRLINES[f.airline] || f.airline) : ''} {f.flight && <span dir="ltr">{f.flight}{f.time ? ` • ${f.time}` : ''}</span>}
                    </small>
                  )}
                  {f.back && (
                    <small>العودة: {dayMonth(f.back.date)} من {AIRPORTS[f.back.from]} {f.back.flight && <span dir="ltr">{f.back.flight}{f.back.time ? ` • ${f.back.time}` : ''}</span>}</small>
                  )}
                  <p className="seat-count">
                    <b>{STATUS[level]}</b>
                    {level === 'low' && <em>سارع بالحجز</em>}
                  </p>
                </div>
                {level !== 'full' && (
                  <button className="btn btn-blue btn-sm" onClick={() => onChoose(f.offerId, note)}>
                    <Calendar width="16" height="16" /> احجز
                  </button>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
