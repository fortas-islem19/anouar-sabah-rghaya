import { useEffect, useState } from 'react';

// موجّه بسيط بدون مكتبات: روابط حقيقية (/ramadan) مع History API
const clean = (p) => (p.length > 1 ? p.replace(/\/+$/, '') : p).toLowerCase() || '/';
const read = () => ({ path: clean(window.location.pathname), hash: window.location.hash });

export function navigate(to) {
  const url = new URL(to, window.location.href); // الروابط النسبية (#contact) تبقى في الصفحة الحالية
  window.history.pushState(null, '', url.pathname + url.search + url.hash);
  window.dispatchEvent(new Event('app:navigate'));
}

export function useLocation() {
  const [loc, setLoc] = useState(read);
  useEffect(() => {
    const on = () => setLoc(read());
    window.addEventListener('popstate', on);
    window.addEventListener('app:navigate', on);
    return () => { window.removeEventListener('popstate', on); window.removeEventListener('app:navigate', on); };
  }, []);
  return loc;
}

// رابط داخلي: ينتقل بين الصفحات دون إعادة تحميل (يبقى الفتح في تبويب جديد وCtrl+نقر يعملان كالمعتاد)
export function Link({ to, onClick, children, ...rest }) {
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest}>{children}</a>;
}
