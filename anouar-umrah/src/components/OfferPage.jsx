import { useCallback, useEffect, useState } from 'react';
import { offersOfPage, formatDZD, lowestPrice } from '../data/offers.js';
import { flights } from '../data/seats.js';
import { activePages } from '../lib/catalog.js';
import { prefillStore } from '../lib/prefill.js';
import { Link } from '../lib/router.jsx';
import { track } from '../lib/pixel.js';
import BookingForm from './BookingForm.jsx';
import Offers from './Offers.jsx';
import Seats from './Seats.jsx';
import Hotels from './Hotels.jsx';
import StickyCta from './StickyCta.jsx';

// صفحة موسم واحد: عنوان مختصر ← استمارة هذه الصفحة ← جدول الأسعار ← (مواعيد الرحلات) ← الفنادق ← صفحات أخرى
export default function OfferPage({ page, onSuccess }) {
  const offers = offersOfPage(page.id);
  const [selectedOfferId, setSelectedOfferId] = useState('');
  const [prefill, setPrefill] = useState(null); // { text, at }: ملاحظة تُكتب تلقائياً في الاستمارة

  // كل أزرار «احجز / سجّل» في الصفحة تنقل إلى استمارتها: id = العرض المختار (اختياري)، note = ملاحظة (اختيارية)
  const choose = useCallback((id, note) => {
    if (id) setSelectedOfferId(id);
    if (note) setPrefill({ text: note, at: Date.now() });
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // ملاحظة قادمة من صفحة أخرى (زر القرعة في الرئيسية)
  useEffect(() => {
    if (prefillStore.note) {
      setPrefill({ text: prefillStore.note, at: Date.now() });
      prefillStore.note = null;
    }
  }, []);

  useEffect(() => {
    track('ViewContent', { content_name: page.title, content_category: page.id, content_type: 'product', value: lowestPrice(offers) || undefined, currency: 'DZD' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page.id]);

  if (!offers.length) {
    return (
      <section className="page-head">
        <div className="container">
          <h1>{page.title}</h1>
          <p>انتهت عروض هذه الصفحة. تصفّح العروض المتوفرة حالياً:</p>
          <Link to="/#pages" className="btn btn-yellow">العروض المتوفرة</Link>
        </div>
      </section>
    );
  }

  const others = activePages().filter((p) => p.id !== page.id);
  const pageFlights = page.flights ? flights.filter((f) => offers.some((o) => o.id === f.offerId)) : [];

  return (
    <>
      <section className="page-head">
        <div className="container">
          <Link to="/" className="back-link">← الصفحة الرئيسية</Link>
          <h1><span className="page-head-icon" aria-hidden="true">{page.icon}</span> {page.title}</h1>
          <p>{page.lead}</p>
          <div className="page-head-price">ابتداءً من <strong>{formatDZD(lowestPrice(offers))}</strong></div>
        </div>
      </section>

      <BookingForm offers={offers} page={page} selectedOfferId={selectedOfferId} prefill={prefill} onOfferChange={setSelectedOfferId} onSuccess={onSuccess} />
      {pageFlights.length > 0 && <Seats flights={pageFlights} onChoose={choose} />}
      <Offers offers={offers} onChoose={choose} />
      <Hotels ids={page.hotelIds} />

      {others.length > 0 && (
        <section className="section other-pages">
          <div className="container">
            <h2>عروض أخرى</h2>
            <div className="other-links">
              {others.map((p) => <Link key={p.id} to={p.path} className="btn btn-blue">{p.icon} {p.title}</Link>)}
            </div>
          </div>
        </section>
      )}
      <StickyCta />
    </>
  );
}
