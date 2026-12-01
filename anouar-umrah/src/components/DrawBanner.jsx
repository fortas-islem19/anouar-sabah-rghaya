import { agency } from '../data/agency.js';
import { Gift, WhatsApp } from './Icons.jsx';

// شريط القرعة: الميزة التي تميّز فرع الرغاية عن باقي الفروع (النص في agency.js)
export default function DrawBanner() {
  const d = agency.draw;
  if (!d) return null;
  const wa = `https://wa.me/${agency.whatsapp}?text=${encodeURIComponent('السلام عليكم، أريد معرفة تفاصيل القرعة الخاصة بفرع الرغاية.')}`;
  return (
    <section className="draw" id="draw" aria-label={d.title}>
      <div className="container">
        <div className="draw-card reveal">
          <span className="draw-icon" aria-hidden="true"><Gift width="34" height="34" /></span>
          <div className="draw-text">
            <span className="draw-badge">{d.badge}</span>
            <strong>{d.title}</strong>
            <p>{d.text}</p>
          </div>
          <div className="draw-actions">
            <a className="btn btn-yellow" href="#booking">احجز وشارك</a>
            <a className="btn btn-ghost btn-sm" href={wa} target="_blank" rel="noopener noreferrer"><WhatsApp width="16" height="16" /> {d.cta}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
