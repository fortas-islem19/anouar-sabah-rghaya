import { agency } from '../data/agency.js';
import { offers, minPrice, formatDZD } from '../data/offers.js';
import { flights } from '../data/seats.js';
import { Plane, Calendar, Coins, Gift } from './Icons.jsx';

const lowest = Math.min(...offers.map(minPrice).filter(Boolean));
const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Algiers' });
const upcoming = flights.filter((f) => f.date >= today).length; // عدد الرحلات القادمة (يتحدث تلقائياً)

export default function Hero({ onChoose }) {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <span className="sun sun-1" />
        <span className="sun sun-2" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="slogan-brush">{agency.slogan}</p>

          <h1 className="hero-title">
            <span className="brush brush-blue">رحلات عمرة جديدة</span>
            <span className="brush brush-yellow">ديسمبر وشعبان</span>
          </h1>

          <p className="hero-lead">
            رحلات جديدة خلال عطلة ديسمبر مع <strong>{agency.name}</strong> – {agency.branch}:
            رحلات مباشرة مع الخطوط السعودية، وعمرة شعبان من 10 إلى 31 جانفي 2027.
          </p>

          {agency.draw && (
            <div className="hero-draw" id="draw">
              <span className="hero-draw-icon" aria-hidden="true"><Gift width="30" height="30" /></span>
              <div className="hero-draw-text">
                <em>{agency.draw.badge}</em>
                <strong>{agency.draw.title}</strong>
                <small>{agency.draw.text}</small>
                {agency.draw.note && <span className="hero-draw-note"><Calendar width="14" height="14" /> {agency.draw.note}</span>}
              </div>
              <button type="button" className="btn btn-yellow btn-sm" onClick={() => onChoose?.(null, agency.draw.formNote)}>
                {agency.draw.cta}
              </button>
            </div>
          )}

          <div className="hero-durations">
            {['ديسمبر: 01 – 13 و 25 – 31', 'شعبان: 10 – 31 جانفي'].map((d) => (
              <span key={d} className="duration-chip"><Calendar width="18" height="18" />{d}</span>
            ))}
          </div>

          <div className="hero-price">
            <span>ابتداءً من</span>
            <strong>{formatDZD(lowest)}</strong>
            <em>فقط</em>
          </div>

          <div className="hero-actions">
            <a href="#booking" className="btn btn-yellow btn-lg">سجّل الآن واحجز مقعدك</a>
            <a href="#offers" className="btn btn-ghost btn-lg">اكتشف العروض</a>
          </div>

          <ul className="hero-trust">
            <li><Plane width="20" height="20" /> الخطوط السعودية – رحلات مباشرة</li>
            <li><Coins width="20" height="20" /> إمكانية الدفع بالتقسيط</li>
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <img src="./images/hero-kaaba.jpg" alt="الكعبة المشرفة والمسجد الحرام" />
          </div>
          {upcoming > 0 && (
            <div className="hero-badge">
              <strong>{upcoming}</strong>
              <span>رحلة<br />قادمة</span>
            </div>
          )}
          <img className="hero-logo-float" src="./images/logo.png" alt="" aria-hidden="true" />
        </div>
      </div>

      <svg className="hero-wave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 40c240 50 480 50 720 20s480-50 720 0v30H0z" />
      </svg>
    </section>
  );
}
