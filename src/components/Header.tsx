import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppState';
import type { Locale } from '../types';

export default function Header() {
  const { t, locale, setLocale } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link to="/" className="logo">Silk<span>·</span>Road</Link>
        <button className="menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{t.nav.menu}</button>
        <nav className={open ? 'nav open' : 'nav'}>
          <NavLink to="/" end>{t.nav.home}</NavLink>
          <NavLink to="/atlas">{t.nav.atlas}</NavLink>
          <NavLink to="/journey">{t.nav.journey}</NavLink>
          <NavLink to="/services">{t.nav.services}</NavLink>
        </nav>
        <div className="locales" role="group" aria-label="Language">
          {(['uz', 'ru', 'en'] as Locale[]).map((l) => (
            <button key={l} aria-pressed={l === locale} onClick={() => setLocale(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </header>
  );
}
