import { useEffect, useState } from 'react';
import { minPrice, formatDZD, ROOM_LABELS, childPrices } from '../data/offers.js';
import { Calendar, Check, Close, Star } from './Icons.jsx';
import { track } from '../lib/pixel.js';

const ROOM_ORDER = ['quint', 'quad', 'triple', 'double'];

const viewOffer = (offer) => track('ViewContent', {
  content_name: offer.title,
  content_ids: [offer.id],
  content_type: 'product',
  value: minPrice(offer) || undefined,
  currency: 'DZD',
});

// جدول الأسعار والتفاصيل لعروض الصفحة. عند وجود أكثر من عرضين تُعرض في تبويبات (عرض واحد في كل تبويب).
export default function Offers({ offers, onChoose }) {
  const [poster, setPoster] = useState(null);
  const [activeId, setActiveId] = useState(offers[0]?.id);
  const tabbed = offers.length > 2;
  const shown = tabbed ? offers.filter((o) => o.id === (offers.some((x) => x.id === activeId) ? activeId : offers[0].id)) : offers;

  useEffect(() => {
    if (!poster) return;
    const onKey = (e) => e.key === 'Escape' && setPoster(null);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [poster]);

  return (
    <section className="section offers" id="offers">
      <div className="container">
        <header className="section-head reveal">
          <span className="eyebrow">الأسعار والتفاصيل</span>
          <h2>جدول الأسعار</h2>
          <p>جميع الأسعار بالدينار الجزائري للشخص الواحد، حسب نوع الغرفة.</p>
        </header>

        {tabbed && (
          <div className="month-tabs" role="tablist" aria-label="العروض">
            {offers.map((o) => (
              <button key={o.id} role="tab" aria-selected={shown[0]?.id === o.id} className={shown[0]?.id === o.id ? 'active' : ''} onClick={() => setActiveId(o.id)}>
                {o.badge}
              </button>
            ))}
          </div>
        )}

        <div className={`offers-grid ${shown.length === 1 ? 'single' : ''}`} key={shown.map((o) => o.id).join()}>
          {shown.map((offer, i) => {
            const from = minPrice(offer);
            const kids = childPrices(offer);
            return (
              <article className="offer-card reveal" style={{ '--i': i }} key={offer.id}>
                {offer.poster ? (
                  <button className="offer-media" onClick={() => { setPoster(offer); viewOffer(offer); }} aria-label={`عرض ملصق ${offer.title}`}>
                    <img src={offer.poster} alt={offer.title} loading="lazy" />
                    <span className="offer-badge">{offer.badge}</span>
                    <span className="offer-zoom">عرض الملصق</span>
                  </button>
                ) : (
                  <div className="offer-media offer-media-placeholder">
                    <img src="/images/kaaba-wide.jpg" alt="" aria-hidden="true" loading="lazy" />
                    <span className="offer-badge">{offer.badge}</span>
                    <strong className="offer-media-title">{offer.title}</strong>
                  </div>
                )}

                <div className="offer-body">
                  <h3>{offer.title}</h3>
                  <p className="offer-sub">{offer.subtitle}</p>

                  <p className="offer-dates"><Calendar width="18" height="18" /> الانطلاق: {offer.departures.join(' • ')}</p>

                  {offer.hotels.map((h) => (
                    <div className="price-table" key={h.id}>
                      <div className="price-table-head">
                        <span>{h.name}</span>
                        {h.stars && <span className="stars">{Array.from({ length: h.stars }, (_, k) => <Star key={k} width="12" height="12" />)}</span>}
                      </div>
                      {Object.keys(h.rooms || {}).length > 0 && (
                        <div className="price-rows">
                          {ROOM_ORDER.filter((r) => h.rooms[r]).map((r) => (
                            <div className="price-cell" key={r}>
                              <small>{ROOM_LABELS[r]}</small>
                              <b>{formatDZD(h.rooms[r])}</b>
                            </div>
                          ))}
                        </div>
                      )}
                      {h.note && <p className="meals-note">{h.note}</p>}
                      {h.meals && <p className="meals-note">{h.meals.map((m) => `${m.label}: ${formatDZD(m.price)}`).join(' • ')} (اختياري)</p>}
                    </div>
                  ))}

                  {kids.length > 0 && (
                    <p className="kids-note">
                      الأطفال (بدون سرير): من 0 إلى 2 سنة <b>{formatDZD(offer.children.baby)}</b> • من 2 إلى 12 سنة <b>{formatDZD(offer.children.kid)}</b> • الطفل مع سرير بسعر الغرفة
                    </p>
                  )}

                  <ul className="offer-highlights">
                    {offer.highlights.map((t) => <li key={t}><Check width="16" height="16" />{t}</li>)}
                  </ul>

                  <div className="offer-foot">
                    <div className="offer-from">
                      <small>ابتداءً من</small>
                      <strong>{formatDZD(from)}</strong>
                    </div>
                    <button className="btn btn-blue" onClick={() => { viewOffer(offer); onChoose(offer.id); }}>سجّل في هذا العرض</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {poster && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={poster.title} onClick={() => setPoster(null)}>
          <button className="lightbox-close" aria-label="إغلاق"><Close /></button>
          <img src={poster.poster} alt={poster.title} onClick={(e) => e.stopPropagation()} />
          <button className="btn btn-yellow lightbox-cta" onClick={(e) => { e.stopPropagation(); setPoster(null); onChoose(poster.id); }}>
            سجّل في هذا العرض
          </button>
        </div>
      )}
    </section>
  );
}
