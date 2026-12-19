import { useEffect, useState } from 'react';
import { agency } from '../data/agency.js';
import { pages } from '../data/pages.js';
import { activePages } from '../lib/catalog.js';
import { Link, useLocation } from '../lib/router.jsx';
import { Menu, Close } from './Icons.jsx';
import Ticker from './Ticker.jsx';

export default function Header() {
  const { path } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const onOfferPage = pages.some((p) => p.path === path || p.aliases?.includes(path));
  const onDraw = path === '/draw';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => setOpen(false), [path]);

  const links = [
    { to: '/', label: 'الرئيسية' },
    ...activePages().map((p) => ({ to: p.path, label: p.short })),
    { to: '/#hotels', label: 'فنادقنا' },
    ...(agency.draw ? [{ to: '/draw', label: '🎁 القرعة' }] : []),
  ];

  return (
    <>
    <Ticker />
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={agency.name}>
          <img src="/images/logo.png" alt="" width="48" height="48" />
          <span className="brand-text">
            <strong>أنوار الصباح</strong>
            <small>للسياحة والأسفار • {agency.branch}</small>
          </span>
        </Link>

        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="القائمة الرئيسية">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={path === l.to ? 'is-current' : ''} onClick={() => setOpen(false)}>{l.label}</Link>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}>اتصل بنا</a>
          {onOfferPage
            ? <a href="#booking" className="btn btn-yellow btn-sm nav-cta" onClick={() => setOpen(false)}>سجّل الآن</a>
            : onDraw
              ? <Link to="/#pages" className="btn btn-yellow btn-sm nav-cta" onClick={() => setOpen(false)}>اختر عرضك</Link>
              : <a href="#pages" className="btn btn-yellow btn-sm nav-cta" onClick={() => setOpen(false)}>اختر عرضك</a>}
        </nav>

        <button className="menu-toggle" onClick={() => setOpen((o) => !o)} aria-label="القائمة" aria-expanded={open}>
          {open ? <Close /> : <Menu />}
        </button>
      </div>
    </header>
    </>
  );
}
