import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { buildWhatsAppUrl } from '../data/shared';
import { ArrowRightIcon, CloseIcon } from './Icons';

interface LayoutProps {
  children: ReactNode;
  isHub?: boolean;
  campaignLabel?: string;
}

export function Layout({ children, isHub = false, campaignLabel }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const year = new Date().getFullYear();

  const whatsappHref = buildWhatsAppUrl(
    campaignLabel
      ? `Hello ASILI, I would like to plan a ${campaignLabel} in Tanzania.`
      : 'Hello ASILI, I would like to plan a Tanzania safari.'
  );

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="topline">
        <div className="wrap">
          <span>Local safari team based in Arusha, Tanzania</span>
          <span>Personal safari planning across Tanzania</span>
        </div>
      </div>

      <header>
        <div className="wrap nav">
          <Link className="brand" to="/" onClick={() => setMenuOpen(false)}>
            <span className="brand-mark">A</span>
            <span className="brand-text">
              <span className="brand-name">ASILI</span>
              <span className="brand-sub">Tanzania Safaris</span>
            </span>
          </Link>

          <nav className="navlinks" aria-label="Primary navigation">
            {!isHub && <Link to="/">All safaris</Link>}
            <a href="#destinations">Destinations</a>
            <a href="#packages">Packages</a>
            <a href="#why-asili">Why ASILI</a>
            <a className="navbtn" href="#enquiry">
              Plan your safari
            </a>
          </nav>

          <div className="nav-mobile-actions">
            <a className="navbtn" href="#enquiry">
              Plan safari
            </a>
            <button
              type="button"
              className={`hamburger ${menuOpen ? 'open' : ''}`}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <button
            type="button"
            className="mobile-drawer-close"
            aria-label="Close navigation menu"
            onClick={() => setMenuOpen(false)}
          >
            <CloseIcon />
          </button>
          {!isHub && (
            <Link to="/" onClick={() => setMenuOpen(false)}>
              All safaris
            </Link>
          )}
          <a href="#destinations" onClick={() => setMenuOpen(false)}>
            Destinations
          </a>
          <a href="#packages" onClick={() => setMenuOpen(false)}>
            Packages
          </a>
          <a href="#why-asili" onClick={() => setMenuOpen(false)}>
            Why ASILI
          </a>
          <a
            className="btn mobile-drawer-cta"
            href="#enquiry"
            onClick={() => setMenuOpen(false)}
          >
            Plan your safari
            <ArrowRightIcon />
          </a>
        </div>
      )}

      <main>{children}</main>

      <footer>
        <div className="wrap footer-row">
          <div>
            <strong>ASILI Tanzania Safaris</strong>
            <p>Local knowledge. Meaningful Tanzania journeys.</p>
          </div>
          <div>Arusha, Tanzania · © {year} ASILI</div>
        </div>
      </footer>

      <a
        className="whatsapp"
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ASILI on WhatsApp"
      >
        <svg viewBox="0 0 32 32">
          <path d="M16.02 3C8.86 3 3.04 8.8 3.04 15.94c0 2.28.6 4.5 1.75 6.45L3 29l6.78-1.77a13 13 0 0 0 6.23 1.58h.01C23.16 28.81 29 23 29 15.86A12.9 12.9 0 0 0 16.02 3zm0 23.6h-.01a10.8 10.8 0 0 1-5.5-1.5l-.4-.24-4.02 1.05 1.07-3.91-.26-.4a10.7 10.7 0 0 1-1.65-5.66c0-5.94 4.84-10.77 10.79-10.77 2.88 0 5.59 1.12 7.62 3.16a10.7 10.7 0 0 1 3.15 7.63c0 5.94-4.84 10.77-10.79 10.77zm5.91-8.06c-.32-.16-1.9-.94-2.2-1.05-.3-.11-.51-.16-.73.16-.21.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.35-.5-2.57-1.59-.95-.84-1.6-1.88-1.79-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.56-.08-.16-.73-1.75-1-2.39-.26-.63-.53-.54-.73-.55h-.62c-.21 0-.56.08-.86.4-.3.32-1.13 1.1-1.13 2.69s1.16 3.12 1.32 3.33c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.62-.37z" />
        </svg>
      </a>
    </>
  );
}
