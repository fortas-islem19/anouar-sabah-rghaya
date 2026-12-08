import { useState, useCallback, useEffect } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Features from './components/Features.jsx';
import Offers from './components/Offers.jsx';
import Seats from './components/Seats.jsx';
import Testimonials from './components/Testimonials.jsx';
import Hotels from './components/Hotels.jsx';
import BookingForm from './components/BookingForm.jsx';
import ThankYou from './components/ThankYou.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import StickyCta from './components/StickyCta.jsx';
import useReveal from './hooks/useReveal.js';

const THANKS_HASH = '#merci';

export default function App() {
  const [selectedOfferId, setSelectedOfferId] = useState('');
  const [prefill, setPrefill] = useState(null); // { text, at }: ملاحظة تُكتب تلقائياً في الاستمارة
  const [booking, setBooking] = useState(null);
  useReveal();

  // كل أزرار الحجز تنقل إلى الاستمارة: id = العرض المختار (اختياري)، note = ملاحظة تُكتب في الاستمارة (اختيارية)
  const chooseOffer = useCallback((id, note) => {
    if (id) setSelectedOfferId(id);
    if (note) setPrefill({ text: note, at: Date.now() });
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  // صفحة الشكر بعد إرسال الحجز (رابط #merci)
  const showThanks = useCallback((data) => {
    setBooking(data);
    setSelectedOfferId('');
    setPrefill(null);
    window.history.pushState(null, '', THANKS_HASH);
    window.scrollTo(0, 0);
  }, []);

  const backHome = useCallback(() => {
    setBooking(null);
    window.history.pushState(null, '', window.location.pathname + window.location.search);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // روابط القائمة (#offers...) تعيد الصفحة الرئيسية ثم تنتقل إلى القسم
    const onPop = () => {
      const { hash } = window.location;
      if (hash === THANKS_HASH) return;
      setBooking(null);
      requestAnimationFrame(() => { if (hash) document.querySelector(hash)?.scrollIntoView(); });
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <>
      <Header />
      <main>
        {booking ? (
          <ThankYou booking={booking} onBack={backHome} />
        ) : (
          <>
            <Hero onChoose={chooseOffer} />
            {/* الاستمارة (اختيار العرض ثم البيانات) مباشرة تحت الواجهة: أسهل مسار للزبون */}
            <BookingForm selectedOfferId={selectedOfferId} prefill={prefill} onOfferChange={setSelectedOfferId} onSuccess={showThanks} />
            <Features />
            <Seats onChoose={chooseOffer} />
            <Offers onChoose={chooseOffer} />
            <Testimonials />
            <Hotels />
            <StickyCta />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
