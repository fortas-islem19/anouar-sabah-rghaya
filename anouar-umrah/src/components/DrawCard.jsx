import { agency } from '../data/agency.js';
import { activePages } from '../lib/catalog.js';
import { prefillStore } from '../lib/prefill.js';
import { navigate } from '../lib/router.jsx';
import { Calendar, Gift } from './Icons.jsx';

// بطاقة القرعة (ميزة فرع الرغاية). الزر ينقل الزبون إلى استمارة أول صفحة سارية مع كتابة طلب التسجيل في الملاحظات.
export default function DrawCard({ className = '' }) {
  const d = agency.draw;
  if (!d) return null;
  const go = () => {
    const first = activePages()[0];
    if (!first) return;
    prefillStore.note = d.formNote;
    navigate(`${first.path}#booking`);
  };
  return (
    <div className={`hero-draw ${className}`} data-anchor="draw">
      <span className="hero-draw-icon" aria-hidden="true"><Gift width="30" height="30" /></span>
      <div className="hero-draw-text">
        <em>{d.badge}</em>
        <strong>{d.title}</strong>
        <small>{d.text}</small>
        {d.note && <span className="hero-draw-note"><Calendar width="14" height="14" /> {d.note}</span>}
      </div>
      <button type="button" className="btn btn-yellow btn-sm" onClick={go}>{d.cta}</button>
    </div>
  );
}
