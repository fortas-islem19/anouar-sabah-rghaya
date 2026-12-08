import { useEffect, useState } from 'react';

// زر ثابت أسفل شاشة الهاتف يعيد الزبون إلى الاستمارة من أي مكان في الصفحة (يختفي عندما تكون الاستمارة ظاهرة)
export default function StickyCta() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = document.getElementById('booking');
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setOn(!e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <a href="#booking" className={`sticky-cta ${on ? 'is-on' : ''}`} aria-hidden={!on} tabIndex={on ? 0 : -1}>
      اختر عرضك وسجّل الآن
    </a>
  );
}
