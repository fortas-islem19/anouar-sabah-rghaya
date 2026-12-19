import { useState, useCallback, useEffect, useRef } from 'react';
import Header from './components/Header.jsx';
import Home from './components/Home.jsx';
import OfferPage from './components/OfferPage.jsx';
import DrawPage from './components/DrawPage.jsx';
import ThankYou from './components/ThankYou.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppFab from './components/WhatsAppFab.jsx';
import useReveal from './hooks/useReveal.js';
import { pages, drawPage } from './data/pages.js';
import { navigate, useLocation } from './lib/router.jsx';
import { track } from './lib/pixel.js';

const THANKS_HASH = '#merci';
const HOME_TITLE = 'عروض العمرة | أنوار الصباح – فرع الرغاية';

// الانتقال إلى عنصر الرابط (#booking...). العناصر المتكررة (مثل القرعة) تُعرَّف بـ data-anchor ويُختار الظاهر منها.
const scrollToHash = (hash) => {
  const name = hash.slice(1);
  const candidates = [...document.querySelectorAll(`[id="${name}"], [data-anchor="${name}"]`)];
  const el = candidates.find((e) => e.getClientRects().length) || candidates[0];
  el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

export default function App() {
  const { path, hash } = useLocation();
  const [booking, setBooking] = useState(null);
  const prevPath = useRef(null);
  useReveal();

  const page = pages.find((p) => p.path === path || p.aliases?.includes(path));
  const isDraw = path === drawPage.path;

  // عند تغيير الصفحة: عنوان التبويب + حدث PageView (ما عدا أول تحميل فالبيكسل يرسله) + العودة لأعلى أو الانتقال إلى الرابط
  useEffect(() => {
    document.title = page ? page.metaTitle : isDraw ? drawPage.metaTitle : HOME_TITLE;
    // رابط قديم (مثل /december) ← الرابط الجديد بدون إعادة تحميل
    if (page && path !== page.path) window.history.replaceState(null, '', page.path + window.location.search + window.location.hash);
    const changed = prevPath.current !== null && prevPath.current !== path;
    if (changed) {
      setBooking(null);
      track('PageView');
      if (!hash) window.scrollTo(0, 0);
    }
    prevPath.current = path;
  }, [path]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!hash || hash === THANKS_HASH) return undefined;
    const t = setTimeout(() => scrollToHash(hash), 80);
    return () => clearTimeout(t);
  }, [path, hash]);

  // صفحة الشكر بعد إرسال الحجز (رابط #merci على نفس الصفحة)
  const showThanks = useCallback((data) => {
    setBooking(data);
    window.history.pushState(null, '', `${window.location.pathname}${THANKS_HASH}`);
    window.scrollTo(0, 0);
  }, []);

  const backHome = useCallback(() => {
    setBooking(null);
    navigate('/');
    window.scrollTo(0, 0);
  }, []);

  // زر الرجوع في المتصفح يغلق صفحة الشكر
  useEffect(() => {
    const onPop = () => { if (window.location.hash !== THANKS_HASH) setBooking(null); };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  return (
    <>
      <Header />
      <main>
        {booking ? (
          <ThankYou booking={booking} onBack={backHome} />
        ) : page ? (
          <OfferPage key={page.id} page={page} onSuccess={showThanks} />
        ) : isDraw ? (
          <DrawPage />
        ) : (
          <Home />
        )}
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
