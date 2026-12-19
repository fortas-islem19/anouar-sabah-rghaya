import { agency } from '../data/agency.js';
import { Link } from '../lib/router.jsx';
import { Calendar, Gift } from './Icons.jsx';

// بطاقة القرعة (ميزة فرع الرغاية). الشرط يظهر في البطاقة نفسها، والزر يفتح صفحة /draw (الشروط ثم التسجيل) وليس استمارة حجز.
export default function DrawCard({ className = '' }) {
  const d = agency.draw;
  if (!d) return null;
  return (
    <div className={`hero-draw ${className}`} data-anchor="draw">
      <span className="hero-draw-icon" aria-hidden="true"><Gift width="30" height="30" /></span>
      <div className="hero-draw-text">
        <em>{d.badge}</em>
        <strong>{d.title}</strong>
        <span className="hero-draw-cond">{d.condition}</span>
        <small>{d.text}</small>
        {d.note && <span className="hero-draw-note"><Calendar width="14" height="14" /> {d.note}</span>}
      </div>
      <Link to="/draw" className="btn btn-yellow btn-sm">{d.cta}</Link>
    </div>
  );
}
